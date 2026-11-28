"""Điểm khởi chạy máy chủ Python cho Chinese Vocabulary Master."""

import argparse
import json
import socket
import sys
import urllib.error
import urllib.request
import webbrowser
from http.server import ThreadingHTTPServer
from pathlib import Path
from typing import Optional, Tuple

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from backend.config import DEFAULT_PORT
from backend.http_handler import make_handler
from backend.storage import JsonDatabase


def get_lan_ip() -> str:
    """Lấy địa chỉ IP LAN nội bộ để giáo viên chia sẻ qua Wi-Fi lớp học."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.connect(("8.8.8.8", 80))
            return sock.getsockname()[0]
    except OSError:
        return "localhost"


def is_vocab_server_running(port: int) -> bool:
    """Kiểm tra xem đã có server Chinese Vocab Master chạy trên cổng này chưa."""
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=1.0) as resp:
            if resp.status == 200:
                data = json.loads(resp.read().decode("utf-8"))
                return bool(data.get("ok") and data.get("backend") == "python")
    except (urllib.error.URLError, OSError, ValueError):
        return False
    return False


def create_server(port: int = DEFAULT_PORT, db: Optional[JsonDatabase] = None) -> ThreadingHTTPServer:
    """Khởi tạo instance ThreadingHTTPServer phục vụ cả Frontend và API."""
    database = db or JsonDatabase()
    handler = make_handler(database)
    return ThreadingHTTPServer(("0.0.0.0", port), handler)


def is_port_in_use(port: int) -> bool:
    """Kiểm tra nhanh xem cổng TCP đã có tiến trình khác lắng nghe hay chưa."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(0.2)
        return sock.connect_ex(("127.0.0.1", port)) == 0


def bind_server_with_fallback(
    preferred_port: int = DEFAULT_PORT,
    db: Optional[JsonDatabase] = None,
    max_tries: int = 10,
) -> Tuple[ThreadingHTTPServer, int]:
    """Khởi tạo server tại cổng ưu tiên, tự động dò cổng kế tiếp nếu cổng đang bận."""
    database = db or JsonDatabase()
    last_err: Optional[OSError] = None
    for offset in range(max_tries):
        candidate = preferred_port + offset
        if is_port_in_use(candidate):
            continue
        try:
            return create_server(port=candidate, db=database), candidate
        except OSError as exc:
            last_err = exc
    raise last_err if last_err else OSError("Không thể mở cổng HTTP cho server")


def main() -> None:
    parser = argparse.ArgumentParser(description="Chinese Vocabulary Master Server")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="Cong HTTP (mac dinh: 8080)")
    parser.add_argument("--no-browser", action="store_true", help="Khong tu dong mo trinh duyet")
    args = parser.parse_args()

    if is_vocab_server_running(args.port):
        print(f"[OK] May chu da san sang tai http://localhost:{args.port}. Dang mo trinh duyet...")
        if not args.no_browser:
            webbrowser.open(f"http://localhost:{args.port}")
        return

    server, actual_port = bind_server_with_fallback(preferred_port=args.port)
    lan_ip = get_lan_ip()

    print("==================================================================")
    print("  CHINESE VOCABULARY MASTER - PYTHON BACKEND & FRONTEND SERVER")
    print("==================================================================")
    print(f"  1. Dia chi tren may nay:         http://localhost:{actual_port}")
    print(f"  2. Chia se qua Wi-Fi lop hoc:    http://{lan_ip}:{actual_port}")
    print("  >> Nhan Ctrl + C de dung server <<")
    print("==================================================================")

    if not args.no_browser:
        webbrowser.open(f"http://localhost:{actual_port}")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nDa dung server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
