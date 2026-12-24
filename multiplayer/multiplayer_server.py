import json, os, time
from http.server import HTTPServer, BaseHTTPRequestHandler

DB_FILE = os.path.join(os.path.dirname(__file__), "profiles_db.json")

def load_db():
    if os.path.exists(DB_FILE):
        try:
            with open(DB_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except:
            pass
    return {"players": {}, "room": {"status": "waiting", "attacker": "", "defender": "", "mask": "", "story": "", "quote": "", "best": [2, 3], "turn": 1, "log": []}}

def save_db(data):
    with open(DB_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

class DuelHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def _send_json(self, obj, code=200):
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(json.dumps(obj, ensure_ascii=False).encode("utf-8"))

    def do_OPTIONS(self):
        self._send_json({"ok": True})

    def do_GET(self):
        if self.path == "/" or self.path.startswith("/client"):
            html_path = os.path.join(os.path.dirname(__file__), "duel_client.html")
            if os.path.exists(html_path):
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.end_headers()
                with open(html_path, "rb") as f:
                    self.wfile.write(f.read())
            else:
                self._send_json({"error": "duel_client.html not found"}, 404)
        elif self.path == "/api/state":
            self._send_json(load_db())
        else:
            self._send_json({"error": "Not found"}, 404)

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length).decode("utf-8")) if length > 0 else {}
        db = load_db()

        if self.path == "/api/login":
            nick = str(body.get("nick", "")).strip()[:20]
            if not nick:
                self._send_json({"error": "Empty nick"}, 400)
                return
            if nick not in db["players"]:
                db["players"][nick] = {"nick": nick, "elo": 1000, "wins": 0, "losses": 0, "achievements": ["ПЕРВЫЙ ВХОД В СЕТЬ"]}
            room = db["room"]
            if not room["attacker"] or room["attacker"] == nick:
                room["attacker"] = nick
            elif not room["defender"] or room["defender"] == nick:
                room["defender"] = nick
            save_db(db)
            self._send_json({"ok": True, "player": db["players"][nick], "room": room})

        elif self.path == "/api/attack":
            room = db["room"]
            room["status"] = "defend"
            room["attacker"] = body.get("attacker", room["attacker"])
            room["mask"] = body.get("mask", "Газлайтер")
            room["story"] = body.get("story", "")
            room["quote"] = body.get("quote", "")
            room["best"] = body.get("best", [2, 3])
            room["log"].append(f"[{room['attacker']}] активировал маску «{room['mask']}»!")
            save_db(db)
            self._send_json({"ok": True, "room": room})

        elif self.path == "/api/defend":
            room = db["room"]
            defender = body.get("defender", room["defender"])
            attacker = room["attacker"]
            success = bool(body.get("success", False))
            reply_txt = body.get("reply", "")

            if defender in db["players"] and attacker in db["players"]:
                p_def = db["players"][defender]
                p_att = db["players"][attacker]
                if success:
                    p_def["elo"] += 25
                    p_def["wins"] += 1
                    p_att["elo"] = max(100, p_att["elo"] - 15)
                    p_att["losses"] += 1
                    if "ОХОТНИК НА МАСКИ (PVP)" not in p_def["achievements"]:
                        p_def["achievements"].append("ОХОТНИК НА МАСКИ (PVP)")
                    if p_def["elo"] >= 1100 and "МАСТЕР РЕЙТИНГА 1100+ ELO" not in p_def["achievements"]:
                        p_def["achievements"].append("МАСТЕР РЕЙТИНГА 1100+ ELO")
                    room["log"].append(f"✔ [{defender}] разбил атаку ({reply_txt})! +25 ELO")
                else:
                    p_att["elo"] += 25
                    p_att["wins"] += 1
                    p_def["elo"] = max(100, p_def["elo"] - 15)
                    p_def["losses"] += 1
                    if "КУКЛОВОД АРЕНЫ (PVP)" not in p_att["achievements"]:
                        p_att["achievements"].append("КУКЛОВОД АРЕНЫ (PVP)")
                    room["log"].append(f"✘ [{defender}] попал в ловушку маски «{room['mask']}»! [{attacker}] +25 ELO")

            # Меняем игроков ролями на следующий раунд
            room["attacker"], room["defender"] = defender, attacker
            room["status"] = "waiting"
            room["turn"] += 1
            save_db(db)
            self._send_json({"ok": True, "db": db})

                elif self.path == "/api/launch_3d":
            import subprocess, sys
            script_3d = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "mind_palace_3d.py"))
            subprocess.Popen([sys.executable, script_3d])
            self._send_json({"ok": True})
        elif self.path == "/api/reset_room":
            db["room"] = {"status": "waiting", "attacker": "", "defender": "", "mask": "", "story": "", "quote": "", "best": [2, 3], "turn": 1, "log": ["Комната очищена"]}
            save_db(db)
            self._send_json({"ok": True})

if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 8765), DuelHandler)
    print("PVP SERVER STARTED ON PORT 8765")
    server.serve_forever()

