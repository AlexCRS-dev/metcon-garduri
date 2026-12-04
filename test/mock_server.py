import json, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs
DB = {}; V = [0]; L = threading.Lock(); HIST = []
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _ok(self, obj):
        b = json.dumps(obj).encode(); self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Content-Type", "application/json"); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self.send_response(204); self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Access-Control-Allow-Headers", "*"); self.end_headers()
    def do_GET(self):
        u = urlparse(self.path); q = {k: v[0] for k, v in parse_qs(u.query).items()}
        with L:
            if u.path == "/get": return self._ok(DB.get(q["path"], {}).get("data"))
            if u.path == "/list":
                pre, s = q["prefix"], int(q.get("since", 0))
                its = [{"path": p, "data": d["data"], "v": d["v"]} for p, d in DB.items() if p.startswith(pre) and "/" not in p[len(pre):]]
                return self._ok({"v": V[0], "all": its, "items": [i for i in its if i["v"] > s]})
            if u.path == "/dump": return self._ok(DB)
            if u.path == "/hist": return self._ok(HIST)
    def do_POST(self):
        b = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        with L: V[0] += 1; DB[b["path"]] = {"data": b["data"], "v": V[0]}; HIST.append([V[0], b["path"], b["data"]])
        self._ok({"v": V[0]})
ThreadingHTTPServer(("127.0.0.1", 8790), H).serve_forever()
