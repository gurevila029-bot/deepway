import os, hashlib, asyncio
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs
import edge_tts

CACHE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "audio_cache"))
os.makedirs(CACHE_DIR, exist_ok=True)

VOICE_MAP = {
    "US_AVA":   "en-US-AvaNeural",
    "US_EMMA":  "en-US-EmmaNeural",
    "US_JENNY": "en-US-JennyNeural",
    "GB_SONIA": "en-GB-SoniaNeural",
    "GB_LIBBY": "en-GB-LibbyNeural",
    "GB_MAISIE":"en-GB-MaisieNeural",
    "US":       "en-US-AvaNeural",
    "GB":       "en-GB-SoniaNeural"
}

async def synthesize_mp3(text, voice_key, rate_str, out_path):
    voice = VOICE_MAP.get(voice_key, "en-US-AvaNeural")
    communicate = edge_tts.Communicate(text, voice, rate=rate_str)
    await communicate.save(out_path)

class NeuralTTSHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path != "/speak":
            self.send_response(404)
            self.end_headers()
            return

        qs = parse_qs(parsed.query)
        text = qs.get("text", [""])[0].strip()
        voice_key = qs.get("voice", qs.get("region", ["US_AVA"]))[0].upper()
        slow = qs.get("slow", ["0"])[0] == "1"

        if not text:
            self.send_response(400)
            self.end_headers()
            return

        rate_str = "-28%" if slow else "+0%"
        key = hashlib.md5(f"{voice_key}|{rate_str}|{text}".encode("utf-8")).hexdigest()
        mp3_path = os.path.join(CACHE_DIR, f"{key}.mp3")

        if not os.path.exists(mp3_path):
            try:
                asyncio.run(synthesize_mp3(text, voice_key, rate_str, mp3_path))
            except Exception:
                self.send_response(500)
                self.end_headers()
                return

        with open(mp3_path, "rb") as f:
            data = f.read()

        self.send_response(200)
        self.send_header("Content-Type", "audio/mpeg")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(data)

if __name__ == "__main__":
    server = HTTPServer(("127.0.0.1", 8766), NeuralTTSHandler)
    server.serve_forever()
