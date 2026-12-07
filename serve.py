import argparse
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit, urlunsplit


class ScreenRequestHandler(SimpleHTTPRequestHandler):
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

        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description="Serve the Longmen display locally.")
    parser.add_argument("--bind", default="127.0.0.1", help="IPv4 address to listen on")
    parser.add_argument("--port", type=int, default=5175)
    options = parser.parse_args()
    handler = partial(ScreenRequestHandler, directory=str(Path(__file__).resolve().parent))
    with ThreadingHTTPServer((options.bind, options.port), handler) as server:
        address, port = server.server_address
        print(f"Longmen display: http://{address}:{port}/", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
