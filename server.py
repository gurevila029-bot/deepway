import http.server, socketserver, json, sqlite3, urllib.request, os

PORT = 8080
OLLAMA = "http://localhost" + ":11434"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "brain_999.db")

def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS kv_store (k TEXT PRIMARY KEY, v TEXT)")
        conn.execute("CREATE TABLE IF NOT EXISTS history (id INTEGER PRIMARY KEY AUTOINCREMENT, ts DATETIME DEFAULT CURRENT_TIMESTAMP, mode TEXT, user_msg TEXT, ai_json TEXT)")

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)
    def log_message(self, format, *args): pass
    def send_json(self, data, code=200):
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)
    def do_GET(self):
        if self.path == "/api/state":
            with sqlite3.connect(DB_PATH) as conn:
                rows = conn.execute("SELECT k, v FROM kv_store").fetchall()
                self.send_json({k: json.loads(v) for k, v in rows})
        elif self.path == "/api/health":
            try:
                urllib.request.urlopen(OLLAMA + "/api/tags", timeout=1.5)
                self.send_json({"ok": True, "ollama": True})
            except Exception:
                self.send_json({"ok": True, "ollama": False})
        else:
            super().do_GET()
    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
        if self.path == "/api/state":
            with sqlite3.connect(DB_PATH) as conn:
                for k, v in body.items():
                    conn.execute("INSERT OR REPLACE INTO kv_store (k, v) VALUES (?, ?)", (k, json.dumps(v, ensure_ascii=False)))
            self.send_json({"saved": True})
        elif self.path == "/api/ai":
            payload = {
                "model": body.get("model", "qwen2.5:0.5b"),
                "stream": False, "keep_alive": "60m",
                "format": "json" if body.get("json_mode", True) else None,
                "options": {"num_predict": body.get("max_tokens", 180), "num_ctx": 1024, "temperature": 0.7},
                "messages": [{"role": "system", "content": body.get("system", "")}, {"role": "user", "content": body.get("user", "")}]
            }
            if payload["format"] is None: del payload["format"]
            try:
                req = urllib.request.Request(OLLAMA + "/api/chat", data=json.dumps(payload).encode("utf-8"), headers={"Content-Type": "application/json"})
                with urllib.request.urlopen(req, timeout=15) as resp:
                    res = json.loads(resp.read().decode("utf-8"))
                    content = res.get("message", {}).get("content", "{}")
                    with sqlite3.connect(DB_PATH) as conn:
                        conn.execute("INSERT INTO history (mode, user_msg, ai_json) VALUES (?, ?, ?)", (body.get("mode", ""), body.get("user", ""), content))
                    self.send_json({"ok": True, "content": content})
            except Exception as e:
                self.send_json({"ok": False, "error": str(e)}, 502)

init_db()
http.server.ThreadingHTTPServer.allow_reuse_address = True
with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
    httpd.serve_forever()
