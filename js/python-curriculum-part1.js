/**
 * Python 完整教學課程資料庫 — 第一冊（CH1 ～ CH5）
 * 包含 5 個章節（stageId: 101 ~ 105）、共 26 個單元。
 *
 * 設計原則：
 * 1. 繁體中文（台灣習慣用語）：程式碼、變數、資料型別、串列、字典、集合、函式、引數、回傳值。
 * 2. 範例程式碼皆符合標準 Python 3 語法，非 local-env 單元皆不阻塞於 input()，且輸出結果可精確驗證。
 */

const PYTHON_CURRICULUM_PART1 = {
  stages: [
    {
      id: 101,
      categoryId: "python-complete",
      shortLabel: "CH1",
      badgeClass: "stage-1",
      title: "CH1 Python 簡介與程式編輯器介紹",
      enTitle: "CH1: Introduction to Python & Editors",
      description: "認識 Python 語言特色與應用領域，了解本機開發環境建置方式，掌握基本輸出入與第一個 Python 程式。",
      lessonIds: ["py-1-1", "py-1-2", "py-1-3", "py-1-4"]
    },
    {
      id: 102,
      categoryId: "python-complete",
      shortLabel: "CH2",
      badgeClass: "stage-2",
      title: "CH2 資料型別、變數與運算子",
      enTitle: "CH2: Data Types, Variables & Operators",
      description: "建立 Python 內建資料型別與動態型別變數觀念，熟練算術、比較、邏輯運算子與常用字串操作。",
      lessonIds: ["py-2-1", "py-2-2", "py-2-3", "py-2-4", "py-2-5"]
    },
    {
      id: 103,
      categoryId: "python-complete",
      shortLabel: "CH3",
      badgeClass: "stage-3",
      title: "CH3 資料儲存容器tuple-串列-字典-集合",
      enTitle: "CH3: Containers (Tuple, List, Dict, Set)",
      description: "掌握 Python 四大內建容器 tuple、list、dict 與 set 的特性、操作方法與實務選用時機。",
      lessonIds: ["py-3-1", "py-3-2", "py-3-3", "py-3-4", "py-3-5"]
    },
    {
      id: 104,
      categoryId: "python-complete",
      shortLabel: "CH4",
      badgeClass: "stage-4",
      title: "CH4 選擇結構",
      enTitle: "CH4: Conditional Statements",
      description: "學習使用 if、elif、else 與巢狀條件控制程式執行流程，並結合 in 運算子進行成員資格判斷。",
      lessonIds: ["py-4-1", "py-4-2", "py-4-3", "py-4-4", "py-4-5"]
    },
    {
      id: 105,
      categoryId: "python-complete",
      shortLabel: "CH5",
      badgeClass: "stage-5",
      title: "CH5 迴圈與生成式",
      enTitle: "CH5: Loops & Comprehensions",
      description: "精通 for 與 while 迴圈、巢狀迴圈、break/continue/else 流程控制，以及高效簡潔的生成式與產生器。",
      lessonIds: ["py-5-1", "py-5-2", "py-5-3", "py-5-4", "py-5-5", "py-5-6", "py-5-7"]
    }
  ],

  lessons: {
    // =========================================================================
    // CH1 Python 簡介與程式編輯器介紹
    // =========================================================================
    "py-1-1": {
      id: "py-1-1",
      stageId: 101,
      categoryId: "python-complete",
      title: "1-1 Python 簡介",
      enTitle: "Introduction to Python",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "了解 Python 的語言特性（直譯式、跨平台、高可讀性）",
        "認識 Python 在自動化、資料分析、網站開發與 AI 領域的應用",
        "學會透過 sys 與 platform 模組檢視執行環境資訊"
      ],
      syntax: `# 單行註解以井字號開頭
print("Hello, Python!")

# 匯入標準函式庫
import sys`,
      description: `Python 是由 Guido van Rossum 於 1991 年發表的通用型高階程式語言，設計哲學強調「程式碼的可讀性」與「簡潔明確的語法」。

1. **直譯式與動態型別**：程式碼不需要先經過繁瑣的編譯步驟即可直接執行，且變數無須事先宣告型別，開發與除錯效率極高。
2. **電池內附（Batteries Included）**：Python 內建豐富的標準函式庫，從文字處理、檔案系統到網路通訊都能直接呼叫，另有龐大的第三方套件生態（PyPI）。
3. **跨平台與廣泛應用**：可執行於 Windows、macOS、Linux 與嵌入式裝置，廣泛用於系統自動化、工業測試腳本、網站後端、資料科學與人工智慧。`,
      codeSnippet: `# 認識 Python 語言特性與簡單示範
language = "Python"
creator = "Guido van Rossum"
release_year = 1991

features = ["語法簡潔", "跨平台", "標準函式庫豐富"]

print(f"語言名稱：{language}")
print(f"創始人：{creator} ({release_year})")
print("主要特色：" + "、".join(features))
print("核心理念：簡單勝於複雜，可讀性至上。")`,
      expectedOutput: `語言名稱：Python
創始人：Guido van Rossum (1991)
主要特色：語法簡潔、跨平台、標準函式庫豐富
核心理念：簡單勝於複雜，可讀性至上。`,
      lineExplanations: [
        { line: 'language = "Python"', desc: '建立字串變數 language，不需要事先指定資料型別。' },
        { line: 'features = ["語法簡潔", "跨平台", "標準函式庫豐富"]', desc: '以方括號建立串列（list），用來存放多筆相關文字資料。' },
        { line: 'print(f"語言名稱：{language}")', desc: '使用 f-string 將變數值直接嵌入字串中並印出。' },
        { line: '"、".join(features)', desc: '使用頓號將串列中的所有字串元素串接成單一字串。' }
      ],
      commonMistakes: [
        {
          error: "誤用全形標點符號（例如全形括號（）或全形引號“”）",
          why: "Python 語法僅接受半形符號，在中文輸入法下打出的全形括號與引號會導致 SyntaxError。",
          fix: "撰寫程式碼時切換至半形英文輸入模式，僅在字串引號內部輸入中文內容。"
        }
      ],
      basicPractice: {
        question: "建立兩個變數 `name`（值為 `\"Python 3\"`）與 `goal`（值為 `\"自動化測試\"`），使用 `print()` 印出「我正在學習 Python 3，目標是自動化測試」。",
        hint: "搭配 f-string：`f\"我正在學習 {name}，目標是{goal}\"`。",
        solution: `name = "Python 3"
goal = "自動化測試"
print(f"我正在學習 {name}，目標是{goal}")`
      },
      advancedChallenge: {
        question: "建立一個包含三個 Python 應用領域的串列 `domains`，計算其項目數量，並印出「共 3 個領域：...」。",
        hint: "使用 `len(domains)` 取得長度，並用 `\" / \".join(domains)` 串接內容。",
        solution: `domains = ["自動化腳本", "資料分析", "網站開發"]
print(f"共 {len(domains)} 個領域：{' / '.join(domains)}")`
      }
    },

    "py-1-2": {
      id: "py-1-2",
      stageId: 101,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "1-2 Python 開發環境",
      enTitle: "Python Development Environment",
      difficulty: "入門",
      estTime: "15 分鐘",
      objectives: [
        "學會安裝 Python 3 並確認系統 PATH 環境變數設定",
        "認識常用程式編輯器（VS Code、PyCharm、IDLE、Jupyter）的差異",
        "掌握使用 venv 建立獨立虛擬環境與 pip 安裝套件的標準流程"
      ],
      syntax: `# 1. 檢查 Python 與 pip 版本（於終端機執行）
python --version
pip --version

# 2. 建立並啟用虛擬環境（Windows PowerShell）
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1`,
      description: `在開始撰寫本機專案前，建立乾淨且可重現的開發環境非常重要。

1. **安裝 Python 官方直譯器**：前往 python.org 下載最新穩定版 Python 3。在 Windows 安裝畫面中，務必勾選 **Add python.exe to PATH**，才能在 PowerShell 或 CMD 直接執行 \`python\` 指令。
2. **選擇合適的程式編輯器**：
   - **VS Code**：輕量、擴充套件豐富（安裝官方 Python Extension 即可具備自動補全與除錯功能），最推薦初學者與工程師使用。
   - **IDLE**：安裝 Python 時內建的簡易編輯器，適合快速測試幾行語法。
   - **PyCharm**：功能完整的整合開發環境（IDE），適合大型專案。
3. **虛擬環境（venv）**：不同專案可能需要不同版本的第三方套件。透過 \`python -m venv .venv\` 為每個專案建立隔離環境，能避免套件版本衝突。`,
      codeSnippet: `# 本單元為本機環境檢查腳本（建議於 VS Code 或本機終端機執行）
import sys
import platform

print("=== 本機 Python 環境資訊 ===")
print(f"Python 版本：{sys.version.split()[0]}")
print(f"直譯器路徑：{sys.executable}")
print(f"作業系統：{platform.system()} {platform.release()}")

# 判斷是否正在虛擬環境中執行
in_venv = sys.prefix != sys.base_prefix
print(f"是否位於虛擬環境：{in_venv}")`,
      expectedOutput: `[本機終端機執行範例輸出]
=== 本機 Python 環境資訊 ===
Python 版本：3.12.x
直譯器路徑：C:\\project\\.venv\\Scripts\\python.exe
作業系統：Windows 11
是否位於虛擬環境：True`,
      lineExplanations: [
        { line: 'import sys', desc: '匯入系統模組，用來讀取直譯器版本與執行檔路徑。' },
        { line: 'sys.version.split()[0]', desc: '擷取版本字串的第一段，取得精簡的版號（如 3.12.4）。' },
        { line: 'platform.system()', desc: '回傳目前作業系統名稱（Windows、Linux 或 Darwin）。' },
        { line: 'in_venv = sys.prefix != sys.base_prefix', desc: '比對環境前綴路徑，若兩者不同代表目前正處於 venv 虛擬環境中。' }
      ],
      commonMistakes: [
        {
          error: "在終端機輸入 python 出現「無法辨識 'python' 詞彙」",
          why: "安裝 Python 時未勾選 Add python.exe to PATH，系統找不到執行檔位置。",
          fix: "重新執行 Python 安裝程式選擇 Modify 並勾選加入 PATH，或在 Windows 改用 `py --version` 呼叫內建啟動器。"
        }
      ],
      basicPractice: {
        question: "請寫出在終端機中建立名為 `my_env` 的虛擬環境，並在 Windows PowerShell 啟用它的指令。",
        hint: "使用 `python -m venv` 建立，並執行 `Scripts\\Activate.ps1`。",
        solution: `python -m venv my_env
.\\my_env\\Scripts\\Activate.ps1`
      },
      advancedChallenge: {
        question: "寫一段 Python 程式碼，檢查目前 Python 主版本是否大於等於 3 且次版本大於等於 10，並印出檢查結果。",
        hint: "使用 `sys.version_info` 元組，例如 `sys.version_info >= (3, 10)`。",
        solution: `import sys
is_modern = sys.version_info >= (3, 10)
print(f"符合 Python 3.10+ 需求：{is_modern}")`
      }
    },

    "py-1-3": {
      id: "py-1-3",
      stageId: 101,
      categoryId: "python-complete",
      title: "1-3 Python 的輸入與輸出",
      enTitle: "Input and Output in Python",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "熟練 print() 的 sep（分隔字元）與 end（結尾字元）參數用法",
        "理解 input() 讀取使用者輸入的特性與回傳型別必為 str",
        "學會使用 f-string 進行對齊與小數點位數格式化輸出"
      ],
      syntax: `# 輸出語法
print(值1, 值2, sep="分隔符", end="結尾符")

# 輸入語法（於互動式終端機使用，回傳值恆為字串 str）
# user_name = input("請輸入姓名：")`,
      description: `程式與使用者互動最基礎的方式就是「輸入（Input）」與「輸出（Output）」。

1. **print() 輸出控制**：
   - 預設可傳入多個參數，彼此以空白字元分隔，結尾自動換行。
   - 透過 \`sep\` 可改變項目之間的分隔符號（例如 \`sep="-"\`）；透過 \`end\` 可改變結尾字元（例如 \`end=" | "\` 讓下次輸出接在同一行）。
2. **input() 讀取輸入**：
   - 在本機終端機執行 \`name = input("請輸入姓名：")\` 時，程式會暫停等待使用者輸入並按下 Enter。
   - **重要觀念**：\`input()\` 的回傳值永遠是字串（\`str\`），若要進行數學運算，必須先用 \`int()\` 或 \`float()\` 轉型。
   - 本線上練習環境不支援阻塞式鍵盤等待，因此範例採用「模擬輸入字串」示範轉型與格式化流程。`,
      codeSnippet: `# 1. print() 的 sep 與 end 參數示範
print("2026", "09", "10", sep="-")
print("載入資料中", end="... ")
print("完成！")

# 2. 模擬 input() 取得使用者輸入（input() 回傳值皆為字串 str）
simulated_name = "林小明"
simulated_score_text = "92.5"  # 相當於 input("請輸入分數：") 的回傳值

# 轉型為浮點數後進行計算
score = float(simulated_score_text)
bonus_score = score + 5

# 3. 使用 f-string 格式化輸出（保留小數點後 1 位）
print(f"學員：{simulated_name}｜原始分數：{score:.1f}｜加分後：{bonus_score:.1f}")`,
      expectedOutput: `2026-09-10
載入資料中... 完成！
學員：林小明｜原始分數：92.5｜加分後：97.5`,
      lineExplanations: [
        { line: 'print("2026", "09", "10", sep="-")', desc: '將預設的空白分隔改為連字號「-」，輸出標準日期格式。' },
        { line: 'print("載入資料中", end="... ")', desc: '將預設換行符 \\n 改為「... 」，讓下一行 print() 接著印在同一行。' },
        { line: 'score = float(simulated_score_text)', desc: '把模擬自 input() 取得的字串 "92.5" 轉換為浮點數，才能進行加法運算。' },
        { line: 'f"...{bonus_score:.1f}"', desc: 'f-string 中的 :.1f 指定數值以固定小數點後 1 位顯示。' }
      ],
      commonMistakes: [
        {
          error: "直接拿 input() 的結果與數字相加引發 TypeError",
          why: "input() 永遠回傳字串 str，例如 '90' + 5 會觸發 TypeError: can only concatenate str (not \"int\") to str。",
          fix: "先以 `int(text)` 或 `float(text)` 轉型成數值後再運算。"
        }
      ],
      basicPractice: {
        question: "使用單一 `print()` 函式與 `sep` 參數，將 `\"192\"`, `\"168\"`, `\"0\"`, `\"100\"` 印成 IP 位址 `192.168.0.100`。",
        hint: "設定 `sep=\".\"`。",
        solution: `print("192", "168", "0", "100", sep=".")`
      },
      advancedChallenge: {
        question: "模擬輸入商品單價字串 `\"120\"` 與數量字串 `\"3\"`，轉型計算總金額後，使用 f-string 印出「總金額：NT$ 360 元」。",
        hint: "使用 `int()` 轉換兩個字串，相乘後嵌入 f-string。",
        solution: `price = int("120")
qty = int("3")
print(f"總金額：NT$ {price * qty} 元")`
      }
    },

    "py-1-4": {
      id: "py-1-4",
      stageId: 101,
      categoryId: "python-complete",
      title: "1-4 第一個Python 程式",
      enTitle: "Your First Python Program",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "了解 Python 程式碼由上而下的循序執行流程",
        "學會撰寫清楚的單行註解與多行說明提升可讀性",
        "完成一個可執行的個人化問候與簡易計算小程式"
      ],
      syntax: `# 單行註解：說明程式碼意圖
變數名稱 = 值
結果 = 變數名稱 + 運算
print(結果)`,
      description: `撰寫第一個完整的小程式時，除了讓電腦正確執行，更要養成良好的程式結構習慣。

1. **由上而下循序執行**：Python 直譯器會從檔案第 1 行開始逐行往下執行，因此變數必須「先定義、後使用」。
2. **善用註解（Comments）**：以 \`#\` 開頭的文字會被直譯器忽略，專門用來記錄程式邏輯、單位或注意事項，方便日後的自己與團隊閱讀。
3. **縮排規則（Indentation）**：在最外層的程式碼不可隨意加上前導空白，否則會觸發 \`IndentationError\`。`,
      codeSnippet: `# 第一個 Python 程式：簡易工時薪資試算
# 1. 設定輸入資料
worker_name = "陳工程師"
hourly_rate = 350
work_hours = 8

# 2. 執行邏輯計算
daily_pay = hourly_rate * work_hours

# 3. 輸出最終報表
print("========================")
print("      每日薪資試算      ")
print("========================")
print(f"姓名：{worker_name}")
print(f"時薪：{hourly_rate} 元")
print(f"工時：{work_hours} 小時")
print(f"日薪合計：{daily_pay} 元")`,
      expectedOutput: `========================
      每日薪資試算      
========================
姓名：陳工程師
時薪：350 元
工時：8 小時
日薪合計：2800 元`,
      lineExplanations: [
        { line: '# 第一個 Python 程式：簡易工時薪資試算', desc: '以 # 開頭的註解不會被執行，用來說明程式目的。' },
        { line: 'hourly_rate = 350', desc: '將整數 350 指派給具語意名稱的變數 hourly_rate。' },
        { line: 'daily_pay = hourly_rate * work_hours', desc: '將時薪與工時相乘，並把計算結果存入 daily_pay。' },
        { line: 'print(f"日薪合計：{daily_pay} 元")', desc: '整合文字與計算結果，輸出清晰的報表資訊。' }
      ],
      commonMistakes: [
        {
          error: "IndentationError: unexpected indent",
          why: "在一般頂層敘述句前方不小心多打了空白鍵或 Tab。",
          fix: "確保頂層程式碼全部靠最左側對齊，不要有額外的前導空白。"
        },
        {
          error: "NameError: name 'daily_pay' is not defined",
          why: "在尚未賦值建立變數之前就嘗試 print()，或是變數名稱拼字大小寫不一致。",
          fix: "確認變數已先定義，並核對大小寫拼字完全一致（Python 區分大小寫）。"
        }
      ],
      basicPractice: {
        question: "寫一段程式計算長方形面積：設定 `width = 12`、`height = 5`，計算 `area` 後印出 `長方形面積：60`。",
        hint: "面積公式為 `width * height`。",
        solution: `width = 12
height = 5
area = width * height
print(f"長方形面積：{area}")`
      },
      advancedChallenge: {
        question: "延續面積計算，同時計算並印出周長 `perimeter = (width + height) * 2`，兩行分別輸出面積與周長。",
        hint: "注意加法需用括號包起來再乘以 2。",
        solution: `width = 12
height = 5
area = width * height
perimeter = (width + height) * 2
print(f"長方形面積：{area}")
print(f"長方形周長：{perimeter}")`
      }
    },

    // =========================================================================
    // CH2 資料型別、變數與運算子
    // =========================================================================
    "py-2-1": {
      id: "py-2-1",
      stageId: 102,
      categoryId: "python-complete",
      title: "2-1 Python 資料型別",
      enTitle: "Python Data Types",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "認識 Python 基本內建資料型別：int、float、str、bool、NoneType",
        "學會使用 type() 函式查詢物件的實際資料型別",
        "掌握 int()、float()、str()、bool() 等顯式型別轉換"
      ],
      syntax: `type(物件)          # 查詢資料型別
int("42")           # 轉為整數
float("3.14")       # 轉為浮點數
str(100)            # 轉為字串
bool(1)             # 轉為布林值`,
      description: `在 Python 中，所有資料都是物件，每個物件都有其對應的「資料型別（Data Type）」，決定了它能儲存什麼內容以及能進行哪些運算。

1. **整數（int）**：不含小數點的正負整數與 0，Python 支援任意精度大整數，不會發生整數溢位。
2. **浮點數（float）**：帶有小數點或科學記號的實數（例如 \`3.14\`、\`1.5e3\`）。
3. **字串（str）**：以單引號或雙引號包圍的文字序列。
4. **布林值（bool）**：僅有 \`True\` 與 \`False\` 兩種值（注意首字大寫），用於邏輯判斷。
5. **空值（NoneType）**：以 \`None\` 表示「尚無數值」或「空缺」，常作為預設值。`,
      codeSnippet: `count = 10              # int
temperature = 26.5      # float
device_name = "HMI-01"  # str
is_online = True        # bool
last_error = None       # NoneType

print(count, type(count).__name__)
print(temperature, type(temperature).__name__)
print(device_name, type(device_name).__name__)
print(is_online, type(is_online).__name__)
print(last_error, type(last_error).__name__)

# 顯式型別轉換
raw_port = "502"
port_num = int(raw_port)
print(f"轉型前：{type(raw_port).__name__} -> 轉型後：{port_num} ({type(port_num).__name__})")`,
      expectedOutput: `10 int
26.5 float
HMI-01 str
True bool
None NoneType
轉型前：str -> 轉型後：502 (int)`,
      lineExplanations: [
        { line: 'type(count).__name__', desc: '透過 type() 取得型別物件，並以 .__name__ 取出簡潔的型別名稱字串。' },
        { line: 'is_online = True', desc: '布林值 True 與 False 第一個字母必須大寫，且不可加上引號。' },
        { line: 'last_error = None', desc: 'None 代表空值，與空字串 "" 或數字 0 不同。' },
        { line: 'port_num = int(raw_port)', desc: '將純數字字串 "502" 轉換為整數 502。' }
      ],
      commonMistakes: [
        {
          error: "ValueError: invalid literal for int() with base 10: '3.14'",
          why: "int() 無法直接把帶有小數點的字串轉換成整數。",
          fix: "先用 `float('3.14')` 轉成浮點數，再視需要用 `int(float('3.14'))` 取整數部分。"
        }
      ],
      basicPractice: {
        question: "建立變數 `pi_str = \"3.14159\"`，將它轉為浮點數 `pi_val`，並印出 `pi_val` 及其型別名稱。",
        hint: "使用 `float(pi_str)` 與 `type(pi_val).__name__`。",
        solution: `pi_str = "3.14159"
pi_val = float(pi_str)
print(pi_val, type(pi_val).__name__)`
      },
      advancedChallenge: {
        question: "觀察 `bool(0)`、`bool(\"\")`、`bool(\"False\")` 三者的結果並印出，理解非空字串轉布林值的規則。",
        hint: "任何非空字串（即使是 `\"False\"`）轉成 `bool` 都是 `True`。",
        solution: `print(bool(0), bool(""), bool("False"))`
      }
    },

    "py-2-2": {
      id: "py-2-2",
      stageId: 102,
      categoryId: "python-complete",
      title: "2-2 變數",
      enTitle: "Variables & Naming Rules",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "理解 Python 變數是「物件參考（標籤）」的概念與動態型別特性",
        "熟記合法變數命名規則與 PEP 8 snake_case 命名慣例",
        "學會多重指派與變數值交換的 Python 簡潔寫法"
      ],
      syntax: `# 單一指派
user_age = 28

# 多重指派與值交換
x, y = 10, 20
x, y = y, x`,
      description: `變數（Variable）就像是貼在資料物件上的名稱標籤，讓我們能透過有意義的名稱反覆存取與更新資料。

1. **合法命名規則**：
   - 只能包含英文字母、數字與底線（\`_\`），且**不可用數字開頭**（如 \`1st_item\` 不合法）。
   - 區分大小寫（\`score\` 與 \`Score\` 是兩個不同變數）。
   - 不可使用 Python 保留字（如 \`if\`、\`for\`、\`class\`、\`def\`）。
2. **PEP 8 命名建議**：一般變數與函式採用小寫加底線（\`snake_case\`，如 \`max_retry_count\`）；常數慣例使用全大寫加底線（\`MAX_TIMEOUT = 30\`）。
3. **多重指派與交換**：Python 允許在同一行指派多個變數，甚至不需要暫存變數就能直接交換兩個變數的值（\`a, b = b, a\`）。`,
      codeSnippet: `# 常數與一般變數命名示範
MAX_RETRY = 3
device_id = "PLC-A01"
current_temp = 24.8

# 動態型別：同一個變數可重新指向其他型別物件
status = 200
print("原始 status：", status, type(status).__name__)
status = "OK"
print("更新 status：", status, type(status).__name__)

# 多重指派與無暫存變數交換
a, b = 10, 99
print(f"交換前：a={a}, b={b}")
a, b = b, a
print(f"交換後：a={a}, b={b}")
print(f"設備 {device_id} 溫度 {current_temp}°C（最大重試 {MAX_RETRY} 次）")`,
      expectedOutput: `原始 status： 200 int
更新 status： OK str
交換前：a=10, b=99
交換後：a=99, b=10
設備 PLC-A01 溫度 24.8°C（最大重試 3 次）`,
      lineExplanations: [
        { line: 'MAX_RETRY = 3', desc: '全大寫加底線代表「常數」約定，提醒開發者不要在程式中隨意修改。' },
        { line: 'status = "OK"', desc: '動態型別允許變數重新指向字串物件，原本指向的整數 200 會自動解除連結。' },
        { line: 'a, b = 10, 99', desc: '利用元組解包（Unpacking）同時為兩個變數賦值。' },
        { line: 'a, b = b, a', desc: 'Python 專屬的簡潔交換語法，無須建立暫存變數 temp。' }
      ],
      commonMistakes: [
        {
          error: "覆蓋內建函式名稱，例如把變數命名為 list、str、sum 或 print",
          why: "若寫了 `sum = 100`，後續再呼叫內建函式 `sum([1, 2, 3])` 時會引發 TypeError: 'int' object is not callable。",
          fix: "改用更具描述性的名稱，例如 `total_sum = 100`、`item_list = []`。"
        }
      ],
      basicPractice: {
        question: "宣告兩個變數 `first = \"A\"` 與 `second = \"B\"`，使用 Python 單行語法交換它們的值後印出 `first, second`。",
        hint: "使用 `first, second = second, first`。",
        solution: `first = "A"
second = "B"
first, second = second, first
print(first, second)`
      },
      advancedChallenge: {
        question: "使用一行多重指派設定 `x = y = z = 0`，接著將 `x` 加 5、`y` 加 10，最後印出 `x, y, z`。",
        hint: "鏈式指派 `x = y = z = 0` 對不可變整數是安全的，修改 `x` 不會影響 `y` 與 `z`。",
        solution: `x = y = z = 0
x += 5
y += 10
print(x, y, z)`
      }
    },

    "py-2-3": {
      id: "py-2-3",
      stageId: 102,
      categoryId: "python-complete",
      title: "2-3 運算子",
      enTitle: "Operators in Python",
      difficulty: "入門",
      estTime: "15 分鐘",
      objectives: [
        "熟練算術運算子，特別是 /、//（整除）、%（餘數）與 **（次方）的差異",
        "掌握複合指派運算子（+=、-=、*=）與比較運算子（==、!=、>=）",
        "理解邏輯運算子（and、or、not）與運算子優先順序"
      ],
      syntax: `# 算術：+  -  *  /  //  %  **
# 比較：==  !=  >  <  >=  <=
# 邏輯：and  or  not
# 複合指派：+=  -=  *=  /=`,
      description: `運算子（Operators）用來對變數與數值執行數學運算、大小比較與布林邏輯判斷。

1. **算術運算子**：
   - \`/\` 永遠回傳浮點數（例如 \`10 / 2\` 為 \`5.0\`）。
   - \`//\` 為地板除法（整除），回傳商數（例如 \`17 // 5\` 為 \`3\`）。
   - \`%\` 為取餘數（例如 \`17 % 5\` 為 \`2\`），常用於判斷奇偶數或週期循環。
   - \`**\` 為次方運算（例如 \`2 ** 8\` 為 \`256\`）。
2. **比較運算子**：回傳布林值 \`True\` 或 \`False\`。Python 支援鏈式比較（例如 \`0 <= score <= 100\`）。
3. **邏輯運算子**：\`and\`（且，兩者皆真才為真）、\`or\`（或，任一為真即為真）、\`not\`（反向）。
4. **優先順序**：括號 \`()\` > 次方 \`**\` > 乘除 \`* / // %\` > 加減 \`+ -\` > 比較 > \`not\` > \`and\` > \`or\`。善用括號可讓邏輯一目了然。`,
      codeSnippet: `total_seconds = 135
minutes = total_seconds // 60
seconds = total_seconds % 60
print(f"{total_seconds} 秒 = {minutes} 分 {seconds} 秒")

# 次方與浮點除法
print("2 的 8 次方：", 2 ** 8)
print("10 / 4 =", 10 / 4)

# 複合指派
counter = 10
counter += 5
counter *= 2
print("複合指派結果：", counter)

# 比較與邏輯運算
temp = 28
is_safe = (20 <= temp <= 35) and (counter != 0)
print("溫度與計數器皆正常：", is_safe)
print("反向判斷：", not is_safe)`,
      expectedOutput: `135 秒 = 2 分 15 秒
2 的 8 次方： 256
10 / 4 = 2.5
複合指派結果： 30
溫度與計數器皆正常： True
反向判斷： False`,
      lineExplanations: [
        { line: 'minutes = total_seconds // 60', desc: '利用整除運算子 // 取得完整的分鐘數。' },
        { line: 'seconds = total_seconds % 60', desc: '利用餘數運算子 % 取得不足一分鐘的剩餘秒數。' },
        { line: 'counter += 5', desc: '等同於 counter = counter + 5，讓累加寫法更精簡。' },
        { line: '20 <= temp <= 35', desc: 'Python 支援數學直覺的鏈式比較，等同於 20 <= temp and temp <= 35。' }
      ],
      commonMistakes: [
        {
          error: "把等於比較「==」誤寫成指派「=」",
          why: "單一等號 = 代表賦值，不能用在條件比較中，會導致 SyntaxError。",
          fix: "判斷兩者是否相等時，一律使用雙等號 `==`。"
        }
      ],
      basicPractice: {
        question: "有 47 顆蘋果，每 6 顆裝成一盒，計算最多可裝滿幾盒、還剩下幾顆，並印出結果。",
        hint: "分別使用 `47 // 6` 與 `47 % 6`。",
        solution: `boxes = 47 // 6
remain = 47 % 6
print(f"可裝滿 {boxes} 盒，剩下 {remain} 顆")`
      },
      advancedChallenge: {
        question: "給定 `age = 22` 與 `has_ticket = True`，寫出布林運算式判斷是否符合入場資格（年滿 18 歲且持有門票），並印出布林結果。",
        hint: "結合 `>=` 與 `and` 運算子。",
        solution: `age = 22
has_ticket = True
can_enter = (age >= 18) and has_ticket
print(can_enter)`
      }
    },

    "py-2-4": {
      id: "py-2-4",
      stageId: 102,
      categoryId: "python-complete",
      title: "2-4 字串",
      enTitle: "Strings & Common Methods",
      difficulty: "入門",
      estTime: "15 分鐘",
      objectives: [
        "掌握字串索引（正向與負向）與切片（Slicing）語法",
        "熟練常用字串方法：strip()、upper()、lower()、replace()、split()、join()",
        "理解字串「不可變（Immutable）」的特性"
      ],
      syntax: `s[起始:結束:步長]      # 字串切片（含起始、不含結束）
s.strip()              # 去除頭尾空白
s.replace("舊", "新")  # 替換子字串
s.split(",")           # 依分隔符拆成串列`,
      description: `字串（\`str\`）是處理文字資料最核心的型別，本質上是由字元組成的有序序列。

1. **索引與切片**：
   - 正向索引從 \`0\` 開始，負向索引從 \`-1\`（最後一個字元）往前數。
   - 切片語法 \`s[start:end:step]\` 可擷取區間子字串，注意結果包含 \`start\` 但**不包含** \`end\`。
2. **不可變特性（Immutable）**：字串建立後無法直接修改其中某個字元（如 \`s[0] = 'A'\` 會報錯），所有字串方法（如 \`replace()\`、\`upper()\`）都會回傳一個**新的字串**。
3. **實務常用方法**：\`strip()\` 清理頭尾空白、\`split()\` 拆分欄位、\`join()\` 合併串列、\`replace()\` 替換文字。`,
      codeSnippet: `raw_log = "  [INFO] device=HMI-200, status=ready  "

# 1. 去除空白與大小寫轉換
clean_log = raw_log.strip()
print("清理後：", clean_log)
print("擷取標籤：", clean_log[1:5])
print("最後五字：", clean_log[-5:])

# 2. 替換與拆分
updated_log = clean_log.replace("ready", "running")
print("更新狀態：", updated_log)

# 3. 拆解 CSV 格式文字並重新組合
csv_line = "溫度,壓力,轉速"
fields = csv_line.split(",")
print("拆分串列：", fields)
print("重新串接：", " | ".join(fields))`,
      expectedOutput: `清理後： [INFO] device=HMI-200, status=ready
擷取標籤： INFO
最後五字： ready
更新狀態： [INFO] device=HMI-200, status=running
拆分串列： ['溫度', '壓力', '轉速']
重新串接： 溫度 | 壓力 | 轉速`,
      lineExplanations: [
        { line: 'clean_log = raw_log.strip()', desc: '移除字串前後多餘空白並存入新變數，原 raw_log 不受影響。' },
        { line: 'clean_log[1:5]', desc: '從索引 1 取到索引 4（不含 5），精準擷取出 "INFO"。' },
        { line: 'clean_log[-5:]', desc: '從倒數第 5 個字元一路取到字串結尾。' },
        { line: 'csv_line.split(",")', desc: '以逗號為分隔符將字串切分成包含 3 個元素的串列。' }
      ],
      commonMistakes: [
        {
          error: "呼叫 s.replace(...) 後沒有重新指派變數，以為原字串已被修改",
          why: "字串是不可變物件，replace() 與 strip() 等方法只會回傳新字串，不會原地修改原變數。",
          fix: "務必將回傳值指派給變數，例如 `s = s.replace('old', 'new')`。"
        }
      ],
      basicPractice: {
        question: "給定 `code = \"PY-2026-TW\"`，利用切片擷取出中間的年份 `\"2026\"` 並印出。",
        hint: "`2` 的索引是 3，`6` 的索引是 6，切片結束索引要寫 7。",
        solution: `code = "PY-2026-TW"
print(code[3:7])`
      },
      advancedChallenge: {
        question: "將 `text = \"  apple, banana, cherry  \"` 去除頭尾空白、全部轉為大寫，再將逗號空白 `\", \"` 替換為 `\" / \"` 後印出。",
        hint: "可串接方法：`text.strip().upper().replace(\", \", \" / \")`。",
        solution: `text = "  apple, banana, cherry  "
result = text.strip().upper().replace(", ", " / ")
print(result)`
      }
    },

    "py-2-5": {
      id: "py-2-5",
      stageId: 102,
      categoryId: "python-complete",
      title: "2-5 範例練習",
      enTitle: "CH2 Comprehensive Practice",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "綜合運用資料型別轉換、算術運算子與字串處理方法",
        "練習從原始文字資料解析數值並計算統計指標（如 BMI 與折扣金額）",
        "培養將需求拆解為「輸入解析 → 運算處理 → 格式化輸出」的程式思維"
      ],
      syntax: `# 綜合實作結構
# 1. 解析原始字串資料（strip / split / float / int）
# 2. 套用公式計算結果
# 3. 以 f-string 格式化輸出報表`,
      description: `本章範例練習結合前面學過的變數、型別轉換、算術運算與字串處理，完成兩個貼近實務的小工具：

1. **BMI 健康指數計算**：將身高（公分）換算為公尺，套用公式 \`BMI = 體重 / (身高公尺 ** 2)\`，並保留小數點後兩位。
2. **訂單文字解析與結帳試算**：從半結構化的訂單字串（如 \`" 滑鼠:650:2 "\`）拆分品名、單價與數量，計算折扣後應付總額。`,
      codeSnippet: `# 練習一：BMI 指數計算
height_cm = 172.0
weight_kg = 68.5
height_m = height_cm / 100
bmi = weight_kg / (height_m ** 2)
print(f"身高：{height_cm} cm，體重：{weight_kg} kg -> BMI = {bmi:.2f}")

# 練習二：解析訂單字串並計算 9 折後總金額
raw_order = "  無線滑鼠:650:2  "
parts = raw_order.strip().split(":")

item_name = parts[0]
unit_price = int(parts[1])
quantity = int(parts[2])
discount = 0.9

subtotal = unit_price * quantity
final_total = int(subtotal * discount)

print(f"商品：{item_name}｜單價：{unit_price}｜數量：{quantity}")
print(f"原價：{subtotal} 元｜9 折優惠價：{final_total} 元")`,
      expectedOutput: `身高：172.0 cm，體重：68.5 kg -> BMI = 23.15
商品：無線滑鼠｜單價：650｜數量：2
原價：1300 元｜9 折優惠價：1170 元`,
      lineExplanations: [
        { line: 'bmi = weight_kg / (height_m ** 2)', desc: '使用括號確保先計算身高平方，再由體重除以平方值。' },
        { line: 'parts = raw_order.strip().split(":")', desc: '先清除前後空白，再依冒號切分為 ["無線滑鼠", "650", "2"]。' },
        { line: 'unit_price = int(parts[1])', desc: '將切分出的單價字串轉型為整數以便進行乘法運算。' },
        { line: 'final_total = int(subtotal * discount)', desc: '計算 9 折後轉為整數金額，避免出現多餘小數點。' }
      ],
      commonMistakes: [
        {
          error: "忘記將身高從公分換算為公尺，導致算出的 BMI 數值異常偏小",
          why: "物理單位未統一，直接用 172 平方會放大 10,000 倍。",
          fix: "養成在變數名稱標註單位的好習慣（如 `height_cm` 與 `height_m`）。"
        }
      ],
      basicPractice: {
        question: "寫一段程式將攝氏溫度 `celsius = 25` 換算為華氏溫度（公式：`F = C * 9 / 5 + 32`），印出 `25°C = 77.0°F`。",
        hint: "直接套用算術運算子並以 f-string 格式化輸出。",
        solution: `celsius = 25
fahrenheit = celsius * 9 / 5 + 32
print(f"{celsius}°C = {fahrenheit:.1f}°F")`
      },
      advancedChallenge: {
        question: "解析字串 `\"SensorA|23.4|25.6|24.0\"`，取出感測器名稱與三個量測值，計算平均值並印出 `SensorA 平均溫度：24.33`。",
        hint: "用 `split(\"|\")` 切分後，將索引 1、2、3 轉為 `float` 相加除以 3。",
        solution: `raw = "SensorA|23.4|25.6|24.0"
cols = raw.split("|")
avg = (float(cols[1]) + float(cols[2]) + float(cols[3])) / 3
print(f"{cols[0]} 平均溫度：{avg:.2f}")`
      }
    },

    // =========================================================================
    // CH3 資料儲存容器 tuple-串列-字典-集合
    // =========================================================================
    "py-3-1": {
      id: "py-3-1",
      stageId: 103,
      categoryId: "python-complete",
      title: "3-1 tuple",
      enTitle: "Tuples (Immutable Sequences)",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "理解 tuple（元組）有序且不可變（Immutable）的核心特性",
        "學會單元素 tuple 的逗號語法與元組解包（Unpacking）",
        "掌握 tuple 的常用操作：索引、切片、count() 與 index()"
      ],
      syntax: `point = (10, 20)        # 建立一般 tuple
single = (42,)          # 單元素 tuple 必須加上尾隨逗號
x, y = point            # 元組解包（Unpacking）`,
      description: `\`tuple\`（元組）是用小括號 \`()\` 建立的有序資料容器，最大的特色是**一旦建立便無法新增、修改或刪除元素（不可變）**。

1. **為什麼需要 tuple？**：適合存放不應被意外更改的固定資料，例如座標 \`(x, y)\`、RGB 色彩 \`(255, 128, 0)\`、資料庫查詢結果或函式多重回傳值；且記憶體佔用比串列更少。
2. **單元素陷阱**：\`(42)\` 會被視為加上括號的整數 \`42\`，必須加上逗號寫成 \`(42,)\` 才是單元素 tuple。
3. **解包（Unpacking）**：可以直接將 tuple 中的元素依序指派給多個變數，搭配星號 \`*\` 還能一次接收剩餘的多個元素。`,
      codeSnippet: `# 建立 tuple 與單元素語法
rgb_blue = (30, 144, 255)
single_item = ("Modbus",)
print("RGB 藍色：", rgb_blue, "型別：", type(rgb_blue).__name__)
print("單元素 tuple：", single_item, "型別：", type(single_item).__name__)

# 解包（Unpacking）
r, g, b = rgb_blue
print(f"R={r}, G={g}, B={b}")

# 查詢方法與星號解包
records = ("OK", "WARN", "OK", "ERR", "OK")
first, *middle, last = records
print("OK 出現次數：", records.count("OK"))
print("首次 WARN 索引：", records.index("WARN"))
print(f"首筆：{first}｜中間：{middle}｜末筆：{last}")`,
      expectedOutput: `RGB 藍色： (30, 144, 255) 型別： tuple
單元素 tuple： ('Modbus',) 型別： tuple
R=30, G=144, B=255
OK 出現次數： 3
首次 WARN 索引： 1
首筆：OK｜中間：['WARN', 'OK', 'ERR']｜末筆：OK`,
      lineExplanations: [
        { line: 'single_item = ("Modbus",)', desc: '加上尾隨逗號讓 Python 辨識為長度 1 的 tuple，而非一般字串。' },
        { line: 'r, g, b = rgb_blue', desc: '將三個元素依序解包至 r、g、b 三個變數。' },
        { line: 'first, *middle, last = records', desc: '使用星號 * 收集頭尾以外的所有中間元素為串列。' },
        { line: 'records.count("OK")', desc: '統計指定值在 tuple 中出現的總次數。' }
      ],
      commonMistakes: [
        {
          error: "TypeError: 'tuple' object does not support item assignment",
          why: "嘗試執行 `rgb_blue[0] = 0` 直接修改 tuple 內部元素。",
          fix: "若資料需要頻繁增刪修改，請改用串列 `list`；或重新建立一個新的 tuple。"
        }
      ],
      basicPractice: {
        question: "建立一個包含網路主機與埠號的 tuple `endpoint = (\"192.168.1.10\", 502)`，解包為 `host` 與 `port` 後印出 `連線目標：192.168.1.10:502`。",
        hint: "使用 `host, port = endpoint`。",
        solution: `endpoint = ("192.168.1.10", 502)
host, port = endpoint
print(f"連線目標：{host}:{port}")`
      },
      advancedChallenge: {
        question: "建立單元素 tuple `t = (100,)`，將它與 `(200, 300)` 串接成新的 tuple，並印出新 tuple 與其長度。",
        hint: "tuple 支援 `+` 運算子串接並回傳新 tuple。",
        solution: `t = (100,)
t2 = t + (200, 300)
print(t2, len(t2))`
      }
    },

    "py-3-2": {
      id: "py-3-2",
      stageId: 103,
      categoryId: "python-complete",
      title: "3-2 串列(list)",
      enTitle: "Lists (Mutable Sequences)",
      difficulty: "入門",
      estTime: "15 分鐘",
      objectives: [
        "掌握串列（list）的建立、索引修改與切片操作",
        "熟練新增（append、insert、extend）與刪除（pop、remove）方法",
        "區分原地排序 sort() 與回傳新串列 sorted() 的差異"
      ],
      syntax: `items = [10, 20, 30]
items.append(40)       # 尾端新增
items.insert(1, 15)    # 指定索引插入
removed = items.pop()  # 取出並移除最後一項
items.sort()           # 原地排序`,
      description: `串列（\`list\`）是 Python 最常使用的有序、**可變（Mutable）**容器，使用中括號 \`[]\` 建立，可容納任意型別且可重複的元素。

1. **新增元素**：\`append(x)\` 加到尾端、\`insert(i, x)\` 插入指定位置、\`extend(iterable)\` 一次附加多個元素。
2. **移除元素**：\`pop(i)\` 移除並回傳該位置元素（預設最後一筆）、\`remove(x)\` 移除第一個符合的值。
3. **排序差異**：
   - \`list.sort()\` 會**直接修改原串列**，且回傳值為 \`None\`。
   - \`sorted(list)\` 會保留原串列不變，並回傳一個**排序後的新串列**。`,
      codeSnippet: `tasks = ["檢查網路", "讀取感測器", "紀錄日誌"]

# 新增與修改元素
tasks.append("上傳報表")
tasks.insert(1, "驗證權限")
print("新增後：", tasks)

# 移除元素
done_task = tasks.pop(0)
tasks.remove("紀錄日誌")
print("已完成：", done_task)
print("剩餘待辦：", tasks)

# 排序比較：sorted() vs sort()
scores = [85, 62, 95, 78]
sorted_desc = sorted(scores, reverse=True)
print("原分數未變：", scores)
print("由高到低新串列：", sorted_desc)
scores.sort()
print("原地升冪排序後：", scores)`,
      expectedOutput: `新增後： ['檢查網路', '驗證權限', '讀取感測器', '紀錄日誌', '上傳報表']
已完成： 檢查網路
剩餘待辦： ['驗證權限', '讀取感測器', '上傳報表']
原分數未變： [85, 62, 95, 78]
由高到低新串列： [95, 85, 78, 62]
原地升冪排序後： [62, 78, 85, 95]`,
      lineExplanations: [
        { line: 'tasks.insert(1, "驗證權限")', desc: '在索引 1 的位置插入元素，原本索引 1 之後的項目自動往後順移。' },
        { line: 'done_task = tasks.pop(0)', desc: '取出索引 0 的項目並從串列移除，常用於佇列（Queue）處理。' },
        { line: 'sorted(scores, reverse=True)', desc: '產生新的降冪排序串列，不更動原本的 scores。' },
        { line: 'scores.sort()', desc: '直接原地把 scores 內容改為由小到大排序。' }
      ],
      commonMistakes: [
        {
          error: "寫成 `new_list = scores.sort()` 導致 new_list 變成 None",
          why: "list.sort() 是原地修改方法，沒有回傳新串列，固定回傳 None。",
          fix: "需要回傳新串列時使用 `new_list = sorted(scores)`；原地排序則單獨寫 `scores.sort()`。"
        }
      ],
      basicPractice: {
        question: "建立串列 `nums = [3, 1, 4]`，使用 `append()` 加入 `2`，再原地升冪排序後印出 `nums`。",
        hint: "依序呼叫 `nums.append(2)` 與 `nums.sort()`。",
        solution: `nums = [3, 1, 4]
nums.append(2)
nums.sort()
print(nums)`
      },
      advancedChallenge: {
        question: "有串列 `data = [10, 20, 30, 40, 50]`，利用切片反轉串列並取出前 3 個元素（預期 `[50, 40, 30]`）印出。",
        hint: "反轉切片為 `data[::-1]`，再取 `[:3]`。",
        solution: `data = [10, 20, 30, 40, 50]
print(data[::-1][:3])`
      }
    },

    "py-3-3": {
      id: "py-3-3",
      stageId: 103,
      categoryId: "python-complete",
      title: "3-3 字典(dict)",
      enTitle: "Dictionaries (Key-Value Mapping)",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "理解字典（dict）以「鍵（Key）→ 值（Value）」配對儲存與 O(1) 快速查詢的特性",
        "掌握新增、更新、刪除鍵值對，以及使用 get() 安全存取避免 KeyError",
        "熟練 keys()、values()、items() 與 update() 等常用字典方法"
      ],
      syntax: `user = {"name": "Alice", "role": "QA"}
user["level"] = 3                    # 新增或更新
role = user.get("dept", "未指定")    # 安全取值（不存在時回傳預設值）
removed = user.pop("role")           # 移除並取出該鍵的值`,
      description: `字典（\`dict\`）使用大括號 \`{}\` 與冒號 \`key: value\` 儲存成對資料，從 Python 3.7 起保證維持鍵值的插入順序。

1. **鍵（Key）的限制**：鍵必須唯一且為不可變型別（如字串、整數、tuple），不可使用串列作為鍵。
2. **安全讀取 \`.get()\`**：直接使用 \`d["missing"]\` 查詢不存在的鍵會引發 \`KeyError\` 導致程式崩潰；改用 \`d.get("missing", 預設值)\` 則可安全回傳預設值。
3. **批次檢視與合併**：透過 \`keys()\`、\`values()\`、\`items()\` 可分別取得所有鍵、所有值與鍵值對；\`update()\` 可一次合併另一個字典。`,
      codeSnippet: `device = {
    "id": "HMI-108",
    "protocol": "Modbus TCP",
    "port": 502
}

# 新增與更新欄位
device["ip"] = "192.168.0.100"
device["port"] = 1502

# 安全取值：get() 避免 KeyError
timeout = device.get("timeout", 5)
print(f"設備：{device['id']} ({device['ip']}:{device['port']})")
print(f"逾時設定（預設）：{timeout} 秒")

# 批次更新與移除
device.update({"status": "online", "firmware": "v2.07"})
old_proto = device.pop("protocol")
print("已移除協定欄位：", old_proto)
print("目前所有鍵：", list(device.keys()))
print("目前字典內容：", device)`,
      expectedOutput: `設備：HMI-108 (192.168.0.100:1502)
逾時設定（預設）：5 秒
已移除協定欄位： Modbus TCP
目前所有鍵： ['id', 'port', 'ip', 'status', 'firmware']
目前字典內容： {'id': 'HMI-108', 'port': 1502, 'ip': '192.168.0.100', 'status': 'online', 'firmware': 'v2.07'}`,
      lineExplanations: [
        { line: 'device["port"] = 1502', desc: '當鍵 "port" 已存在時，會直接覆蓋更新其對應的值。' },
        { line: 'device.get("timeout", 5)', desc: '鍵 "timeout" 不存在於字典中，安全回傳預設值 5 而不報錯。' },
        { line: 'device.update({...})', desc: '一次將多組鍵值對合併寫入 device 字典中。' },
        { line: 'device.pop("protocol")', desc: '刪除 "protocol" 鍵並回傳它原本對應的值。' }
      ],
      commonMistakes: [
        {
          error: "KeyError: 'timeout'",
          why: "使用中括號 `device['timeout']` 存取字典中尚未建立的鍵。",
          fix: "改用 `device.get('timeout', 預設值)` 或先以 `'timeout' in device` 檢查。"
        }
      ],
      basicPractice: {
        question: "建立字典 `scores = {\"國文\": 88, \"英文\": 92}`，新增 `\"數學\": 95`，並使用 `get()` 查詢不存在的 `\"自然\"`（預設值為 0），印出查詢結果與完整字典。",
        hint: "使用 `scores[\"數學\"] = 95` 與 `scores.get(\"自然\", 0)`。",
        solution: `scores = {"國文": 88, "英文": 92}
scores["數學"] = 95
print("自然：", scores.get("自然", 0))
print(scores)`
      },
      advancedChallenge: {
        question: "有兩個設定字典 `default_cfg = {\"host\": \"localhost\", \"port\": 80, \"debug\": False}` 與 `user_cfg = {\"port\": 8080, \"debug\": True}`，用合併運算子 `|` 產生新字典 `final_cfg` 並印出。",
        hint: "Python 3.9+ 支援 `final_cfg = default_cfg | user_cfg`，右側同名鍵會覆蓋左側。",
        solution: `default_cfg = {"host": "localhost", "port": 80, "debug": False}
user_cfg = {"port": 8080, "debug": True}
final_cfg = default_cfg | user_cfg
print(final_cfg)`
      }
    },

    "py-3-4": {
      id: "py-3-4",
      stageId: 103,
      categoryId: "python-complete",
      title: "3-4 集合(set)",
      enTitle: "Sets (Unique Unordered Elements)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "理解集合（set）元素不可重複且無序的特性，學會用來快速去除重複資料",
        "熟練建立空集合的正確語法 set()（區別於空字典 {}）",
        "掌握數學集合運算：聯集（|）、交集（&）、差集（-）與對稱差集（^）"
      ],
      syntax: `empty_set = set()        # 空集合必須用 set()，不可用 {}
s = {1, 2, 3}
s.add(4)                 # 新增元素
s.discard(2)             # 安全移除（不存在也不報錯）
a | b  # 聯集   a & b  # 交集   a - b  # 差集`,
      description: `集合（\`set\`）是無序且**自動去除重複元素**的容器，底層採用雜湊表（Hash Table），因此查詢元素是否存在（\`x in s\`）的速度極快。

1. **空集合語法**：\`{}\` 在 Python 中代表空字典，建立空集合必須寫成 \`set()\`。
2. **去重利器**：將帶有重複項目的串列傳入 \`set(my_list)\`，即可瞬間取得唯一元素集合。
3. **集合運算**：支援直覺的數學符號——聯集 \`|\`（全部合併）、交集 \`&\`（共同擁有）、差集 \`-\`（前者有但後者沒有）、對稱差集 \`^\`（僅單方擁有）。
4. **排序輸出**：由於集合本身無固定順序，若需按固定順序顯示，常搭配 \`sorted(s)\` 轉為排序串列輸出。`,
      codeSnippet: `# 1. 利用 set 快速去除重複標籤
raw_tags = ["TCP", "Modbus", "TCP", "RS485", "Modbus"]
unique_tags = set(raw_tags)
print("去重後排序：", sorted(unique_tags))

# 2. 集合新增與安全移除
unique_tags.add("VNC")
unique_tags.discard("HTTP")  # 不存在也不會報錯
print("新增 VNC 後：", sorted(unique_tags))

# 3. 兩組設備支援協定的集合運算
device_a = {"Modbus", "TCP", "VNC"}
device_b = {"Modbus", "RS485", "MQTT"}

print("聯集（全部協定）：", sorted(device_a | device_b))
print("交集（共同支援）：", sorted(device_a & device_b))
print("差集（僅 A 支援）：", sorted(device_a - device_b))
print("對稱差集（非共用）：", sorted(device_a ^ device_b))`,
      expectedOutput: `去重後排序： ['Modbus', 'RS485', 'TCP']
新增 VNC 後： ['Modbus', 'RS485', 'TCP', 'VNC']
聯集（全部協定）： ['MQTT', 'Modbus', 'RS485', 'TCP', 'VNC']
交集（共同支援）： ['Modbus']
差集（僅 A 支援）： ['TCP', 'VNC']
對稱差集（非共用）： ['MQTT', 'RS485', 'TCP', 'VNC']`,
      lineExplanations: [
        { line: 'unique_tags = set(raw_tags)', desc: '將串列轉換為集合，自動過濾重複的 "TCP" 與 "Modbus"。' },
        { line: 'unique_tags.discard("HTTP")', desc: 'discard() 在元素不存在時會安靜忽略，不像 remove() 會引發 KeyError。' },
        { line: 'device_a & device_b', desc: '計算交集，找出兩台設備共同支援的通訊協定。' },
        { line: 'sorted(...)', desc: '集合本身無序，套用 sorted() 可確保每次輸出順序一致。' }
      ],
      commonMistakes: [
        {
          error: "誤寫 `s = {}` 後呼叫 `s.add(1)` 引發 AttributeError",
          why: "`{}` 建立的是空字典 dict，字典沒有 add() 方法。",
          fix: "建立空集合一律使用 `s = set()`。"
        }
      ],
      basicPractice: {
        question: "給定串列 `nums = [5, 2, 2, 8, 5, 1]`，先轉為集合去除重複，再用 `sorted()` 印出由小到大不重複的結果。",
        hint: "使用 `sorted(set(nums))`。",
        solution: `nums = [5, 2, 2, 8, 5, 1]
print(sorted(set(nums)))`
      },
      advancedChallenge: {
        question: "名單 `team_a = {\"Amy\", \"Bob\", \"Cara\"}` 與 `team_b = {\"Bob\", \"David\"}`，印出同時在兩組的人以及只在 `team_a` 的人（皆用 `sorted()` 輸出）。",
        hint: "分別使用交集 `&` 與差集 `-`。",
        solution: `team_a = {"Amy", "Bob", "Cara"}
team_b = {"Bob", "David"}
print("共同成員：", sorted(team_a & team_b))
print("僅在 A 組：", sorted(team_a - team_b))`
      }
    },

    "py-3-5": {
      id: "py-3-5",
      stageId: 103,
      categoryId: "python-complete",
      title: "3-5 範例練習",
      enTitle: "CH3 Containers Practice",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "學會根據資料特性正確選用 tuple、list、dict 與 set",
        "練習巢狀容器結構（如「字典內含串列」與「串列內含 tuple」）的操作",
        "完成一個簡易的課程選修名單與成績彙整實戰案例"
      ],
      syntax: `# 四大容器選用口訣：
# 固定不變 → tuple  | 有序可變 → list
# 鍵值查詢 → dict   | 去重與集合運算 → set`,
      description: `實務開發中很少只用單一容器，通常會將四大容器組合使用。本練習以「學員選課與測驗紀錄」為例：

1. 使用 **tuple** 記錄不可變的課程代碼與名稱配對。
2. 使用 **dict** 存放每位學員對應的成績串列（**list**）。
3. 使用 **set** 統計所有出現過的選修科目並找出兩班共同科目。`,
      codeSnippet: `# 1. 固定課程目錄（串列內含 tuple）
courses = [("PY101", "Python 基礎"), ("NET201", "工控網路")]
code0, title0 = courses[0]
print(f"熱門課程：{code0} - {title0}")

# 2. 學員成績表（字典的值為分數串列）
gradebook = {
    "王大明": [85, 90, 88],
    "李小華": [92, 95, 91]
}
# 為王大明補登一筆新成績並計算平均
gradebook["王大明"].append(97)
ming_scores = gradebook["王大明"]
ming_avg = sum(ming_scores) / len(ming_scores)
print(f"王大明成績：{ming_scores}｜平均：{ming_avg:.1f}")

# 3. 利用集合比對兩班選修科目
class_a_subjects = {"Python", "Linux", "Modbus", "Python"}
class_b_subjects = {"Python", "Wireshark", "Modbus"}
common = sorted(class_a_subjects & class_b_subjects)
print("兩班共同科目：", common)`,
      expectedOutput: `熱門課程：PY101 - Python 基礎
王大明成績：[85, 90, 88, 97]｜平均：90.0
兩班共同科目： ['Modbus', 'Python']`,
      lineExplanations: [
        { line: 'code0, title0 = courses[0]', desc: '先從串列取出第 0 筆 tuple，再直接解包取得課程代碼與名稱。' },
        { line: 'gradebook["王大明"].append(97)', desc: '透過字典鍵取出對應的串列後，直接呼叫 append() 新增分數。' },
        { line: 'sum(ming_scores) / len(ming_scores)', desc: '搭配內建函式 sum() 與 len() 快速計算串列平均值。' },
        { line: 'sorted(class_a_subjects & class_b_subjects)', desc: '計算兩集合交集並排序，得到穩定一致的清單。' }
      ],
      commonMistakes: [
        {
          error: "直接對字典使用 `sum(gradebook)` 導致 TypeError",
          why: "對字典直接操作會作用於「鍵（字串）」，而非裡面的分數串列。",
          fix: "先透過鍵取出對應的數值串列（如 `gradebook['王大明']`），再進行 `sum()` 計算。"
        }
      ],
      basicPractice: {
        question: "建立商品價格字典 `prices = {\"蘋果\": 30, \"香蕉\": 20, \"橘子\": 25}` 與購物車串列 `cart = [\"蘋果\", \"橘子\", \"蘋果\"]`，計算總金額並印出 `購物車總金額：85 元`。",
        hint: "透過 `prices[cart[0]] + prices[cart[1]] + prices[cart[2]]` 查表加總。",
        solution: `prices = {"蘋果": 30, "香蕉": 20, "橘子": 25}
cart = ["蘋果", "橘子", "蘋果"]
total = prices[cart[0]] + prices[cart[1]] + prices[cart[2]]
print(f"購物車總金額：{total} 元")`
      },
      advancedChallenge: {
        question: "承上題，利用 `set(cart)` 計算購物車內共有幾種「不重複商品」，並印出排序後的品項清單與種類數。",
        hint: "使用 `unique = sorted(set(cart))` 與 `len(unique)`。",
        solution: `cart = ["蘋果", "橘子", "蘋果"]
unique = sorted(set(cart))
print(f"共 {len(unique)} 種商品：{unique}")`
      }
    },

    // =========================================================================
    // CH4 選擇結構
    // =========================================================================
    "py-4-1": {
      id: "py-4-1",
      stageId: 104,
      categoryId: "python-complete",
      title: "4-1 單向選擇結構",
      enTitle: "Single-Branch Condition (if)",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "掌握單向選擇結構 if 的語法、冒號與 4 空白縮排規則",
        "理解條件式為 True 才執行區塊、為 False 則跳過的流程",
        "認識 Python 中的真值與假值（Truthy / Falsy）概念"
      ],
      syntax: `if 條件判斷式:
    條件成立時執行的程式碼
# 縮排結束後回到主流程`,
      description: `單向選擇結構（\`if\`）是最基本的流程控制語法：當條件成立（結果為 \`True\`）時才執行縮排區塊內的程式，不成立時則直接略過。

1. **冒號與縮排**：\`if\` 條件式結尾必須加上冒號 \`:\`，底下的程式區塊須統一縮排（PEP 8 標準為 **4 個半形空白**）。
2. **真值判斷（Truthy / Falsy）**：在 Python 中，數字 \`0\`、空字串 \`""\`、空串列 \`[]\`、空字典 \`{}\` 與 \`None\` 都會被視為 \`False\`；其餘非零、非空物件皆為 \`True\`。`,
      codeSnippet: `temperature = 78.5
alarm_limit = 75.0

print(f"目前機台溫度：{temperature}°C")

# 單向選擇：僅在超溫時觸發警示
if temperature > alarm_limit:
    print("[警告] 溫度超過上限，啟動散熱風扇！")

# 真值判斷（Truthy）：非空串列視為 True
error_logs = ["E102: 連線逾時"]
if error_logs:
    print(f"偵測到 {len(error_logs)} 筆異常紀錄：{error_logs[0]}")

print("系統巡檢結束。")`,
      expectedOutput: `目前機台溫度：78.5°C
[警告] 溫度超過上限，啟動散熱風扇！
偵測到 1 筆異常紀錄：E102: 連線逾時
系統巡檢結束。`,
      lineExplanations: [
        { line: 'if temperature > alarm_limit:', desc: '判斷 78.5 是否大於 75.0，結果為 True，因此進入縮排區塊。' },
        { line: '    print("[警告] ...")', desc: '縮排 4 格的敘述屬於 if 區塊，僅在條件成立時執行。' },
        { line: 'if error_logs:', desc: '利用 Python 真值特性，串列非空即為 True，比 len(error_logs) > 0 更精簡。' },
        { line: 'print("系統巡檢結束。")', desc: '取消縮排後即離開 if 區塊，無論條件是否成立都會執行。' }
      ],
      commonMistakes: [
        {
          error: "SyntaxError: expected ':'",
          why: "在 if 條件判斷式的行尾忘記加上冒號 `:`。",
          fix: "在條件式最後補上冒號，例如 `if score >= 60:`。"
        }
      ],
      basicPractice: {
        question: "設定變數 `battery = 15`，若電量小於 20，印出 `電量過低，請盡速充電！`。",
        hint: "使用 `if battery < 20:`。",
        solution: `battery = 15
if battery < 20:
    print("電量過低，請盡速充電！")`
      },
      advancedChallenge: {
        question: "設定 `amount = 1200`，若消費金額大於等於 1000，則扣除 100 元折價，最後印出實際應付金額。",
        hint: "在 `if amount >= 1000:` 區塊內執行 `amount -= 100`。",
        solution: `amount = 1200
if amount >= 1000:
    amount -= 100
print(f"應付金額：{amount} 元")`
      }
    },

    "py-4-2": {
      id: "py-4-2",
      stageId: 104,
      categoryId: "python-complete",
      title: "4-2 雙向選擇結構",
      enTitle: "Two-Way Condition (if-else)",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "掌握 if-else 雙向二選一的流程控制語法",
        "學會使用條件運算式（三元運算子）簡化簡單的賦值判斷",
        "能處理奇偶數判斷、及格檢定等典型二元分類問題"
      ],
      syntax: `if 條件判斷式:
    條件為 True 時執行
else:
    條件為 False 時執行

# 三元條件運算式
結果 = 成立值 if 條件 else 不成立值`,
      description: `雙向選擇結構（\`if-else\`）用於「非此即彼」的情境：條件成立時執行 \`if\` 區塊，不成立時則必定執行 \`else\` 區塊，兩者只會執行其一。

1. **對齊規則**：\`else:\` 必須與對應的 \`if\` 維持相同的縮排層級，且 \`else\` 後方不可再寫條件式，直接加冒號即可。
2. **條件運算式（三元運算子）**：當 \`if-else\` 只是用來決定變數要賦予哪一個值時，可精簡為一行 \`val = A if condition else B\`，讓程式碼更簡潔易讀。`,
      codeSnippet: `score = 58

# 標準 if-else 雙向判斷
if score >= 60:
    print(f"分數 {score}：及格通過")
else:
    print(f"分數 {score}：未達標，需補考（差 {60 - score} 分）")

# 奇偶數判斷
num = 42
if num % 2 == 0:
    print(f"{num} 是偶數")
else:
    print(f"{num} 是奇數")

# 條件運算式（三元運算子）
is_connected = True
led_color = "綠燈" if is_connected else "紅燈"
print(f"設備指示燈：{led_color}")`,
      expectedOutput: `分數 58：未達標，需補考（差 2 分）
42 是偶數
設備指示燈：綠燈`,
      lineExplanations: [
        { line: 'if score >= 60:', desc: '58 >= 60 為 False，因此跳過 if 區塊並轉而執行 else 區塊。' },
        { line: 'if num % 2 == 0:', desc: '除以 2 的餘數為 0 代表偶數，否則為奇數。' },
        { line: 'led_color = "綠燈" if is_connected else "紅燈"', desc: '單行三元運算式，根據布林狀態快速決定字串值。' }
      ],
      commonMistakes: [
        {
          error: "在 else 後面多寫條件式，例如 `else score < 60:`",
          why: "`else` 代表前述條件不成立時的「所有其餘情況」，語法上不允許附加條件式。",
          fix: "直接寫 `else:`；若需要額外條件，請改用下一節介紹的 `elif`。"
        }
      ],
      basicPractice: {
        question: "設定 `age = 16`，用 `if-else` 判斷是否年滿 18 歲，滿 18 歲印出 `成年`，否則印出 `未成年`。",
        hint: "判斷條件為 `age >= 18`。",
        solution: `age = 16
if age >= 18:
    print("成年")
else:
    print("未成年")`
      },
      advancedChallenge: {
        question: "給定 `total = 850`，使用一行三元運算式計算運費 `shipping`（滿 1000 免運為 0，否則運費 60），並印出總計金額。",
        hint: "`shipping = 0 if total >= 1000 else 60`。",
        solution: `total = 850
shipping = 0 if total >= 1000 else 60
print(f"運費：{shipping}，總計：{total + shipping}")`
      }
    },

    "py-4-3": {
      id: "py-4-3",
      stageId: 104,
      categoryId: "python-complete",
      title: "4-3 多向選擇結構",
      enTitle: "Multi-Way Condition (if-elif-else)",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "掌握 if-elif-else 多向分支語法與由上而下的短路評估順序",
        "理解條件順序對區間判斷（如成績等第、溫度分級）的關鍵影響",
        "區分多組獨立 if 與互斥 if-elif-else 的執行差異"
      ],
      syntax: `if 條件1:
    區塊1
elif 條件2:
    區塊2
elif 條件3:
    區塊3
else:
    其餘預設區塊`,
      description: `當流程有超過兩種以上的互斥分支時，使用 \`if-elif-else\`（\`elif\` 是 \`else if\` 的縮寫）。

1. **由上而下、只執行第一個成立的分支**：Python 會依序檢查每個條件，只要命中第一個為 \`True\` 的分支並執行完畢，就會**立刻跳出整個結構**，不再檢查後續的 \`elif\` 與 \`else\`。
2. **條件排序的重要性**：進行數值區間分級（如成績 A/B/C/D）時，必須由高到低（或由低到高）嚴格排序，避免寬鬆條件攔截掉更嚴格的條件。`,
      codeSnippet: `score = 83

if score >= 90:
    grade = "A（優等）"
elif score >= 80:
    grade = "B（甲等）"
elif score >= 70:
    grade = "C（乙等）"
elif score >= 60:
    grade = "D（及格）"
else:
    grade = "F（不及格）"

print(f"分數 {score} -> 等第：{grade}")

# HTTP 狀態碼分類示範
status_code = 404
if 200 <= status_code < 300:
    msg = "請求成功"
elif 400 <= status_code < 500:
    msg = "用戶端錯誤"
elif status_code >= 500:
    msg = "伺服器錯誤"
else:
    msg = "其他狀態"

print(f"HTTP {status_code}：{msg}")`,
      expectedOutput: `分數 83 -> 等第：B（甲等）
HTTP 404：用戶端錯誤`,
      lineExplanations: [
        { line: 'elif score >= 80:', desc: '83 未滿 90 故來到此分支；條件成立後指派 B（甲等）並直接結束整個 if-elif-else。' },
        { line: 'else:', desc: '當所有 if 與 elif 都不成立時作為保底處理，確保 grade 變數一定有值。' },
        { line: 'elif 400 <= status_code < 500:', desc: '利用鏈式比較精準涵蓋 400 至 499 的用戶端錯誤碼範圍。' }
      ],
      commonMistakes: [
        {
          error: "把條件順序寫反，例如先判斷 `if score >= 60:` 再判斷 `elif score >= 90:`",
          why: "分數 95 會在第一個條件 `>= 60` 就成立並跳出，永遠進不到 `>= 90` 的分支。",
          fix: "區間判斷務必從最嚴格的門檻（高分往低分，或低分往高分）依序排列。"
        }
      ],
      basicPractice: {
        question: "設定 `temp = 18`，撰寫多向判斷：>= 30 印出 `炎熱`、>= 20 印出 `舒適`、>= 10 印出 `微涼`，其餘印出 `寒冷`。",
        hint: "依序使用 `if temp >= 30:`、`elif temp >= 20:`、`elif temp >= 10:`、`else:`。",
        solution: `temp = 18
if temp >= 30:
    print("炎熱")
elif temp >= 20:
    print("舒適")
elif temp >= 10:
    print("微涼")
else:
    print("寒冷")`
      },
      advancedChallenge: {
        question: "根據 `bmi = 24.5` 輸出體位分類（< 18.5 過輕、< 24 正常、< 27 過重、>= 27 肥胖）。",
        hint: "由小到大依序用 `< 18.5`、`< 24`、`< 27` 與 `else` 判斷。",
        solution: `bmi = 24.5
if bmi < 18.5:
    level = "過輕"
elif bmi < 24:
    level = "正常"
elif bmi < 27:
    level = "過重"
else:
    level = "肥胖"
print(f"BMI {bmi}：{level}")`
      }
    },

    "py-4-4": {
      id: "py-4-4",
      stageId: 104,
      categoryId: "python-complete",
      title: "4-4 巢狀選擇結構",
      enTitle: "Nested Conditional Statements",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "理解巢狀選擇（if 內部再包含 if-else）的階層縮排與執行邏輯",
        "學會處理具有先決條件的多層驗證流程（如帳號 → 密碼 → 權限）",
        "了解過度巢狀的可讀性問題與使用邏輯運算子扁平化的技巧"
      ],
      syntax: `if 外層條件:
    if 內層條件:
        兩者皆成立時執行
    else:
        僅外層成立時執行
else:
    外層不成立時執行`,
      description: `當第二個判斷必須在第一個條件成立的前提下才有意義時，可以在 \`if\` 或 \`else\` 區塊內部再放入另一組選擇結構，稱為**巢狀選擇結構（Nested Conditionals）**。

1. **雙層縮排**：內層的 \`if\` 縮排 4 格，內層的執行敘述再縮排 4 格（共 8 格）。
2. **實務應用**：例如登入驗證（先確認帳號啟用，再核對密碼與角色權限）、閏年判定、系統連線檢查。
3. **可讀性提醒**：巢狀層數建議不超過 2～3 層；若層數過深，可改用 \`and\` 合併條件或提前結束（Guard Clause）讓程式碼更乾淨。`,
      codeSnippet: `# 範例一：系統帳號與權限雙層驗證
is_active = True
role = "admin"
two_factor_ok = False

if is_active:
    if role == "admin":
        if two_factor_ok:
            print("允許進入系統管理後台。")
        else:
            print("管理員請先完成兩步驟驗證。")
    else:
        print("允許進入一般使用者介面。")
else:
    print("帳號已停用，拒絕存取。")

# 範例二：巢狀判斷閏年（4 的倍數但非 100 的倍數，或 400 的倍數）
year = 2024
if year % 4 == 0:
    if year % 100 == 0:
        is_leap = (year % 400 == 0)
    else:
        is_leap = True
else:
    is_leap = False

print(f"{year} 年是否為閏年：{is_leap}")`,
      expectedOutput: `管理員請先完成兩步驟驗證。
2024 年是否為閏年：True`,
      lineExplanations: [
        { line: 'if is_active:', desc: '第一道防線：先確認帳號是否啟用，未啟用則直接跳至最外層 else。' },
        { line: '    if role == "admin":', desc: '帳號啟用後，再區分管理員與一般使用者流程。' },
        { line: '        if two_factor_ok:', desc: '針對管理員額外檢查兩步驟驗證狀態。' },
        { line: 'is_leap = (year % 400 == 0)', desc: '世紀年（100 的倍數）必須同時能被 400 整除才算閏年。' }
      ],
      commonMistakes: [
        {
          error: "內外層 else 縮排對錯層，導致邏輯與預期完全相反",
          why: "Python 完全依賴縮排決定 else 歸屬哪一個 if。",
          fix: "撰寫巢狀判斷時善用編輯器的縮排輔助線，確認每個 `else:` 與對應的 `if` 垂直對齊。"
        }
      ],
      basicPractice: {
        question: "設定 `has_license = True` 與 `age = 17`，先判斷是否持有駕照，若有再判斷是否年滿 18 歲，依結果印出「可上路」、「未滿 18 歲不可駕駛」或「無駕照不可駕駛」。",
        hint: "外層 `if has_license:`，內層 `if age >= 18:`。",
        solution: `has_license = True
age = 17
if has_license:
    if age >= 18:
        print("可上路")
    else:
        print("未滿 18 歲不可駕駛")
else:
    print("無駕照不可駕駛")`
      },
      advancedChallenge: {
        question: "將上方的閏年巢狀判斷改寫成單一布林運算式 `is_leap = ...`（不使用巢狀 if），驗證 `year = 1900` 與 `year = 2000` 的結果。",
        hint: "`(y % 4 == 0 and y % 100 != 0) or (y % 400 == 0)`。",
        solution: `for y in (1900, 2000):
    is_leap = (y % 4 == 0 and y % 100 != 0) or (y % 400 == 0)
    print(f"{y} 年閏年：{is_leap}")`
      }
    },

    "py-4-5": {
      id: "py-4-5",
      stageId: 104,
      categoryId: "python-complete",
      title: "4-5 條件判斷與運算子「in」",
      enTitle: "Membership Operator (in / not in)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "掌握成員運算子 in 與 not in 在字串、串列、tuple、集合與字典中的用法",
        "理解 in 作用於字典時預設比對的是「鍵（Key）」而非值（Value）",
        "學會用 in 簡化冗長的 or 多重比對條件"
      ],
      syntax: `元素 in 容器          # 是否包含於容器中
元素 not in 容器      # 是否不包含於容器中
鍵 in 字典            # 檢查字典是否包含該鍵
值 in 字典.values()   # 檢查字典是否包含該值`,
      description: `成員運算子 \`in\` 與 \`not in\` 能以最貼近英文自然語言的方式檢查某個項目是否存在於容器或字串中，並回傳布林值 \`True\` 或 \`False\`。

1. **字串子字串檢查**：\`"ERR" in log_line\` 可快速偵測日誌是否包含錯誤關鍵字。
2. **簡化多重 or 條件**：與其寫成 \`if ext == ".py" or ext == ".js" or ext == ".json":\`，改寫為 \`if ext in {".py", ".js", ".json"}:\` 不僅更簡潔，使用集合查詢速度也更快。
3. **字典的特別注意事項**：\`x in my_dict\` 只會檢查 \`x\` 是否為**鍵（Key）**；若要檢查值是否存在，必須明確寫成 \`x in my_dict.values()\`。`,
      codeSnippet: `# 1. 字串關鍵字檢查
log_msg = "[ERROR] Modbus timeout on COM3"
if "ERROR" in log_msg:
    print("偵測到錯誤訊息，觸發告警！")

# 2. 用 in 簡化多重條件判斷
file_ext = ".fmw"
allowed_exts = {".kpr", ".kpc", ".fmw"}
if file_ext in allowed_exts:
    print(f"副檔名 {file_ext} 屬於支援的 HMI 檔案格式。")

# 3. 字典的鍵與值成員檢查
ports = {"HTTP": 80, "Modbus": 502, "VNC": 5900}
if "Modbus" in ports:
    print("字典包含 Modbus 鍵，埠號為：", ports["Modbus"])

if 5900 in ports.values():
    print("埠號 5900 已在服務清單中。")

if "FTP" not in ports:
    print("目前尚未設定 FTP 埠號。")`,
      expectedOutput: `偵測到錯誤訊息，觸發告警！
副檔名 .fmw 屬於支援的 HMI 檔案格式。
字典包含 Modbus 鍵，埠號為： 502
埠號 5900 已在服務清單中。
目前尚未設定 FTP 埠號。`,
      lineExplanations: [
        { line: 'if "ERROR" in log_msg:', desc: '檢查子字串 "ERROR" 是否出現在 log_msg 中（區分大小寫）。' },
        { line: 'if file_ext in allowed_exts:', desc: '搭配集合進行白名單檢查，可取代多組重複的 == 與 or。' },
        { line: 'if "Modbus" in ports:', desc: '對字典使用 in 時預設檢查鍵（Key），因此會比對 "Modbus"。' },
        { line: 'if 5900 in ports.values():', desc: '透過 .values() 檢視所有值，確認埠號 5900 是否存在。' }
      ],
      commonMistakes: [
        {
          error: "寫成 `if 502 in ports:` 卻得到 False",
          why: "502 是字典的值（Value），而 `in ports` 只會檢查鍵（Key）。",
          fix: "檢查值時請寫 `if 502 in ports.values():`。"
        }
      ],
      basicPractice: {
        question: "給定 `weekday = \"週六\"`，利用 `in` 判斷是否屬於 `{\"週六\", \"週日\"}`，並印出 `週末愉快！` 或 `工作日加油！`。",
        hint: "使用 `if weekday in {\"週六\", \"週日\"}:`。",
        solution: `weekday = "週六"
if weekday in {"週六", "週日"}:
    print("週末愉快！")
else:
    print("工作日加油！")`
      },
      advancedChallenge: {
        question: "檢查使用者名稱 `username = \"admin_01\"` 是否包含禁止字元（空白 `\" \"` 或 `\"@\"`），且開頭不是數字，印出是否合法。",
        hint: "用 `not in` 檢查字元，並搭配 `not username[0].isdigit()`。",
        solution: `username = "admin_01"
valid = (" " not in username) and ("@" not in username) and (not username[0].isdigit())
print(f"帳號 {username} 合法：{valid}")`
      }
    },

    // =========================================================================
    // CH5 迴圈與生成式
    // =========================================================================
    "py-5-1": {
      id: "py-5-1",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-1 迴圈結構 — 使用for",
      enTitle: "For Loops & range()",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "掌握 for 迴圈的語法與可疊代物件（Iterable）的走訪觀念",
        "熟練 range(stop)、range(start, stop, step) 產生數列的三種用法",
        "學會使用累加變數（Accumulator）計算總和或統計次數"
      ],
      syntax: `for 變數 in 可疊代物件:
    重複執行的程式碼

# range 常用形式
range(5)           # 0, 1, 2, 3, 4
range(1, 6)        # 1, 2, 3, 4, 5
range(0, 10, 2)    # 0, 2, 4, 6, 8`,
      description: `\`for\` 迴圈適合在**已知重複次數**或需要**逐一走訪序列中每個元素**時使用，是 Python 中最常出現的迴圈結構。

1. **range() 數列產生器**：\`range(start, stop, step)\` 採「含起點、不含終點」規則，可指定正數或負數步長（例如倒數 \`range(3, 0, -1)\`）。
2. **走訪字串與容器**：除了搭配 \`range()\`，\`for\` 也能直接逐一取出字串中的每個字元或串列中的每個項目。
3. **累加模式**：先在迴圈外將總和變數初始化為 \`0\`，再於迴圈內逐筆加上當前數值。`,
      codeSnippet: `# 1. 計算 1 到 10 的偶數總和
even_sum = 0
even_nums = []
for n in range(2, 11, 2):
    even_nums.append(n)
    even_sum += n

print("1~10 的偶數：", even_nums)
print("偶數總和：", even_sum)

# 2. 負步長倒數計時
print("倒數啟動：", end="")
for sec in range(3, 0, -1):
    print(sec, end="... ")
print("出發！")

# 3. 逐字走訪字串
word = "PY"
for ch in word:
    print(f"字元：{ch}")`,
      expectedOutput: `1~10 的偶數： [2, 4, 6, 8, 10]
偶數總和： 30
倒數啟動：3... 2... 1... 出發！
字元：P
字元：Y`,
      lineExplanations: [
        { line: 'for n in range(2, 11, 2):', desc: '從 2 開始每次加 2，產生 2、4、6、8、10（不包含 11）。' },
        { line: 'even_sum += n', desc: '將每回合取出的偶數累加至 even_sum。' },
        { line: 'for sec in range(3, 0, -1):', desc: '步長設為 -1 實現由 3 倒數至 1（不含 0）。' },
        { line: 'for ch in word:', desc: '字串本身即可疊代，會依序取出每個字元 P 與 Y。' }
      ],
      commonMistakes: [
        {
          error: "以為 `range(1, 5)` 會包含數字 5",
          why: "Python 的 `range(start, stop)` 與切片一樣，永遠不包含結束值 `stop`。",
          fix: "若要包含 5，終點需寫成 `range(1, 6)`。"
        }
      ],
      basicPractice: {
        question: "使用 `for` 迴圈與 `range()` 計算 1 到 100 的整數總和，並印出 `1~100 總和：5050`。",
        hint: "初始化 `total = 0`，走訪 `range(1, 101)` 並累加。",
        solution: `total = 0
for i in range(1, 101):
    total += i
print(f"1~100 總和：{total}")`
      },
      advancedChallenge: {
        question: "用 `for` 迴圈印出 5 的乘法表前 5 項（`5 x 1 = 5` 到 `5 x 5 = 25`）。",
        hint: "走訪 `range(1, 6)` 並搭配 f-string 格式化。",
        solution: `for i in range(1, 6):
    print(f"5 x {i} = {5 * i}")`
      }
    },

    "py-5-2": {
      id: "py-5-2",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-2 迴圈結構 — 使用while",
      enTitle: "While Loops (Condition-Controlled)",
      difficulty: "入門",
      estTime: "12 分鐘",
      objectives: [
        "理解 while 迴圈「條件為 True 即持續執行」的運作機制",
        "掌握初始化控制變數、條件判斷與更新變數三要素，避免無窮迴圈",
        "區分何時該優先使用 for 迴圈、何時適合使用 while 迴圈"
      ],
      syntax: `控制變數 = 初始值
while 條件判斷式:
    重複執行的程式碼
    控制變數 = 更新值   # 務必確保條件最終會變為 False`,
      description: `\`while\` 迴圈適合用在**事先不確定要執行幾次，而是依據某個條件是否仍成立**來決定何時停止的情境（例如重試連線、模擬水位上升、收斂計算）。

1. **三要素缺一不可**：(1) 迴圈前設定初始狀態、(2) \`while\` 後方明確的結束條件、(3) 迴圈內必須更新狀態，讓條件終究會變成 \`False\`。
2. **小心無窮迴圈**：若忘記更新計數器或條件永遠為真，程式會無限執行直到被強制中斷。
3. **for 與 while 選擇原則**：有明確次數或容器元素可走訪時優先用 \`for\`；依據動態狀態決定何時停下時則用 \`while\`。`,
      codeSnippet: `# 1. 模擬連線重試機制（最多重試 3 次）
attempt = 1
max_attempts = 3
connected = False

while attempt <= max_attempts and not connected:
    print(f"第 {attempt} 次嘗試連線至 HMI...")
    if attempt == 3:
        connected = True
        print("連線成功！")
    attempt += 1

# 2. 計算從 1 開始連續相加，加到第幾個數字時總和會超過 20
n = 0
total = 0
while total <= 20:
    n += 1
    total += n

print(f"累加至 {n} 時，總和為 {total}（首次超過 20）")`,
      expectedOutput: `第 1 次嘗試連線至 HMI...
第 2 次嘗試連線至 HMI...
第 3 次嘗試連線至 HMI...
連線成功！
累加至 6 時，總和為 21（首次超過 20）`,
      lineExplanations: [
        { line: 'while attempt <= max_attempts and not connected:', desc: '同時檢查未超過最大重試次數且尚未連線成功，才繼續執行下一輪。' },
        { line: 'attempt += 1', desc: '每回合遞增重試計數器，確保迴圈一定會終止。' },
        { line: 'while total <= 20:', desc: '不知道需要加幾個數字，持續累加直到總和突破 20 為止。' }
      ],
      commonMistakes: [
        {
          error: "忘記在 while 迴圈中遞增計數器，導致無窮迴圈（Infinite Loop）",
          why: "條件式中的變數值從未改變，條件永遠保持 True。",
          fix: "寫完 `while` 的第一件事，就先補上控制變數的更新敘述（如 `count += 1`）或明確的 `break` 退出條件。"
        }
      ],
      basicPractice: {
        question: "使用 `while` 迴圈印出 `5`, `4`, `3`, `2`, `1`（每行一個數字），最後印出 `完成`。",
        hint: "設 `n = 5`，在 `while n > 0:` 內印出 `n` 並執行 `n -= 1`。",
        solution: `n = 5
while n > 0:
    print(n)
    n -= 1
print("完成")`
      },
      advancedChallenge: {
        question: "初始存款 `balance = 1000`，每年以複利 10% 成長（`balance *= 1.1`），用 `while` 計算最少經過幾年存款會大於等於 1500，印出年數與存款（取小數點後 2 位）。",
        hint: "用 `years = 0` 計數，條件為 `while balance < 1500:`。",
        solution: `balance = 1000.0
years = 0
while balance < 1500:
    balance *= 1.1
    years += 1
print(f"經過 {years} 年，存款為 {balance:.2f} 元")`
      }
    },

    "py-5-3": {
      id: "py-5-3",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-3 巢狀迴圈",
      enTitle: "Nested Loops",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "理解外層迴圈每執行 1 次，內層迴圈會完整跑完一整輪的運作順序",
        "學會利用巢狀迴圈處理二維資料（矩陣、表格）與圖形排列",
        "實作經典的九九乘法表排版與直角三角形輸出"
      ],
      syntax: `for row in range(列數):
    for col in range(欄數):
        # 處理 (row, col) 位置
    print()  # 每列結束後換行`,
      description: `在一個迴圈內部再放入另一個迴圈，稱為**巢狀迴圈（Nested Loops）**。

1. **執行次數**：若外層執行 \`M\` 次、內層執行 \`N\` 次，內層主體總共會執行 \`M × N\` 次。
2. **典型應用**：處理二維表格（列與欄）、配對所有組合（笛卡兒積）、繪製文字圖案或掃描二維感測器陣列。
3. **排版技巧**：內層迴圈常使用 \`print(..., end=" ")\` 維持在同一列輸出，等內層整列跑完後，在外層補上一個無參數的 \`print()\` 進行換行。`,
      codeSnippet: `# 1. 精簡版 3x3 乘法表（示範對齊排版）
print("=== 3x3 乘法表 ===")
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i}x{j}={i * j:2d}", end="  ")
    print()

# 2. 二維矩陣加總
matrix = [
    [1, 2, 3],
    [4, 5, 6]
]
total = 0
for row in matrix:
    for val in row:
        total += val

print("矩陣元素總和：", total)`,
      expectedOutput: `=== 3x3 乘法表 ===
1x1= 1  1x2= 2  1x3= 3  
2x1= 2  2x2= 4  2x3= 6  
3x1= 3  3x2= 6  3x3= 9  
矩陣元素總和： 21`,
      lineExplanations: [
        { line: 'for i in range(1, 4):', desc: '外層迴圈控制列（被乘數 1 到 3）。' },
        { line: '    for j in range(1, 4):', desc: '內層迴圈控制欄（乘數 1 到 3），每次外層前進 1 步，內層會跑完 1~3。' },
        { line: 'f"{i}x{j}={i * j:2d}"', desc: ':2d 讓乘積以寬度 2 格靠右對齊，表格排列更整齊。' },
        { line: '    print()', desc: '位於外層迴圈尾端，每印完一整列就換行。' }
      ],
      commonMistakes: [
        {
          error: "內外層迴圈誤用相同的迴圈變數名稱（例如都寫成 `i`）",
          why: "內層的 `i` 會覆蓋外層的 `i`，導致外層迴圈後續取用的 `i` 值錯誤。",
          fix: "內外層務必使用不同名稱，例如 `row` / `col` 或 `i` / `j`。"
        }
      ],
      basicPractice: {
        question: "使用巢狀迴圈印出 4 層的星號直角三角形（第 1 列 1 顆 `*`，第 2 列 2 顆 `**`，依此類推）。",
        hint: "外層 `for i in range(1, 5):`，內層 `for j in range(i):` 印出 `*`（`end=\"\"`）。",
        solution: `for i in range(1, 5):
    for j in range(i):
        print("*", end="")
    print()`
      },
      advancedChallenge: {
        question: "給定顏色 `colors = [\"紅\", \"藍\"]` 與尺寸 `sizes = [\"S\", \"M\", \"L\"]`，用巢狀迴圈列出所有商品規格組合（例如 `紅-S`）。",
        hint: "外層走訪 `colors`，內層走訪 `sizes`。",
        solution: `colors = ["紅", "藍"]
sizes = ["S", "M", "L"]
for c in colors:
    for s in sizes:
        print(f"{c}-{s}")`
      }
    },

    "py-5-4": {
      id: "py-5-4",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-4 迴圈結構特殊指令的使用—break、continue 與else",
      enTitle: "Loop Control: break, continue & else",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "掌握 break 立即跳出目前迴圈的用法",
        "掌握 continue 略過本回合剩餘程式、直接進入下一回合的用法",
        "理解 Python 獨有的迴圈 else 子句：僅在「未觸發 break、正常結束」時執行"
      ],
      syntax: `for item in items:
    if 需略過條件:
        continue       # 跳過本輪剩餘程式
    if 找到目標條件:
        break          # 立刻終止整個迴圈
else:
    # 只有迴圈完全沒被 break 中斷時才會執行`,
      description: `在迴圈執行過程中，我們常需要根據特定條件提前結束或跳過部分資料，Python 提供了三個關鍵指令：

1. **\`break\`**：立刻終止所在的「這一層」迴圈，不再執行後續回合（若在巢狀迴圈內，只會跳出最內層）。
2. **\`continue\`**：放棄本回合剩餘的程式碼，直接跳回迴圈開頭進入下一個項目。
3. **\`for ... else\` / \`while ... else\`**：這是 Python 非常有特色且實用的語法——\`else\` 區塊**只有在迴圈完整跑完、完全沒有遇到 \`break\` 時才會執行**，非常適合「搜尋目標，全部找完都沒找到時才做補救」或「質數判斷」。`,
      codeSnippet: `# 1. continue 略過無效資料、break 遇到停機代碼立即中止
signals = [12, -1, 18, 0, 999, 25]
valid_values = []

for val in signals:
    if val <= 0:
        continue  # 略過負數與 0
    if val == 999:
        print("偵測到終止碼 999，停止讀取！")
        break
    valid_values.append(val)

print("有效訊號清單：", valid_values)

# 2. for-else 經典應用：判斷質數
target = 29
for d in range(2, int(target ** 0.5) + 1):
    if target % d == 0:
        print(f"{target} 不是質數（可被 {d} 整除）")
        break
else:
    print(f"{target} 是質數！")`,
      expectedOutput: `偵測到終止碼 999，停止讀取！
有效訊號清單： [12, 18]
29 是質數！`,
      lineExplanations: [
        { line: 'if val <= 0: continue', desc: '遇到 -1 與 0 時直接略過，不會執行下方的 append()。' },
        { line: 'if val == 999: ... break', desc: '遇到終止碼 999 立即跳出迴圈，後方的 25 不會被處理。' },
        { line: 'for d in range(2, int(target ** 0.5) + 1):', desc: '只需檢查到平方根即可判定是否有因數，大幅提升效率。' },
        { line: 'else: print(f"{target} 是質數！")', desc: '整輪除數檢查都未觸發 break，代表無因數，進入 else 確認為質數。' }
      ],
      commonMistakes: [
        {
          error: "誤以為迴圈的 `else` 會在每次迴圈結束時都執行",
          why: "將迴圈的 `else` 與一般結尾敘述混淆。",
          fix: "記住口訣：迴圈的 `else` 代表「**沒有被 break（no break）**」時才執行。"
        }
      ],
      basicPractice: {
        question: "走訪 `range(1, 10)`，遇到 3 的倍數用 `continue` 略過，其餘數字印在同一行（空白分隔）。",
        hint: "條件為 `if i % 3 == 0: continue`。",
        solution: `for i in range(1, 10):
    if i % 3 == 0:
        continue
    print(i, end=" ")
print()`
      },
      advancedChallenge: {
        question: "在串列 `ports = [22, 80, 443, 502]` 中搜尋目標 `target = 8080`，使用 `for-else`：若找到印出 `找到埠號` 並 `break`，全部找完沒找到則在 `else` 印出 `查無埠號 8080`。",
        hint: "將 `else:` 與 `for` 對齊。",
        solution: `ports = [22, 80, 443, 502]
target = 8080
for p in ports:
    if p == target:
        print(f"找到埠號 {target}")
        break
else:
    print(f"查無埠號 {target}")`
      }
    },

    "py-5-5": {
      id: "py-5-5",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-5 for 迴圈與資料儲存容器",
      enTitle: "Iterating Containers with enumerate, zip & items",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "學會使用 enumerate() 在走訪串列時同時取得索引編號與元素值",
        "學會使用 zip() 同步並行走訪多個串列",
        "掌握使用 dict.items() 同時解包字典的鍵與值"
      ],
      syntax: `for idx, val in enumerate(items, start=1): ...
for a, b in zip(list_a, list_b): ...
for key, val in my_dict.items(): ...`,
      description: `在 Python 中走訪資料容器時，不需要像傳統語言那樣手動寫 \`range(len(items))\` 搭配索引取值，善用內建疊代工具能讓程式碼更簡潔且不易出錯（Pythonic）。

1. **\`enumerate(iterable, start=0)\`**：同時產生「編號」與「元素」，設定 \`start=1\` 可直接輸出人類習慣的 1 號、2 號清單。
2. **\`zip(seq1, seq2)\`**：像拉鍊一樣把多個序列同一位置的元素配對成 tuple 同步走訪（長度不同時以最短的為準）。
3. **\`dict.items()\`**：走訪字典時最推薦的方法，可直接在 \`for k, v in d.items():\` 解包鍵與值。`,
      codeSnippet: `# 1. enumerate() 取得編號與項目
steps = ["備份設定", "更新韌體", "重新啟動"]
for no, step in enumerate(steps, start=1):
    print(f"步驟 {no}：{step}")

# 2. zip() 同步走訪設備名稱與 IP
names = ["PLC-1", "HMI-1", "Gateway"]
ips = ["192.168.0.10", "192.168.0.20", "192.168.0.1"]
for name, ip in zip(names, ips):
    print(f"{name} -> {ip}")

# 3. dict.items() 走訪鍵值對並統計總庫存
inventory = {"感測器": 15, "繼電器": 24, "電源模組": 8}
total_qty = 0
for part, qty in inventory.items():
    total_qty += qty
    print(f"料件：{part}（庫存 {qty} 件）")
print(f"總庫存數：{total_qty} 件")`,
      expectedOutput: `步驟 1：備份設定
步驟 2：更新韌體
步驟 3：重新啟動
PLC-1 -> 192.168.0.10
HMI-1 -> 192.168.0.20
Gateway -> 192.168.0.1
料件：感測器（庫存 15 件）
料件：繼電器（庫存 24 件）
料件：電源模組（庫存 8 件）
總庫存數：47 件`,
      lineExplanations: [
        { line: 'for no, step in enumerate(steps, start=1):', desc: '從 1 開始編號，同時解包編號 no 與內容 step。' },
        { line: 'for name, ip in zip(names, ips):', desc: '把兩條長度相同的串列一一配對，避免手寫索引 names[i]、ips[i]。' },
        { line: 'for part, qty in inventory.items():', desc: '直接取出字典每組鍵與值，比反覆用 inventory[k] 查詢更直覺高效。' }
      ],
      commonMistakes: [
        {
          error: "直接寫 `for k, v in inventory:` 引發 ValueError: too many values to unpack",
          why: "直接走訪字典只會產出「鍵（字串）」，無法直接解包成 k 與 v 兩個變數。",
          fix: "務必加上 `.items()`：`for k, v in inventory.items():`。"
        }
      ],
      basicPractice: {
        question: "使用 `enumerate()` 走訪 `fruits = [\"蘋果\", \"香蕉\", \"芒果\"]`，印出 `1. 蘋果`、`2. 香蕉`、`3. 芒果`。",
        hint: "設定 `start=1`。",
        solution: `fruits = ["蘋果", "香蕉", "芒果"]
for idx, fruit in enumerate(fruits, start=1):
    print(f"{idx}. {fruit}")`
      },
      advancedChallenge: {
        question: "有兩個串列 `keys = [\"id\", \"port\", \"baud\"]` 與 `vals = [1, 502, 9600]`，利用 `zip()` 與 `dict()` 一行組合成字典並印出。",
        hint: "`dict(zip(keys, vals))`。",
        solution: `keys = ["id", "port", "baud"]
vals = [1, 502, 9600]
config = dict(zip(keys, vals))
print(config)`
      }
    },

    "py-5-6": {
      id: "py-5-6",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-6 生成式(comprehension)與產生器(generator)",
      enTitle: "Comprehensions & Generator Expressions",
      difficulty: "中級",
      estTime: "15 分鐘",
      objectives: [
        "熟練串列生成式（List Comprehension）與條件過濾語法",
        "掌握字典生成式（Dict Comprehension）與集合生成式（Set Comprehension）",
        "理解產生器運算式（Generator Expression）的惰性求值與節省記憶體優勢"
      ],
      syntax: `# 串列生成式
[運算式 for x in 序列 if 條件]

# 字典生成式
{鍵運算式: 值運算式 for x in 序列}

# 產生器運算式（改用小括號，按需產生元素）
gen = (x * x for x in range(1000))`,
      description: `**生成式（Comprehension）**是 Python 最具代表性的語法之一，能將「建立空容器 → 跑迴圈 → 條件過濾 → 附加元素」濃縮成一行高可讀性且執行更快的寫法。

1. **三種容器生成式**：
   - 串列生成式 \`[...]\`：一次建立完整的結果串列。
   - 字典生成式 \`{k: v ...}\`：快速轉換或過濾鍵值對。
   - 集合生成式 \`{...}\`：建立自動去重的結果集合。
2. **產生器運算式（Generator Expression）**：將中括號 \`[]\` 換成小括號 \`()\` 即可建立**產生器**。它採「惰性求值（Lazy Evaluation）」，不會一次把百萬筆資料塞進記憶體，而是透過 \`next()\` 或 \`sum()\` 逐筆即時計算，且走訪完一次即耗盡。`,
      codeSnippet: `# 1. 串列生成式：取出 1~10 的偶數並平方
even_squares = [n ** 2 for n in range(1, 11) if n % 2 == 0]
print("偶數平方串列：", even_squares)

# 2. 字典生成式：篩選及格分數並建立新字典
raw_scores = {"Amy": 88, "Bob": 54, "Cara": 92, "Dan": 60}
passed = {name: s for name, s in raw_scores.items() if s >= 60}
print("及格名單字典：", passed)

# 3. 集合生成式：提取不重複的首字母（排序輸出）
words = ["apple", "ant", "banana", "boat", "cherry"]
initials = {w[0].upper() for w in words}
print("不重複首字母：", sorted(initials))

# 4. 產生器運算式：惰性求值（不建立中間大串列）
gen = (x * 10 for x in range(1, 5))
print("產生器型別：", type(gen).__name__)
print("第一筆 next()：", next(gen))
print("剩餘元素總和：", sum(gen))`,
      expectedOutput: `偶數平方串列： [4, 16, 36, 64, 100]
及格名單字典： {'Amy': 88, 'Cara': 92, 'Dan': 60}
不重複首字母： ['A', 'B', 'C']
產生器型別： generator
第一筆 next()： 10
剩餘元素總和： 90`,
      lineExplanations: [
        { line: '[n ** 2 for n in range(1, 11) if n % 2 == 0]', desc: '先以 if 篩選出偶數，再計算平方組成新串列。' },
        { line: '{name: s for name, s in raw_scores.items() if s >= 60}', desc: '走訪原字典並只保留分數大於等於 60 的鍵值對。' },
        { line: 'gen = (x * 10 for x in range(1, 5))', desc: '小括號建立產生器，此時尚未算出 10, 20, 30, 40，幾乎不佔記憶體。' },
        { line: 'sum(gen)', desc: '因前面 next(gen) 已取走 10，sum() 會接著消耗剩下的 20 + 30 + 40 = 90。' }
      ],
      commonMistakes: [
        {
          error: "以為 `(x for x in range(5))` 是「元組生成式（tuple comprehension）」",
          why: "小括號生成語法在 Python 中建立的是產生器（generator），不是 tuple。",
          fix: "若真的需要 tuple，請顯式呼叫 `tuple(x for x in range(5))`。"
        }
      ],
      basicPractice: {
        question: "使用串列生成式，將 `prices = [100, 250, 400]` 全部加上 5% 營業稅並轉為整數，印出新串列 `[105, 262, 420]`。",
        hint: "`[int(p * 1.05) for p in prices]`。",
        solution: `prices = [100, 250, 400]
taxed = [int(p * 1.05) for p in prices]
print(taxed)`
      },
      advancedChallenge: {
        question: "使用產生器運算式搭配 `sum()`，計算 1 到 100 中所有「奇數的平方和」並印出結果。",
        hint: "`sum(x * x for x in range(1, 101) if x % 2 == 1)`。",
        solution: `result = sum(x * x for x in range(1, 101) if x % 2 == 1)
print("1~100 奇數平方和：", result)`
      }
    },

    "py-5-7": {
      id: "py-5-7",
      stageId: 105,
      categoryId: "python-complete",
      title: "5-7 範例練習",
      enTitle: "CH5 Loops & Comprehensions Practice",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "綜合運用 for 迴圈、條件判斷、字典統計與生成式解決實務資料處理問題",
        "練習統計設備日誌中的各類事件次數並篩選異常項目",
        "體會迴圈統計與生成式搭配能大幅精簡資料清理程式碼"
      ],
      syntax: `# 實務資料彙整三步驟：
# 1. 用 for 迴圈累計計數至字典（counts[k] = counts.get(k, 0) + 1）
# 2. 用生成式篩選符合條件的異常紀錄
# 3. 輸出摘要報表`,
      description: `本章綜合練習模擬一個常見的「系統日誌分析器」任務：給定多筆感測器與通訊日誌紀錄，完成以下分析工作：

1. **事件分類統計**：利用 \`for\` 迴圈搭配字典 \`get()\` 統計 \`INFO\`、\`WARN\`、\`ERROR\` 各自出現的次數。
2. **異常篩選**：利用串列生成式快速抽出所有 \`ERROR\` 等級的詳細訊息。
3. **溫度趨勢摘要**：利用生成式與內建函式找出超過警戒線（> 70°C）的異常量測值並計算平均。`,
      codeSnippet: `# 1. 系統日誌事件統計
logs = [
    "INFO: 系統啟動完成",
    "WARN: 記憶體使用率達 80%",
    "ERROR: COM3 連線逾時",
    "INFO: 感測器校準成功",
    "ERROR: Modbus CRC 驗證失敗",
    "INFO: 定期備份完成"
]

level_counts = {}
for line in logs:
    level = line.split(":")[0]
    level_counts[level] = level_counts.get(level, 0) + 1

print("日誌等級統計：", level_counts)

# 2. 串列生成式擷取所有錯誤訊息
errors = [line.split(": ", 1)[1] for line in logs if line.startswith("ERROR")]
for idx, msg in enumerate(errors, start=1):
    print(f"錯誤 #{idx}：{msg}")

# 3. 溫度資料篩選與統計
temps = [65.2, 72.8, 68.5, 75.4, 71.0, 69.0]
high_temps = [t for t in temps if t > 70.0]
avg_high = sum(high_temps) / len(high_temps)
print(f"超溫紀錄（>70°C）：{high_temps}｜共 {len(high_temps)} 筆｜平均 {avg_high:.1f}°C")`,
      expectedOutput: `日誌等級統計： {'INFO': 3, 'WARN': 1, 'ERROR': 2}
錯誤 #1：COM3 連線逾時
錯誤 #2：Modbus CRC 驗證失敗
超溫紀錄（>70°C）：[72.8, 75.4, 71.0]｜共 3 筆｜平均 73.1°C`,
      lineExplanations: [
        { line: 'level_counts[level] = level_counts.get(level, 0) + 1', desc: '經典字典計數寫法：首次出現從 0 開始加 1，已存在則直接累計。' },
        { line: 'line.split(": ", 1)[1]', desc: '限制最多分割 1 次，精準取出冒號後的訊息內容。' },
        { line: '[t for t in temps if t > 70.0]', desc: '一行串列生成式篩選出所有超過 70°C 的異常溫度值。' },
        { line: 'sum(high_temps) / len(high_temps)', desc: '對篩選結果計算平均超溫數值並格式化至小數點後一位。' }
      ],
      commonMistakes: [
        {
          error: "直接寫 `level_counts[level] += 1` 導致初次出現該鍵時發生 KeyError",
          why: "字典中尚未建立該鍵時，無法直接讀取舊值來加 1。",
          fix: "改用 `level_counts[level] = level_counts.get(level, 0) + 1`。"
        }
      ],
      basicPractice: {
        question: "統計單字串列 `words = [\"py\", \"js\", \"py\", \"c\", \"js\", \"py\"]` 中每個單字出現的次數，存成字典並印出。",
        hint: "使用 `counts[w] = counts.get(w, 0) + 1`。",
        solution: `words = ["py", "js", "py", "c", "js", "py"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)`
      },
      advancedChallenge: {
        question: "從成績清單 `records = [(\"Amy\", 85), (\"Bob\", 55), (\"Cara\", 92), (\"Dan\", 70)]` 中，用一行生成式選出分數 >= 70 的姓名串列並印出。",
        hint: "`[name for name, score in records if score >= 70]`。",
        solution: `records = [("Amy", 85), ("Bob", 55), ("Cara", 92), ("Dan", 70)]
top_names = [name for name, score in records if score >= 70]
print(top_names)`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.PYTHON_CURRICULUM_PART1 = PYTHON_CURRICULUM_PART1;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PYTHON_CURRICULUM_PART1;
}
