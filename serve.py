import argparse
import gzip
import hashlib
import io
import json
import re
from functools import lru_cache, partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit, urlunsplit


# Keep compressed copies of the application text, never media or user uploads.
TEXT_FILES = {
    "/app.js", "/data.js", "/opening-film.js", "/styles.css", "/themes.css",
    "/opening-film.css", "/fonts/fonts.css",
}


@lru_cache(maxsize=24)
def text_response(path, modified_ns, compressed):
    body = path.read_bytes()
    if compressed:
        body = gzip.compress(body, compresslevel=5, mtime=0)
    return body, '"' + hashlib.sha256(body).hexdigest() + '"'


class ScreenServer(ThreadingHTTPServer):
    request_queue_size = 128


class ScreenRequestHandler(SimpleHTTPRequestHandler):
    def send_response(self, code, message=None):
        self.cacheable = code == HTTPStatus.OK
        super().send_response(code, message)

    def send_head(self):
        request = urlsplit(self.path)
        if request.path in ("/overview", "/overview/"):
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", urlunsplit(("", "", "/", request.query, "")))
            self.end_headers()
            return None

        if any(segment.startswith(".") for segment in unquote(request.path).split("/")):
            self.send_error(HTTPStatus.NOT_FOUND)
            return None

        root = Path(self.directory)
        if request.path == "/deployment.js":
            # Discover optional videos on each visit, including after a local file copy.
            media = {
                "opening": (root / "media/opening-film.mp4").is_file(),
                "bodhi": (root / "assets/bodhi-tree-growth.mp4").is_file(),
            }
            body = (root / "deployment.js").read_bytes()
            body += f"\nwindow.LONGMEN_MEDIA = {json.dumps(media)};\n".encode()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/javascript; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return io.BytesIO(body)

        if request.path in TEXT_FILES:
            path = root / request.path[1:]
            if not path.is_file():
                self.send_error(HTTPStatus.NOT_FOUND)
                return None
            encodings = self.headers.get("Accept-Encoding", "").lower().split(",")
            compressed = any(item.strip() == "gzip" for item in encodings)
            body, tag = text_response(path, path.stat().st_mtime_ns, compressed)
            unchanged = self.headers.get("If-None-Match") == tag
            self.send_response(HTTPStatus.NOT_MODIFIED if unchanged else HTTPStatus.OK)
            self.send_header("ETag", tag)
            self.send_header("Vary", "Accept-Encoding")
            if not unchanged:
                self.send_header("Content-Type", self.guess_type(str(path)))
                if compressed:
                    self.send_header("Content-Encoding", "gzip")
                self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return None if unchanged else io.BytesIO(body)

        return super().send_head()

    def end_headers(self):
        path = urlsplit(getattr(self, "path", "")).path
        policy = "no-cache"
        if self.cacheable and re.fullmatch(r"/fonts/font-[a-f0-9]+\.woff2|/assets/display/[\w-]+\.[a-f0-9]{12}\.webp", path):
            policy = "public, max-age=31536000, immutable"
        self.send_header("Cache-Control", policy)
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description="Serve the Longmen display locally.")
    parser.add_argument("--bind", default="127.0.0.1", help="IPv4 address to listen on")
    parser.add_argument("--port", type=int, default=5175)
    options = parser.parse_args()
    handler = partial(ScreenRequestHandler, directory=str(Path(__file__).resolve().parent))
    with ScreenServer((options.bind, options.port), handler) as server:
        address, port = server.server_address
        print(f"Longmen display: http://{address}:{port}/", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
