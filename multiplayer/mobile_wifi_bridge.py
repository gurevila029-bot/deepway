import os, socket, hashlib, asyncio
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

GAME_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CACHE_DIR = os.path.join(GAME_ROOT, "audio_cache")
os.makedirs(CACHE_DIR, exist_ok=True)

def get_local_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"

class MobileBridgeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=GAME_ROOT, **kwargs)

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/lan_info":
            ip = get_local_lan_ip()
            payload = f'{{"ip": "{ip}", "url": "http://{ip}:8080/index.html"}}'.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(payload)
            return

        if parsed.path == "/speak":
            try:
                import edge_tts
                qs = parse_qs(parsed.query)
                text = qs.get("text", [""])[0].strip()
                voice_key = qs.get("voice", qs.get("region", ["US_AVA"]))[0].upper()
                slow = qs.get("slow", ["0"])[0] == "1"
                vmap = {
                    "US_AVA": "en-US-AvaNeural", "US_EMMA": "en-US-EmmaNeural", "US_JENNY": "en-US-JennyNeural",
                    "GB_SONIA": "en-GB-SoniaNeural", "GB_LIBBY": "en-GB-LibbyNeural", "GB_MAISIE": "en-GB-MaisieNeural",
                    "US": "en-US-AvaNeural", "GB": "en-GB-SoniaNeural"
                }
                voice = vmap.get(voice_key, "en-US-AvaNeural")
                rate_str = "-28%" if slow else "+0%"
                key = hashlib.md5(f"{voice_key}|{rate_str}|{text}".encode("utf-8")).hexdigest()
                mp3_path = os.path.join(CACHE_DIR, f"{key}.mp3")
                if not os.path.exists(mp3_path):
                    async def _gen():
                        await edge_tts.Communicate(text, voice, rate=rate_str).save(mp3_path)
                    asyncio.run(_gen())
                with open(mp3_path, "rb") as f:
                    data = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "audio/mpeg")
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Access-Control-Allow-Origin", "*")
                self.end_headers()
                self.wfile.write(data)
            except Exception:
                self.send_response(500)
                self.end_headers()
            return

        super().do_GET()

if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", 8080), MobileBridgeHandler)
    server.serve_forever()
