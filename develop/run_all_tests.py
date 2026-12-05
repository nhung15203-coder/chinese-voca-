"""Master Test Runner cho toàn bộ dự án (Python Backend + Frontend/Architecture)."""

import os
import re
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))


def _find_node_executable() -> str | None:
    """Tìm Node.js trong PATH hoặc thư mục cài đặt chuẩn trên Windows."""
    node_path = shutil.which("node")
    if node_path:
        return node_path
    candidates = [
        Path("C:/Program Files/nodejs/node.exe"),
        Path(os.environ.get("LOCALAPPDATA", "")) / "Programs/nodejs/node.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return str(candidate)
    return None


def _run_python_architecture_checks() -> bool:
    """Kiểm tra cấu trúc dự án, giới hạn dòng và tham chiếu HTML bằng Python."""
    max_lines = 1000
    violations = []
    skip_dirs = {".git", "node_modules", "__pycache__"}

    for dirpath, dirnames, filenames in os.walk(ROOT_DIR):
        dirnames[:] = [d for d in dirnames if d not in skip_dirs]
        rel_dir = Path(dirpath).relative_to(ROOT_DIR)
        if Path("frontend/js/vendor") in (rel_dir, *rel_dir.parents):
            continue
        for fname in filenames:
            if fname.lower().endswith((".py", ".js", ".html", ".css")):
                fpath = Path(dirpath) / fname
                line_count = len(fpath.read_text(encoding="utf-8").splitlines())
                if line_count > max_lines:
                    violations.append(f"{fpath.relative_to(ROOT_DIR)} ({line_count} dòng)")

    if violations:
        print("[FAIL] File vượt quá 1000 dòng:", ", ".join(violations))
        return False
    print("[PASS] Giới hạn < 1000 dòng cho tất cả mã nguồn")

    forbidden_root = [
        p.name
        for p in ROOT_DIR.iterdir()
        if p.is_file() and p.suffix.lower() in {".py", ".js", ".html", ".css"}
    ]
    if forbidden_root:
        print("[FAIL] Không được để file mã nguồn ở thư mục gốc:", ", ".join(forbidden_root))
        return False
    print("[PASS] Thư mục gốc sạch (không chứa mã nguồn)")

    for rel_html in ("frontend/index.html", "develop/frontend/test_suite.html"):
        html_path = ROOT_DIR / rel_html
        content = html_path.read_text(encoding="utf-8")
        refs = re.findall(r'<(?:script[^>]+src|link[^>]+href)="([^"]+)"', content)
        missing = []
        for ref in refs:
            if re.match(r"^https?://", ref, re.I):
                continue
            target = (html_path.parent / ref).resolve()
            if not target.is_file():
                missing.append(ref)
        if missing:
            print(f"[FAIL] Thiếu file tham chiếu trong {rel_html}:", ", ".join(missing))
            return False
    print("[PASS] Toàn bộ tham chiếu script/stylesheet đều hợp lệ")

    # Kiểm tra nhanh lỗi nháy đơn chưa escape trong thuộc tính JS (tránh SyntaxError khi thiếu Node.js)
    quote_errors = []
    for js_file in (ROOT_DIR / "frontend" / "js").rglob("*.js"):
        if "vendor" in js_file.parts:
            continue
        for lineno, line in enumerate(js_file.read_text(encoding="utf-8").splitlines(), 1):
            s = line.strip()
            for key in ("pinyin:", "meaning:", "hanzi:", "tip:", "title:"):
                if s.startswith(key):
                    val = s[len(key):].strip()
                    if val.startswith("'"):
                        inner = val[1:]
                        idx = 0
                        while idx < len(inner):
                            if inner[idx] == "\\":
                                idx += 2
                                continue
                            if inner[idx] == "'":
                                break
                            idx += 1
                        rest = inner[idx + 1:].strip()
                        if rest and rest not in (",", ""):
                            quote_errors.append(f"{js_file.relative_to(ROOT_DIR)}:{lineno}")
    if quote_errors:
        print("[FAIL] Phát hiện chuỗi JS chưa escape dấu nháy đơn:", ", ".join(quote_errors))
        return False
    print("[PASS] Kiểm tra cú pháp chuỗi JS hợp lệ")
    return True


def main() -> int:
    print("============================================================")
    print(" 1. KIỂM THỬ PYTHON BACKEND (develop/backend)")
    print("============================================================")
    suite = unittest.defaultTestLoader.discover(
        start_dir=str(ROOT_DIR / "develop" / "backend"),
        pattern="test_*.py",
        top_level_dir=str(ROOT_DIR),
    )
    runner = unittest.TextTestRunner(verbosity=2)
    py_result = runner.run(suite)

    print("============================================================")
    print(" 2. KIỂM THỬ FRONTEND & KIẾN TRÚC (develop/run_all_tests.js)")
    print("============================================================")
    node_exe = _find_node_executable()
    if node_exe:
        node_proc = subprocess.run(
            [node_exe, str(ROOT_DIR / "develop" / "run_all_tests.js")],
            cwd=str(ROOT_DIR),
        )
        arch_ok = node_proc.returncode == 0
    else:
        print("[INFO] Không tìm thấy Node.js — chạy kiểm tra kiến trúc bằng Python dự phòng...")
        arch_ok = _run_python_architecture_checks()

    all_ok = py_result.wasSuccessful() and arch_ok
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
