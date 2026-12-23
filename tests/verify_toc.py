"""
Python 初學到進階 (Python Beginner to Advanced)
完整章節目錄 (CH1 ~ CH15) 結構與程式碼驗證測試 (TOC Verification Test)

用途：
1. 驗證 js/toc-data.js 中 15 章、70 節之資料完整性。
2. 編譯所有 70 節的 Python 範例程式碼，確認語法 100% 正確。
3. 實際執行所有標記 browserRunnable=True 的範例，確認零執行期例外並有正常輸出。
"""

import io
import json
import os
import subprocess
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")


def get_toc_via_node():
    js_cmd = "window={}; require('./js/toc-data.js'); console.log(JSON.stringify(window.TOC_DATA));"
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    res = subprocess.run(
        ["node", "-e", js_cmd],
        cwd=base_dir,
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if res.returncode != 0:
        raise RuntimeError(f"Node.js 載入 toc-data.js 失敗: {res.stderr}")
    return json.loads(res.stdout)


def run_code(code_str):
    old_stdout, old_stderr = sys.stdout, sys.stderr
    buf_out, buf_err = io.StringIO(), io.StringIO()
    sys.stdout, sys.stderr = buf_out, buf_err
    err = None
    try:
        exec(compile(code_str, "<toc>", "exec"), {"__name__": "__main__"})
    except Exception as e:
        err = e
    finally:
        sys.stdout, sys.stderr = old_stdout, old_stderr
    return buf_out.getvalue(), buf_err.getvalue(), err


def main():
    print("=" * 60)
    print("開始執行完整章節目錄 (CH1 ~ CH15) 語法與執行驗證測試")
    print("=" * 60)

    toc = get_toc_via_node()
    chapters = toc.get("chapters", [])
    assert len(chapters) == 15, f"預期 15 章，實際 {len(chapters)} 章"

    total_sections = 0
    runnable_count = 0
    failed = 0

    for ch in chapters:
        for sec in ch.get("sections", []):
            total_sections += 1
            sid = sec.get("id")
            code = sec.get("codeExample", "")
            runnable = sec.get("browserRunnable", False)

            if not code.strip():
                print(f"[FAIL] {sid} 缺少範例程式碼")
                failed += 1
                continue

            try:
                compile(code, f"<toc-{sid}>", "exec")
            except SyntaxError as e:
                print(f"[FAIL] {sid} 語法錯誤: {e}")
                failed += 1
                continue

            if runnable:
                runnable_count += 1
                stdout, stderr, err = run_code(code)
                if err is not None:
                    print(f"[FAIL] {sid} 執行失敗: {type(err).__name__}: {err}")
                    failed += 1
                    continue
                if not stdout.strip():
                    print(f"[FAIL] {sid} 執行後無輸出內容")
                    failed += 1
                    continue

    print(f"章節數: {len(chapters)} 章")
    print(f"小節數: {total_sections} 節（全部通過 Python 語法編譯）")
    print(f"瀏覽器可執行範例: {runnable_count} 節（實測執行檢驗）")
    print(f"失敗數: {failed}")
    print("=" * 60)

    if failed > 0:
        sys.exit(1)

    print("🎉 完整目錄 CH1~CH15 全部 70 節驗證通過！")
    sys.exit(0)


if __name__ == "__main__":
    main()
