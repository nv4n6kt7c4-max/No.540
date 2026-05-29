#!/usr/bin/env python3
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
RANKING_FILE = ROOT / "rankings.json"
MAX_RANKINGS = 5


def normalize_name(value):
    text = str(value or "ゆうしゃ").strip() or "ゆうしゃ"
    return "".join(list(text)[:4])


def normalize_score(value):
    try:
        return max(0, int(value))
    except (TypeError, ValueError):
        return 0


def clean_entries(entries):
    cleaned = []
    if not isinstance(entries, list):
        return cleaned

    for entry in entries:
        if not isinstance(entry, dict):
            continue
        cleaned.append({
            "name": normalize_name(entry.get("name")),
            "score": normalize_score(entry.get("score")),
        })

    cleaned.sort(key=lambda entry: entry["score"], reverse=True)
    return cleaned[:MAX_RANKINGS]


def load_rankings():
    if not RANKING_FILE.exists():
        return []

    try:
        with RANKING_FILE.open("r", encoding="utf-8") as file:
            return clean_entries(json.load(file))
    except (OSError, json.JSONDecodeError):
        return []


def save_rankings(entries):
    rankings = clean_entries(entries)
    with RANKING_FILE.open("w", encoding="utf-8") as file:
        json.dump(rankings, file, ensure_ascii=False, indent=2)
        file.write("\n")
    return rankings


class RankingHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/ranking":
            self.send_json(load_rankings())
            return

        super().do_GET()

    def do_POST(self):
        if self.path != "/api/ranking":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", "0"))
        try:
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.send_error(400)
            return

        rankings = load_rankings()
        rankings.append({
            "name": normalize_name(payload.get("name")),
            "score": normalize_score(payload.get("score")),
        })
        self.send_json(save_rankings(rankings))

    def send_json(self, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main():
    server = ThreadingHTTPServer(("", 8000), RankingHandler)
    print("Serving shared-score game on http://localhost:8000/")
    print("On another device, open http://<this computer's IP address>:8000/")
    server.serve_forever()


if __name__ == "__main__":
    main()
