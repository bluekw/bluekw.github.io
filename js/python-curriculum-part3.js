/**
 * Python 完整學習路徑（CH11 至 CH15）
 * 標準函式庫、擷取網頁資料、關聯式資料庫、第三方模組與資料蒐集分析
 *
 * 設計原則：
 * 1. 繁體中文（台灣習慣用語）：程式碼、變數、函式、套件、模組、引數、傳回值、串列、字典。
 * 2. 遵循簡明技術寫作原則：結構統一、重點明確、步驟具體。
 * 3. 非 local-env 單元皆為純標準 Python 3 程式碼，輸出完全確定且可精確驗證；
 *    local-env 單元皆通過 Python 3 語法編譯檢查，適合於本機環境實作。
 */

const PYTHON_CURRICULUM_PART3 = {
  stages: [
    {
      id: 111,
      categoryId: "python-complete",
      shortLabel: "CH11",
      badgeClass: "stage-3",
      title: "CH11 標準函式庫",
      enTitle: "CH11: Standard Library",
      description: "善用 Python 內建標準函式庫，掌握系統模組、itertools 迭代工具、日期時間處理、collections 容器與資料夾備份實作。",
      lessonIds: ["py-11-1", "py-11-2", "py-11-3", "py-11-4", "py-11-5"]
    },
    {
      id: 112,
      categoryId: "python-complete",
      shortLabel: "CH12",
      badgeClass: "stage-4",
      title: "CH12 擷取網頁資料",
      enTitle: "CH12: Web Scraping & Data Formats",
      description: "學習使用 urllib 與 requests 發送 HTTP 請求，解析 JSON、XML 與透過 Beautiful Soup 擷取 HTML 網頁內容。",
      lessonIds: ["py-12-1", "py-12-2", "py-12-3", "py-12-4"]
    },
    {
      id: 113,
      categoryId: "python-complete",
      shortLabel: "CH13",
      badgeClass: "stage-5",
      title: "CH13 關聯式資料庫",
      enTitle: "CH13: Relational Databases",
      description: "建立關聯式資料庫與 SQL 語法基礎，實作 SQLite 記憶體資料庫，並認識 MySQL、PyMySQL 與 SQLAlchemy ORM 整合。",
      lessonIds: ["py-13-1", "py-13-2", "py-13-3", "py-13-4", "py-13-5"]
    },
    {
      id: 114,
      categoryId: "python-complete",
      shortLabel: "CH14",
      badgeClass: "stage-6",
      title: "CH14 第三方模組",
      enTitle: "CH14: Third-Party Modules",
      description: "探索 Python 強大的第三方套件生態系，涵蓋 Pillow 圖片處理、NumPy/SciPy/SymPy 數學運算與 jieba 繁體中文斷詞。",
      lessonIds: ["py-14-1", "py-14-2", "py-14-3", "py-14-4"]
    },
    {
      id: 115,
      categoryId: "python-complete",
      shortLabel: "CH15",
      badgeClass: "stage-7",
      title: "CH15 資料蒐集與分析",
      enTitle: "CH15: Data Collection & Analysis (YouBike)",
      description: "以臺北市 YouBike 開放資料為實戰專題，串聯資料下載分析、MySQL 資料庫儲存與 matplotlib 視覺化圖表製作。",
      lessonIds: ["py-15-1", "py-15-2", "py-15-3"]
    }
  ],

  lessons: {
    // -------------------------------------------------------------------------
    // CH11 標準函式庫
    // -------------------------------------------------------------------------
    "py-11-1": {
      id: "py-11-1",
      stageId: 111,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "11-1 系統相關的模組",
      enTitle: "System-Related Modules (sys, os, platform, pathlib)",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "認識 sys、os、platform 與 pathlib 等系統相關標準模組的用途",
        "學會取得作業系統資訊、命令列引數與目前工作目錄",
        "使用 pathlib 跨平台處理檔案路徑與列出目錄內容"
      ],
      syntax: `import sys, os, platform
from pathlib import Path

sys.version          # Python 版本資訊
sys.argv             # 命令列引數串列
os.getcwd()          # 目前工作目錄
platform.system()    # 作業系統名稱
Path.cwd()           # 以 Path 物件取得目前目錄`,
      description: `Python 內建多個與作業系統及直譯器互動的標準模組，讓程式能跨平台取得系統環境與檔案目錄資訊：

1. **sys 模組**：負責與 Python 直譯器互動，常用於讀取 \`sys.version\`（版本）、\`sys.platform\`（執行平台）、\`sys.argv\`（命令列引數）與 \`sys.path\`（模組搜尋路徑）。
2. **os 模組**：提供作業系統介面，可取得目前目錄（\`os.getcwd()\`）、讀取環境變數（\`os.environ\`）、建立或刪除資料夾。
3. **platform 模組**：回傳更詳盡的系統與硬體資訊，例如作業系統名稱、版本與處理器架構。
4. **pathlib 模組**：Python 3 推薦的物件導向路徑工具，使用 \`/\` 運算子拼接路徑，自動處理 Windows（\`\\\`）與 Linux/macOS（\`/\`）的路徑分隔符號差異。`,
      codeSnippet: `import os
import platform
import sys
from pathlib import Path

# 1. 取得 Python 直譯器與平台資訊
print("Python 版本:", sys.version.split()[0])
print("執行平台:", sys.platform)
print("作業系統:", platform.system(), platform.release())
print("命令列引數:", sys.argv)

# 2. 使用 os 與 pathlib 取得目錄資訊
cwd_str = os.getcwd()
cwd_path = Path.cwd()
print("目前工作目錄:", cwd_str)

# 3. 跨平台組合路徑與檢查檔案
sample_file = cwd_path / "data" / "config.ini"
print("組合路徑:", sample_file)
print("路徑是否存在:", sample_file.exists())

# 4. 列出目前目錄下最多 5 個項目
entries = [p.name for p in sorted(cwd_path.iterdir())[:5]]
print("目錄前 5 項:", entries)`,
      expectedOutput: `[本機環境執行結果範例（依作業系統與目錄而異）]
Python 版本: 3.12.4
執行平台: win32
作業系統: Windows 11
命令列引數: ['sys_info.py']
目前工作目錄: C:\\Users\\demo\\project
組合路徑: C:\\Users\\demo\\project\\data\\config.ini
路徑是否存在: False
目錄前 5 項: ['README.md', 'data', 'main.py']`,
      lineExplanations: [
        { line: "sys.version.split()[0]", desc: "擷取 Python 版本字串的第一段，只顯示簡潔的版本號（如 3.12.4）。" },
        { line: "platform.system(), platform.release()", desc: "分別取得作業系統名稱（Windows / Linux / Darwin）與發行版本。" },
        { line: 'sample_file = cwd_path / "data" / "config.ini"', desc: "利用 pathlib 的 / 運算子安全組合跨平台路徑，避免手動拼接斜線。" },
        { line: "entries = [p.name for p in sorted(cwd_path.iterdir())[:5]]", desc: "走訪目前目錄並排序，取出前 5 個檔案或資料夾的名稱。" }
      ],
      commonMistakes: [
        {
          error: "直接以字串相加拼接路徑（例如 cwd + '\\\\data'）",
          why: "不同作業系統的路徑分隔符號不同，手動拼接容易在跨平台時失敗或漏掉反斜線跳脫。",
          fix: "改用 `pathlib.Path` 的 `/` 運算子或 `os.path.join()` 來組合路徑。"
        },
        {
          error: "未檢查 sys.argv 長度就直接讀取 sys.argv[1]",
          why: "若執行腳本時未傳入額外引數，存取索引 1 會觸發 `IndexError`。",
          fix: "先判斷 `if len(sys.argv) > 1:` 或使用標準庫 `argparse` 解析命令列引數。"
        }
      ],
      basicPractice: {
        question: "使用 `os.environ.get()` 安全讀取環境變數 `USERNAME`（若不存在則回傳 `'guest'`），並列印結果。",
        hint: "呼叫 `os.environ.get('USERNAME', 'guest')`。",
        solution: `import os
user = os.environ.get("USERNAME", "guest")
print("目前使用者:", user)`
      },
      advancedChallenge: {
        question: "使用 `pathlib.Path.cwd().glob('*.py')` 列出目前目錄下所有 `.py` 檔案的名稱與檔案大小（bytes）。",
        hint: "對每個 `Path` 物件呼叫 `p.stat().st_size` 取得位元組大小。",
        solution: `from pathlib import Path

for p in sorted(Path.cwd().glob("*.py")):
    print(f"{p.name}: {p.stat().st_size} bytes")`
      }
    },

    "py-11-2": {
      id: "py-11-2",
      stageId: 111,
      categoryId: "python-complete",
      title: "11-2 可迭代的函式庫",
      enTitle: "Itertools Module",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "理解 itertools 模組的惰性求值（Lazy Evaluation）與記憶體效率優勢",
        "學會使用 chain、islice 與 accumulate 處理串列資料",
        "學會使用 product、permutations 與 combinations 產生排列組合"
      ],
      syntax: `import itertools

itertools.chain(iter1, iter2)        # 串接多個可迭代物件
itertools.islice(iterable, start, stop)  # 切片迭代器
itertools.accumulate(iterable)       # 累加計算
itertools.combinations(iterable, r)  # 組合（不計順序）
itertools.permutations(iterable, r)  # 排列（計順序）`,
      description: `\`itertools\` 是 Python 內建的高效能迭代器工具箱，所有函式皆回傳**迭代器（Iterator）**，只有在需要時才逐一產生元素，能大幅節省記憶體空間：

1. **串接與累加**：\`chain()\` 可將多個串列無縫串接成單一序列，無須複製新串列；\`accumulate()\` 可計算前綴和（累計總額）。
2. **無限迭代器與切片**：\`count(start, step)\` 與 \`cycle()\` 可產生無限序列，通常搭配 \`islice()\` 擷取固定筆數。
3. **排列組合**：\`combinations(data, r)\` 產生不重複順序的組合；\`permutations(data, r)\` 產生考量順序的排列；\`product()\` 產生笛卡兒積。`,
      codeSnippet: `import itertools

# 1. chain 串接多個串列
morning = ["紅茶", "拿鐵"]
afternoon = ["綠茶", "美式"]
all_drinks = list(itertools.chain(morning, afternoon))
print("全部飲品:", all_drinks)

# 2. accumulate 計算每日累計營業額
sales = [1200, 1500, 1800, 2000]
running_total = list(itertools.accumulate(sales))
print("累計營業額:", running_total)

# 3. count + islice 產生編號序列
codes = list(itertools.islice(itertools.count(101, 2), 4))
print("奇數編號:", codes)

# 4. combinations 選出任 2 種配料組合
toppings = ["珍珠", "椰果", "布丁"]
combos = list(itertools.combinations(toppings, 2))
print("雙配料組合:", combos)

# 5. product 產生尺寸與甜度搭配
sizes = ["M", "L"]
sugars = ["微糖", "無糖"]
options = list(itertools.product(sizes, sugars))
print("規格搭配:", options)`,
      expectedOutput: `全部飲品: ['紅茶', '拿鐵', '綠茶', '美式']
累計營業額: [1200, 2700, 4500, 6500]
奇數編號: [101, 103, 105, 107]
雙配料組合: [('珍珠', '椰果'), ('珍珠', '布丁'), ('椰果', '布丁')]
規格搭配: [('M', '微糖'), ('M', '無糖'), ('L', '微糖'), ('L', '無糖')]`,
      lineExplanations: [
        { line: "all_drinks = list(itertools.chain(morning, afternoon))", desc: "將 morning 與 afternoon 兩個串列依序串接，再轉為 list 顯示。" },
        { line: "running_total = list(itertools.accumulate(sales))", desc: "依序累加 sales 串列元素，得出每天的累計總額。" },
        { line: "itertools.islice(itertools.count(101, 2), 4)", desc: "從 101 開始每次加 2，並以 islice 擷取前 4 個數字。" },
        { line: "itertools.combinations(toppings, 2)", desc: "從 3 種配料中不計順序選出 2 種，共產生 3 組 tuple。" }
      ],
      commonMistakes: [
        {
          error: "直接對 itertools.count() 呼叫 list()",
          why: "`count()`、`cycle()` 與 `repeat()`（未指定次數）屬於無限迭代器，直接轉成 list 會耗盡記憶體導致程式當機。",
          fix: "務必搭配 `itertools.islice(iter, n)` 或在 `for` 迴圈中加上 `break` 條件限制筆數。"
        },
        {
          error: "重複走訪同一個 itertools 迭代器物件",
          why: "迭代器走訪一次後即耗盡，第二次轉換或迴圈會得到空結果。",
          fix: "若需重複使用結果，應先轉為 `list` 或 `tuple` 保存，或重新建立迭代器。"
        }
      ],
      basicPractice: {
        question: "使用 `itertools.permutations(['A', 'B', 'C'], 2)` 印出所有 2 字元排列結果。",
        hint: "將回傳的迭代器包在 `list()` 中並以 `print()` 輸出。",
        solution: `import itertools
print(list(itertools.permutations(["A", "B", "C"], 2)))`
      },
      advancedChallenge: {
        question: "使用 `itertools.groupby` 將已排序的測驗資料 `[('A', 80), ('A', 90), ('B', 75), ('B', 85)]` 依班級分組，並印出每班的平均分數。",
        hint: "使用 `key=lambda x: x[0]` 分組，再對每組的分數串列取平均。",
        solution: `import itertools

records = [("A", 80), ("A", 90), ("B", 75), ("B", 85)]
for cls, group in itertools.groupby(records, key=lambda x: x[0]):
    scores = [item[1] for item in group]
    print(f"{cls} 班平均: {sum(scores) / len(scores):.1f}")`
      }
    },

    "py-11-3": {
      id: "py-11-3",
      stageId: 111,
      categoryId: "python-complete",
      title: "11-3 時間函式庫",
      enTitle: "Date & Time Modules (datetime, timedelta)",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "掌握 datetime 物件的建立、屬性存取與格式化輸出（strftime）",
        "學會使用 strptime 將日期時間字串解析為 datetime 物件",
        "運用 timedelta 進行日期加減與時間區間計算"
      ],
      syntax: `from datetime import datetime, timedelta

dt = datetime(2026, 12, 24, 9, 30)
dt.strftime("%Y-%m-%d %H:%M")        # 物件轉字串
datetime.strptime(text, "%Y/%m/%d")  # 字串轉物件
future = dt + timedelta(days=7, hours=2)`,
      description: `在資料記錄、排程與報表分析中，經常需要處理日期與時間。Python 標準函式庫中的 \`datetime\` 模組提供完整且直覺的日期時間型態：

1. **datetime 物件**：同時包含年、月、日、時、分、秒，可透過 \`.year\`、\`.month\`、\`.day\` 等屬性取得各欄位。
2. **格式化與解析**：\`strftime()\` 將 \`datetime\` 轉為指定格式字串（如 \`%Y-%m-%d %H:%M\`）；\`strptime()\` 則將文字解析回 \`datetime\` 物件。
3. **時間差計算（timedelta）**：代表一段時間長度（天、小時、分鐘、秒），可直接與 \`datetime\` 相加或相減，兩個 \`datetime\` 相減也會回傳一個 \`timedelta\` 物件。`,
      codeSnippet: `from datetime import datetime, timedelta

# 1. 建立固定時間點
start_time = datetime(2026, 12, 24, 9, 30)
print("開始時間:", start_time.strftime("%Y-%m-%d %H:%M"))
print("年月日:", start_time.year, start_time.month, start_time.day)

# 2. 使用 timedelta 計算未來與過去時間
deadline = start_time + timedelta(days=7, hours=3, minutes=15)
print("截止時間:", deadline.strftime("%Y/%m/%d %H:%M"))

# 3. 解析日期字串並計算兩者差距
target_str = "2027-01-01 00:00"
new_year = datetime.strptime(target_str, "%Y-%m-%d %H:%M")
diff = new_year - start_time
print("距離跨年天數:", diff.days)
print("距離跨年總秒數:", int(diff.total_seconds()))`,
      expectedOutput: `開始時間: 2026-12-24 09:30
年月日: 2026 12 24
截止時間: 2026/12/31 12:45
距離跨年天數: 7
距離跨年總秒數: 657000`,
      lineExplanations: [
        { line: "start_time = datetime(2026, 12, 24, 9, 30)", desc: "建立 2026 年 12 月 24 日 09:30 的 datetime 物件。" },
        { line: 'start_time.strftime("%Y-%m-%d %H:%M")', desc: "將 datetime 物件格式化為「年-月-日 時:分」的標準字串。" },
        { line: "deadline = start_time + timedelta(days=7, hours=3, minutes=15)", desc: "加上 7 天 3 小時 15 分鐘，自動處理跨日與時間進位。" },
        { line: "diff = new_year - start_time", desc: "計算兩個時間點的差值，並透過 .days 與 .total_seconds() 取得天數與總秒數。" }
      ],
      commonMistakes: [
        {
          error: "混淆 strftime 與 strptime 的用途",
          why: "兩者名稱僅差一個字母，容易記反導致參數錯誤。",
          fix: "可用字尾記憶：`f` 代表 format（物件轉字串），`p` 代表 parse（字串解析為物件）。"
        },
        {
          error: "誤用 diff.seconds 取代 diff.total_seconds()",
          why: "`timedelta.seconds` 只包含不足一天的剩餘秒數（0~86399），不會計入 `days` 的秒數。",
          fix: "若要計算完整經過秒數，務必呼叫 `diff.total_seconds()`。"
        }
      ],
      basicPractice: {
        question: "以 `datetime(2026, 12, 24, 9, 30)` 為基準，計算 48 小時前的時間並以 `%Y-%m-%d %H:%M` 格式印出。",
        hint: "使用 `dt - timedelta(hours=48)`。",
        solution: `from datetime import datetime, timedelta
dt = datetime(2026, 12, 24, 9, 30)
prev = dt - timedelta(hours=48)
print(prev.strftime("%Y-%m-%d %H:%M"))`
      },
      advancedChallenge: {
        question: "建立一個迴圈，從 `datetime(2026, 12, 24)` 開始連續印出 5 天的日期與星期幾編號（`weekday()`，0 代表星期一）。",
        hint: "搭配 `for i in range(5):` 與 `timedelta(days=i)`。",
        solution: `from datetime import datetime, timedelta

base = datetime(2026, 12, 24)
for i in range(5):
    d = base + timedelta(days=i)
    print(f"{d.strftime('%Y-%m-%d')} (weekday={d.weekday()})")`
      }
    },

    "py-11-4": {
      id: "py-11-4",
      stageId: 111,
      categoryId: "python-complete",
      title: "11-4 collections 套件",
      enTitle: "Collections Module (Counter, defaultdict, namedtuple)",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "使用 Counter 快速統計元素出現次數並找出前幾名高頻項目",
        "使用 defaultdict 簡化分組與預設值初始化流程",
        "使用 namedtuple 建立具名欄位且輕量化的資料結構"
      ],
      syntax: `from collections import Counter, defaultdict, namedtuple

counts = Counter(iterable)           # 次數統計
counts.most_common(n)                # 取出前 n 名
groups = defaultdict(list)           # 預設為空串列的字典
Point = namedtuple("Point", ["x", "y"])  # 具名元組`,
      description: `\`collections\` 模組提供多種專為特定情境最佳化的進階容器型別，能讓程式碼比單純使用內建 \`dict\` 與 \`tuple\` 更簡潔易讀：

1. **Counter（計數器）**：專門統計可迭代物件中各元素出現的頻率，並內建 \`most_common(n)\` 取得排行榜。
2. **defaultdict（預設值字典）**：當存取不存在的鍵時，會自動呼叫指定的工廠函式（如 \`list\`、\`int\`）建立預設值，省去反覆檢查 \`if key not in d:\` 的樣板程式。
3. **namedtuple（具名元組）**：保留 \`tuple\` 不可變與省記憶體的優點，同時允許透過欄位名稱（如 \`item.name\`）存取資料，大幅提升可讀性。`,
      codeSnippet: `from collections import Counter, defaultdict, namedtuple

# 1. Counter 統計銷售品項次數
orders = ["紅茶", "綠茶", "紅茶", "烏龍茶", "紅茶", "綠茶"]
counts = Counter(orders)
print("品項統計:", dict(counts))
print("熱銷前 2 名:", counts.most_common(2))

# 2. defaultdict 依部門分組員工
staff = [("研發", "小王"), ("測試", "小美"), ("研發", "小李"), ("測試", "阿明")]
dept_map = defaultdict(list)
for dept, name in staff:
    dept_map[dept].append(name)
print("研發部門:", dept_map["研發"])
print("測試部門:", dept_map["測試"])

# 3. namedtuple 建立具名結構
Sensor = namedtuple("Sensor", ["id", "location", "temp"])
s1 = Sensor("S-01", "機房A", 24.5)
print(f"感測器 {s1.id} 位於 {s1.location}，溫度 {s1.temp} 度")`,
      expectedOutput: `品項統計: {'紅茶': 3, '綠茶': 2, '烏龍茶': 1}
熱銷前 2 名: [('紅茶', 3), ('綠茶', 2)]
研發部門: ['小王', '小李']
測試部門: ['小美', '阿明']
感測器 S-01 位於 機房A，溫度 24.5 度`,
      lineExplanations: [
        { line: "counts = Counter(orders)", desc: "一次統計 orders 串列中每種飲品的出現次數。" },
        { line: "counts.most_common(2)", desc: "依出現次數由高到低回傳前 2 名的 (元素, 次數) 串列。" },
        { line: "dept_map = defaultdict(list)", desc: "宣告預設值為空串列的字典，直接 append 即可分組而不會觸發 KeyError。" },
        { line: 'Sensor = namedtuple("Sensor", ["id", "location", "temp"])', desc: "定義具有三個具名欄位的元組型別，讓存取欄位更直覺。" }
      ],
      commonMistakes: [
        {
          error: "寫成 defaultdict([]) 而非 defaultdict(list)",
          why: "`defaultdict` 的第一個引數必須是「可呼叫物件（工廠函式）」，傳入空串列實例 `[]` 會觸發 `TypeError`。",
          fix: "傳入型別名稱 `list`、`int`、`set` 或 `lambda: 0`，不要加上括號呼叫。"
        },
        {
          error: "試圖直接修改 namedtuple 的欄位值（例如 s1.temp = 26.0）",
          why: "`namedtuple` 本質上是不可變的 `tuple`，直接指派屬性會引發 `AttributeError`。",
          fix: "使用 `s1 = s1._replace(temp=26.0)` 建立修改後的新物件。"
        }
      ],
      basicPractice: {
        question: "使用 `Counter` 統計字串 `'banana'` 中每個字元的出現次數，並印出出現最多次的 1 個字元。",
        hint: "呼叫 `Counter('banana').most_common(1)`。",
        solution: `from collections import Counter
print(Counter("banana").most_common(1))`
      },
      advancedChallenge: {
        question: "使用 `defaultdict(int)` 累計商品清單 `[('蘋果', 3), ('香蕉', 2), ('蘋果', 5)]` 的總數量，並轉為一般 `dict` 印出。",
        hint: "在迴圈中對 `totals[name] += qty` 累加。",
        solution: `from collections import defaultdict

items = [("蘋果", 3), ("香蕉", 2), ("蘋果", 5)]
totals = defaultdict(int)
for name, qty in items:
    totals[name] += qty
print(dict(totals))`
      }
    },

    "py-11-5": {
      id: "py-11-5",
      stageId: 111,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "11-5 綜合應用—備份資料夾",
      enTitle: "Project: Automated Folder Backup Utility",
      difficulty: "進階",
      estTime: "20 分鐘",
      objectives: [
        "整合 pathlib、datetime、shutil 與 zipfile 建立自動備份工具",
        "學會以時間戳記命名備份壓縮檔，避免覆蓋舊版備份",
        "學會使用 rglob 遞迴走訪子資料夾並保留相對目錄結構"
      ],
      syntax: `import zipfile
from pathlib import Path
from datetime import datetime

timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    zf.write(file_path, arcname=relative_path)`,
      description: `在實務開發與系統維運中，定期將專案或設定資料夾壓縮備份是非常常見的自動化需求。本單元綜合運用第 11 章的標準函式庫完成資料夾備份腳本：

1. **時間戳記命名**：利用 \`datetime.now().strftime("%Y%m%d_%H%M%S")\` 產生唯一檔名，讓每次備份都能清楚辨識建立時間。
2. **遞迴掃描檔案**：使用 \`Path.rglob("*")\` 走訪來源資料夾內所有層級的檔案，並搭配 \`relative_to()\` 保留原本的資料夾階層結構。
3. **ZIP 壓縮寫入**：透過 \`zipfile.ZipFile(..., "w", zipfile.ZIP_DEFLATED)\` 將檔案壓縮打包，並可排除不必要的快取目錄（如 \`__pycache__\`）。`,
      codeSnippet: `import zipfile
from datetime import datetime
from pathlib import Path


def backup_folder(source_dir, backup_root, exclude_dirs=None):
    """將指定資料夾壓縮為附帶時間戳記的 ZIP 備份檔"""
    exclude_dirs = set(exclude_dirs or ["__pycache__", ".git"])
    src = Path(source_dir).resolve()
    dst_root = Path(backup_root).resolve()
    dst_root.mkdir(parents=True, exist_ok=True)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    zip_name = f"{src.name}_backup_{timestamp}.zip"
    zip_path = dst_root / zip_name

    file_count = 0
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for item in src.rglob("*"):
            if item.is_dir():
                continue
            rel_path = item.relative_to(src)
            if any(part in exclude_dirs for part in rel_path.parts):
                continue
            zf.write(item, arcname=rel_path)
            file_count += 1

    print(f"備份完成：{zip_path}")
    print(f"共壓縮 {file_count} 個檔案")
    return zip_path


if __name__ == "__main__":
    backup_folder("./my_project", "./backups")`,
      expectedOutput: `[本機環境執行結果範例]
備份完成：C:\\Users\\demo\\backups\\my_project_backup_20261224_093000.zip
共壓縮 12 個檔案`,
      lineExplanations: [
        { line: "dst_root.mkdir(parents=True, exist_ok=True)", desc: "自動建立備份輸出資料夾，若資料夾已存在則不會報錯。" },
        { line: 'timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")', desc: "產生年月日時分秒字串，確保每次備份檔名不重複。" },
        { line: "rel_path = item.relative_to(src)", desc: "取得檔案相對於來源根目錄的路徑，避免把整段絕對路徑寫進壓縮檔。" },
        { line: "zf.write(item, arcname=rel_path)", desc: "將實體檔案寫入 ZIP，並以相對路徑作為壓縮檔內的儲存名稱。" }
      ],
      commonMistakes: [
        {
          error: "未指定 arcname 直接呼叫 zf.write(item)",
          why: "若未提供相對路徑 `arcname`，ZIP 檔內部會包含完整的絕對路徑階層（如 `Users/demo/...`），解壓縮時相當不便。",
          fix: "使用 `arcname=item.relative_to(src)` 保持乾淨的相對結構。"
        },
        {
          error: "將備份檔輸出到來源資料夾內部",
          why: "遞迴走訪時會把正在寫入的 ZIP 檔本身也納入壓縮，導致檔案異常膨脹或錯誤。",
          fix: "將 `backup_root` 設為來源資料夾之外的獨立路徑。"
        }
      ],
      basicPractice: {
        question: "修改 `exclude_dirs` 預設清單，額外排除 `.venv` 與 `logs` 兩個資料夾。",
        hint: "在預設串列中加入 `'.venv'` 與 `'logs'`。",
        solution: `exclude_dirs = set(exclude_dirs or ["__pycache__", ".git", ".venv", "logs"])`
      },
      advancedChallenge: {
        question: "在備份完成後，印出產生的 ZIP 壓縮檔大小（單位 KB，保留 2 位小數）。",
        hint: "使用 `zip_path.stat().st_size / 1024` 計算 KB 數。",
        solution: `size_kb = zip_path.stat().st_size / 1024
print(f"檔案大小：{size_kb:.2f} KB")`
      }
    },

    // -------------------------------------------------------------------------
    // CH12 擷取網頁資料
    // -------------------------------------------------------------------------
    "py-12-1": {
      id: "py-12-1",
      stageId: 112,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "12-1 模組urllib.request、urllib.response 與requests",
      enTitle: "HTTP Requests with urllib and requests",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "了解標準函式庫 urllib.request 與回應物件（HTTPResponse）的基本用法",
        "掌握第三方套件 requests 發送 GET 請求、設定參數與標頭的方法",
        "學會檢查 HTTP 狀態碼、設定逾時秒數與處理連線例外"
      ],
      syntax: `import urllib.request
import requests

# 標準庫 urllib
with urllib.request.urlopen(url, timeout=10) as resp:
    html = resp.read().decode("utf-8")

# 第三方套件 requests
res = requests.get(url, params={"q": "python"}, timeout=10)
res.raise_for_status()
text = res.text`,
      description: `擷取網路資料的第一步是透過 HTTP 協定發送請求並取得伺服器回應。Python 提供內建與第三方兩種主流工具：

1. **urllib.request（標準函式庫）**：無需額外安裝，呼叫 \`urlopen()\` 會回傳 \`HTTPResponse\` 物件（對應 \`urllib.response\` 概念），可透過 \`.status\` 檢查狀態碼，並以 \`.read().decode("utf-8")\` 解碼網頁文字。
2. **requests（第三方套件）**：語法更人性化，支援自動編碼偵測、查詢參數字典 \`params\`、自訂標頭 \`headers\`、\`res.json()\` 直接解析 JSON，以及 \`raise_for_status()\` 快速檢查 HTTP 錯誤。
3. **實務建議**：務必加上 \`timeout\` 參數避免程式無限期卡住，並搭配 \`try...except\` 妥善處理網路斷線或逾時。`,
      codeSnippet: `import urllib.request
import requests

URL = "https://httpbin.org/get"

# 1. 使用標準函式庫 urllib.request
req = urllib.request.Request(
    URL,
    headers={"User-Agent": "PythonLearner/1.0"}
)
with urllib.request.urlopen(req, timeout=10) as resp:
    print("[urllib] 狀態碼:", resp.status)
    print("[urllib] Content-Type:", resp.headers.get("Content-Type"))
    body = resp.read().decode("utf-8")
    print("[urllib] 回應長度:", len(body))

# 2. 使用第三方套件 requests（需先 pip install requests）
try:
    res = requests.get(
        URL,
        params={"course": "python", "chapter": 12},
        headers={"User-Agent": "PythonLearner/1.0"},
        timeout=10,
    )
    res.raise_for_status()
    data = res.json()
    print("[requests] 狀態碼:", res.status_code)
    print("[requests] 查詢參數:", data.get("args"))
except requests.RequestException as err:
    print("請求失敗:", err)`,
      expectedOutput: `[本機環境連網執行結果範例]
[urllib] 狀態碼: 200
[urllib] Content-Type: application/json
[urllib] 回應長度: 312
[requests] 狀態碼: 200
[requests] 查詢參數: {'chapter': '12', 'course': 'python'}`,
      lineExplanations: [
        { line: "with urllib.request.urlopen(req, timeout=10) as resp:", desc: "發送 HTTP 請求並透過 with 區塊確保回應連線正確關閉。" },
        { line: 'body = resp.read().decode("utf-8")', desc: "將回傳的位元組（bytes）資料以 UTF-8 編碼轉換為字串。" },
        { line: 'res = requests.get(URL, params={...}, timeout=10)', desc: "以 requests 發送 GET 請求，自動將 params 字典編碼為網址查詢字串。" },
        { line: "res.raise_for_status()", desc: "若伺服器回傳 4xx 或 5xx 錯誤狀態碼，立刻拋出例外以便統一攔截處理。" }
      ],
      commonMistakes: [
        {
          error: "忘記設定 timeout 參數",
          why: "若遠端伺服器無回應，沒有設定逾時的 HTTP 請求可能會永久阻塞程式執行。",
          fix: "所有網路請求一律加上 `timeout=10`（或依需求調整秒數）。"
        },
        {
          error: "遇到中文網頁出現亂碼仍直接印出 res.text",
          why: "部分網站未在 HTTP 標頭宣告字元集，`requests` 可能預設為 ISO-8859-1。",
          fix: "在讀取 `res.text` 前先設定 `res.encoding = res.apparent_encoding` 或明確指定 `'utf-8'`。"
        }
      ],
      basicPractice: {
        question: "使用 `requests.get('https://httpbin.org/status/200', timeout=5)` 檢查回傳狀態碼是否為 `200`。",
        hint: "比較 `res.status_code == 200`。",
        solution: `import requests
res = requests.get("https://httpbin.org/status/200", timeout=5)
print("連線正常:", res.status_code == 200)`
      },
      advancedChallenge: {
        question: "撰寫函式 `fetch_json(url)`，使用 `requests.get` 取得 JSON 資料；若發生 `requests.RequestException` 或狀態碼非 200，回傳 `None`。",
        hint: "搭配 `res.raise_for_status()` 與 `try...except requests.RequestException:`。",
        solution: `import requests

def fetch_json(url, timeout=10):
    try:
        res = requests.get(url, timeout=timeout)
        res.raise_for_status()
        return res.json()
    except requests.RequestException as err:
        print("取得資料失敗:", err)
        return None`
      }
    },

    "py-12-2": {
      id: "py-12-2",
      stageId: 112,
      categoryId: "python-complete",
      title: "12-2 存取JSON",
      enTitle: "Working with JSON Data",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "理解 JSON 格式與 Python 字典、串列之間的型態對應關係",
        "學會使用 json.dumps() 將 Python 物件序列化為 JSON 字串並保留中文",
        "學會使用 json.loads() 解析 JSON 字串並取出巢狀欄位"
      ],
      syntax: `import json

# Python 物件 -> JSON 字串
json_text = json.dumps(data, ensure_ascii=False, indent=2)

# JSON 字串 -> Python 物件
parsed = json.loads(json_text)`,
      description: `JSON（JavaScript Object Notation）是目前開放資料與 Web API 最主流的資料交換格式。Python 內建 \`json\` 模組可輕鬆完成雙向轉換：

1. **序列化（Serialization）**：使用 \`json.dumps()\` 將 Python \`dict\` / \`list\` 轉為 JSON 字串（或 \`json.dump()\` 寫入檔案）。處理中文時建議加上 \`ensure_ascii=False\`，避免中文字被轉成 \`\\uXXXX\` 跳脫碼。
2. **反序列化（Deserialization）**：使用 \`json.loads()\` 將 JSON 字串還原為 Python 字典與串列（或 \`json.load()\` 從檔案讀取）。
3. **型態對應**：JSON 的 \`object\` 對應 Python \`dict\`、\`array\` 對應 \`list\`、\`true/false\` 對應 \`True/False\`、\`null\` 對應 \`None\`。`,
      codeSnippet: `import json

# 1. Python 字典轉為 JSON 字串
station = {
    "sno": "500101001",
    "name": "捷運科技大樓站",
    "total": 28,
    "available": 15,
    "active": True,
    "tags": ["大安區", "捷運站"]
}

json_text = json.dumps(station, ensure_ascii=False, sort_keys=True)
print("JSON 字串:", json_text)

# 2. 解析巢狀 JSON 字串回 Python 物件
raw_api = '{"city": "臺北市", "records": [{"site": "市府站", "bikes": 12}, {"site": "公館站", "bikes": 8}]}'
payload = json.loads(raw_api)

print("城市:", payload["city"])
for item in payload["records"]:
    print(f"- {item['site']}: 可借 {item['bikes']} 輛")`,
      expectedOutput: `JSON 字串: {"active": true, "available": 15, "name": "捷運科技大樓站", "sno": "500101001", "tags": ["大安區", "捷運站"], "total": 28}
城市: 臺北市
- 市府站: 可借 12 輛
- 公館站: 可借 8 輛`,
      lineExplanations: [
        { line: "json.dumps(station, ensure_ascii=False, sort_keys=True)", desc: "將字典轉為 JSON 字串，保留中文字元並依鍵名排序以確保輸出一致。" },
        { line: "payload = json.loads(raw_api)", desc: "將 JSON 格式字串解析為 Python 字典，內部陣列會自動轉為串列。" },
        { line: 'for item in payload["records"]:', desc: "走訪巢狀串列中的每一筆站點字典並取出欄位值。" }
      ],
      commonMistakes: [
        {
          error: "在 JSON 字串中使用單引號或尾隨逗號",
          why: "JSON 嚴格規定鍵與字串必須使用雙引號 `\"`，且最後一個元素後不可有逗號，否則 `json.loads()` 會拋出 `JSONDecodeError`。",
          fix: "確保 JSON 內容使用雙引號且無多餘逗號，並用 `try...except json.JSONDecodeError:` 處理異常輸入。"
        },
        {
          error: "混淆 dump/dumps 與 load/loads",
          why: "帶 `s`（string）的版本處理字串，不帶 `s` 的版本處理檔案物件。",
          fix: "記憶體字串用 `dumps` / `loads`；搭配 `open()` 讀寫檔案時用 `dump` / `load`。"
        }
      ],
      basicPractice: {
        question: "將 `{'course': 'Python', 'chapters': 15}` 轉成縮排 2 格的 JSON 字串並印出。",
        hint: "使用 `json.dumps(data, indent=2)`。",
        solution: `import json
data = {"course": "Python", "chapters": 15}
print(json.dumps(data, indent=2))`
      },
      advancedChallenge: {
        question: "解析 JSON 字串 `'{\"items\": [{\"name\": \"筆\", \"price\": 25}, {\"name\": \"書\", \"price\": 320}]}'`，計算並印出所有商品的總價。",
        hint: "先用 `json.loads()` 解析，再用 `sum(x['price'] for x in data['items'])`。",
        solution: `import json
raw = '{"items": [{"name": "筆", "price": 25}, {"name": "書", "price": 320}]}'
data = json.loads(raw)
print("總價:", sum(item["price"] for item in data["items"]))`
      }
    },

    "py-12-3": {
      id: "py-12-3",
      stageId: 112,
      categoryId: "python-complete",
      title: "12-3 存取XML",
      enTitle: "Parsing and Building XML with ElementTree",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解 XML 的樹狀結構、標籤（Tag）、屬性（Attrib）與文字節點（Text）",
        "學會使用 xml.etree.ElementTree 解析 XML 字串並搜尋子節點",
        "學會以程式動態建立 XML 節點並輸出為字串"
      ],
      syntax: `import xml.etree.ElementTree as ET

root = ET.fromstring(xml_text)       # 解析 XML 字串
root.findall("book")                 # 找出所有符合的子元素
elem.find("title").text              # 取得子元素文字
elem.attrib["id"]                    # 取得元素屬性
ET.tostring(root, encoding="unicode")`,
      description: `XML（Extensible Markup Language）廣泛應用於政府開放資料、RSS 訂閱、系統設定檔與工業軟體專案檔。Python 標準函式庫中的 \`xml.etree.ElementTree\`（慣例別名 \`ET\`）提供輕量且直覺的 XML 讀寫介面：

1. **解析 XML**：\`ET.fromstring()\` 可直接解析字串，\`ET.parse()\` 則用於讀取 XML 檔案，皆會取得根節點（\`root\`）。
2. **走訪與查詢**：每個節點具備 \`.tag\`（標籤名）、\`.attrib\`（屬性字典）與 \`.text\`（文字內容），並可用 \`find()\`、\`findall()\` 搭配簡化 XPath 語法篩選節點。
3. **建立 XML**：透過 \`ET.Element()\` 與 \`ET.SubElement()\` 即可動態組合節點樹，再用 \`ET.tostring(..., encoding="unicode")\` 輸出文字。`,
      codeSnippet: `import xml.etree.ElementTree as ET

xml_data = """<?xml version="1.0" encoding="UTF-8"?>
<library name="資訊館">
    <book id="B01">
        <title>Python 實戰手冊</title>
        <price>580</price>
    </book>
    <book id="B02">
        <title>資料庫系統導論</title>
        <price>620</price>
    </book>
</library>
"""

# 1. 解析 XML 並讀取根節點屬性
root = ET.fromstring(xml_data)
print("館別:", root.attrib["name"])

# 2. 走訪所有 book 節點
total_price = 0
for book in root.findall("book"):
    book_id = book.attrib["id"]
    title = book.find("title").text
    price = int(book.find("price").text)
    total_price += price
    print(f"[{book_id}] {title} - {price} 元")

print("書籍總價:", total_price)

# 3. 動態建立新 XML 節點
note = ET.Element("note", priority="high")
ET.SubElement(note, "msg").text = "定期備份"
print("新建 XML:", ET.tostring(note, encoding="unicode"))`,
      expectedOutput: `館別: 資訊館
[B01] Python 實戰手冊 - 580 元
[B02] 資料庫系統導論 - 620 元
書籍總價: 1200
新建 XML: <note priority="high"><msg>定期備份</msg></note>`,
      lineExplanations: [
        { line: "root = ET.fromstring(xml_data)", desc: "將 XML 字串解析為 ElementTree 根節點物件。" },
        { line: 'for book in root.findall("book"):', desc: "找出根節點底下所有標籤名稱為 book 的直接子元素。" },
        { line: 'price = int(book.find("price").text)', desc: "XML 節點內的 text 皆為字串，計算前須轉型為 int。" },
        { line: 'ET.tostring(note, encoding="unicode")', desc: "將 Element 物件序列化為 Python 字串（未指定 encoding 時預設回傳 bytes）。" }
      ],
      commonMistakes: [
        {
          error: "直接對可能找不到的 find() 結果存取 .text",
          why: "若 XML 中缺少該標籤，`find()` 會回傳 `None`，存取 `None.text` 會觸發 `AttributeError`。",
          fix: "先以 `elem = book.find('price')` 檢查 `if elem is not None:`，或使用 `book.findtext('price', default='0')`。"
        },
        {
          error: "呼叫 ET.tostring(root) 忘記加上 encoding='unicode'",
          why: "預設輸出為 `bytes` 型態（會帶有 `b'...'` 且中文以跳脫字元呈現）。",
          fix: "需要字串時指定 `encoding='unicode'`。"
        }
      ],
      basicPractice: {
        question: "使用 `ET.fromstring('<sensor id=\"T1\"><value>26.5</value></sensor>')` 解析字串，並印出 `id` 屬性與 `value` 內容。",
        hint: "分別存取 `root.attrib['id']` 與 `root.findtext('value')`。",
        solution: `import xml.etree.ElementTree as ET
root = ET.fromstring('<sensor id="T1"><value>26.5</value></sensor>')
print(root.attrib["id"], root.findtext("value"))`
      },
      advancedChallenge: {
        question: "使用 `ET.Element` 建立 `<devices><device name=\"HMI-1\" status=\"OK\" /></devices>` 結構並以字串印出。",
        hint: "先建立 `devices = ET.Element('devices')`，再用 `ET.SubElement(devices, 'device', name='HMI-1', status='OK')`。",
        solution: `import xml.etree.ElementTree as ET
devices = ET.Element("devices")
ET.SubElement(devices, "device", name="HMI-1", status="OK")
print(ET.tostring(devices, encoding="unicode"))`
      }
    },

    "py-12-4": {
      id: "py-12-4",
      stageId: 112,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "12-4 使用套件Beautiful Soup 存取HTML",
      enTitle: "Parsing HTML with Beautiful Soup",
      difficulty: "中階",
      estTime: "20 分鐘",
      objectives: [
        "了解 Beautiful Soup（bs4）的安裝方式與 HTML 解析器選擇",
        "學會使用 find()、find_all() 與 select()（CSS 選擇器）定位網頁元素",
        "學會擷取標籤純文字（get_text）與超連結屬性（href）"
      ],
      syntax: `from bs4 import BeautifulSoup

soup = BeautifulSoup(html, "html.parser")
soup.find("h1").get_text(strip=True)
soup.find_all("a", class_="link")
soup.select("ul.news > li a")   # CSS 選擇器`,
      description: `當目標網站沒有提供 JSON API，只提供 HTML 網頁時，\`Beautiful Soup\`（套件名稱 \`beautifulsoup4\`，匯入名稱 \`bs4\`）是 Python 最受歡迎的網頁解析工具：

1. **安裝方式**：在本機終端機執行 \`pip install beautifulsoup4\`（若需更快的解析速度可加裝 \`lxml\`）。
2. **定位元素**：\`find()\` 傳回第一個符合條件的標籤，\`find_all()\` 傳回所有符合標籤的串列；熟悉前端開發者則可直接用 \`select()\` 撰寫 CSS 選擇器。
3. **擷取內容與屬性**：使用 \`.get_text(strip=True)\` 取得乾淨文字，使用 \`tag.get("href")\` 安全取得超連結網址或圖片 \`src\`。`,
      codeSnippet: `from bs4 import BeautifulSoup

html_doc = """
<html>
  <head><title>工控技術公告</title></head>
  <body>
    <h1 id="main-title">最新韌體與課程公告</h1>
    <ul class="news-list">
      <li><a class="item" href="https://example.com/1">Python 爬蟲實戰指南</a></li>
      <li><a class="item" href="https://example.com/2">SQLite 資料庫入門</a></li>
      <li><a class="item" href="https://example.com/3">YouBike 開放資料分析</a></li>
    </ul>
  </body>
</html>
"""

# 1. 建立 BeautifulSoup 解析物件
soup = BeautifulSoup(html_doc, "html.parser")

# 2. 取得網頁標題與指定 id 的主標題
print("網頁標題:", soup.title.string)
heading = soup.find("h1", id="main-title")
print("主標題:", heading.get_text(strip=True))

# 3. 使用 CSS 選擇器批次擷取公告名稱與連結
for idx, link in enumerate(soup.select("ul.news-list a.item"), start=1):
    title = link.get_text(strip=True)
    href = link.get("href")
    print(f"{idx}. {title} -> {href}")`,
      expectedOutput: `[本機環境執行結果範例（需安裝 beautifulsoup4）]
網頁標題: 工控技術公告
主標題: 最新韌體與課程公告
1. Python 爬蟲實戰指南 -> https://example.com/1
2. SQLite 資料庫入門 -> https://example.com/2
3. YouBike 開放資料分析 -> https://example.com/3`,
      lineExplanations: [
        { line: 'soup = BeautifulSoup(html_doc, "html.parser")', desc: "使用 Python 內建的 html.parser 建立 DOM 解析樹，無須額外安裝 C 語言解析庫。" },
        { line: 'soup.find("h1", id="main-title")', desc: "依標籤名稱與 id 屬性精準找出主標題節點。" },
        { line: 'soup.select("ul.news-list a.item")', desc: "使用 CSS 選擇器找出 ul.news-list 底下的所有 a.item 連結元素。" },
        { line: 'href = link.get("href")', desc: "以 .get() 安全讀取超連結屬性，若該標籤沒有 href 也不會拋出 KeyError。" }
      ],
      commonMistakes: [
        {
          error: "在 find_all() 中將 class 寫成關鍵字參數 class='item'",
          why: "`class` 是 Python 保留字，直接作為參數名稱會引發 `SyntaxError`。",
          fix: "改用帶底線的 `class_='item'`，或改用 CSS 選擇器 `soup.select('.item')`。"
        },
        {
          error: "套件安裝名稱誤打為 pip install bs4 或匯入成 import beautifulsoup4",
          why: "PyPI 官方套件名為 `beautifulsoup4`，而程式碼中的匯入模組名稱為 `bs4`。",
          fix: "安裝指令用 `pip install beautifulsoup4`，程式內用 `from bs4 import BeautifulSoup`。"
        }
      ],
      basicPractice: {
        question: "延續上方範例，改用 `soup.find_all('a', class_='item')` 印出所有公告的文字串列。",
        hint: "使用串列生成式 `[a.get_text(strip=True) for a in soup.find_all('a', class_='item')]`。",
        solution: `titles = [a.get_text(strip=True) for a in soup.find_all("a", class_="item")]
print(titles)`
      },
      advancedChallenge: {
        question: "結合 `requests` 與 `BeautifulSoup`，撰寫函式 `get_page_title(url)` 擷取指定網頁的 `<title>` 文字，若網頁無 title 則回傳 `'無標題'`。",
        hint: "取得 `res.text` 後建立 `soup`，檢查 `soup.title` 是否為 `None`。",
        solution: `import requests
from bs4 import BeautifulSoup

def get_page_title(url):
    res = requests.get(url, timeout=10)
    res.raise_for_status()
    soup = BeautifulSoup(res.text, "html.parser")
    return soup.title.get_text(strip=True) if soup.title else "無標題"`
      }
    },

    // -------------------------------------------------------------------------
    // CH13 關聯式資料庫
    // -------------------------------------------------------------------------
    "py-13-1": {
      id: "py-13-1",
      stageId: 113,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "13-1 關聯式資料庫概論",
      enTitle: "Introduction to Relational Databases",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "理解關聯式資料庫（RDBMS）的資料表、欄位（Column）與紀錄（Row）架構",
        "掌握主鍵（Primary Key）與外來鍵（Foreign Key）的關聯設計概念",
        "了解一對多關聯與資料正規化（Normalization）如何避免資料重複"
      ],
      syntax: `-- 資料表關聯示意（一對多）
-- departments (id PK, name)
-- employees   (id PK, name, dept_id FK -> departments.id)`,
      description: `關聯式資料庫（Relational Database Management System, RDBMS，如 SQLite、MySQL、PostgreSQL）將資料整理成彼此關聯的二維「資料表（Table）」，大幅提升查詢效率與資料一致性：

1. **核心組成**：每個資料表由**欄位（Column，定義資料型態）**與**資料列（Row，代表一筆紀錄）**組成。
2. **主鍵（Primary Key, PK）**：唯一識別資料表中每一筆紀錄的欄位，不可重複且不可為 NULL（例如員工編號 \`emp_id\`）。
3. **外來鍵（Foreign Key, FK）**：指向另一張資料表主鍵的欄位，用來建立表與表之間的關聯（例如員工表的 \`dept_id\` 對應部門表的 \`id\`）。
4. **正規化（Normalization）**：將重複出現的資訊拆分為獨立資料表，避免更新異常並確保資料正確性。`,
      codeSnippet: `# 以 Python 資料結構模擬「部門」與「員工」的一對多關聯設計
departments = [
    {"dept_id": 10, "dept_name": "自動化研發部"},
    {"dept_id": 20, "dept_name": "產品驗證部"},
]

employees = [
    {"emp_id": 101, "name": "陳小明", "dept_id": 10},
    {"emp_id": 102, "name": "林美玲", "dept_id": 20},
    {"emp_id": 103, "name": "張志偉", "dept_id": 10},
]

# 建立主鍵索引表（模擬 Primary Key 查找）
dept_lookup = {d["dept_id"]: d["dept_name"] for d in departments}

# 透過外來鍵 dept_id 進行關聯查詢（模擬 SQL JOIN）
print("員工編號 | 姓名   | 所屬部門")
print("-" * 30)
for emp in employees:
    dept_name = dept_lookup.get(emp["dept_id"], "未分配")
    print(f"{emp['emp_id']:<8} | {emp['name']} | {dept_name}")`,
      expectedOutput: `[概念模擬執行結果]
員工編號 | 姓名   | 所屬部門
------------------------------
101      | 陳小明 | 自動化研發部
102      | 林美玲 | 產品驗證部
103      | 張志偉 | 自動化研發部`,
      lineExplanations: [
        { line: '{"dept_id": 10, "dept_name": "自動化研發部"}', desc: "部門資料表以 dept_id 作為主鍵，集中管理部門名稱。" },
        { line: '{"emp_id": 101, "name": "陳小明", "dept_id": 10}', desc: "員工資料表僅存放外來鍵 dept_id，避免重複儲存長字串部門名稱。" },
        { line: 'dept_lookup = {d["dept_id"]: d["dept_name"] for d in departments}', desc: "建立主鍵對照表，對應資料庫透過索引快速關聯的機制。" }
      ],
      commonMistakes: [
        {
          error: "把所有資訊塞進單一張大表格（未做正規化）",
          why: "若部門名稱改名，必須修改成千上萬筆員工紀錄，極易產生資料不一致。",
          fix: "將獨立實體拆成各自資料表，並以主鍵與外來鍵連結。"
        },
        {
          error: "使用可能變動的欄位（如手機號碼或姓名）當作主鍵",
          why: "人員改名或換號碼會連動影響所有參照此主鍵的外來鍵資料表。",
          fix: "使用無業務意義的自動遞增整數 ID 或 UUID 作為代理主鍵。"
        }
      ],
      basicPractice: {
        question: "在 `employees` 串列中新增一筆外來鍵 `dept_id: 20` 的員工資料，並確認關聯查詢能正確顯示「產品驗證部」。",
        hint: "新增 `{'emp_id': 104, 'name': '王大華', 'dept_id': 20}`。",
        solution: `employees.append({"emp_id": 104, "name": "王大華", "dept_id": 20})`
      },
      advancedChallenge: {
        question: "設計一個「訂單（orders）」與「訂單明細（order_items）」的資料表欄位清單，標示出各自的主鍵（PK）與外來鍵（FK）。",
        hint: "`order_items` 應包含指向 `orders.order_id` 的外來鍵。",
        solution: `# orders: order_id (PK), customer_name, created_at
# order_items: item_id (PK), order_id (FK -> orders.order_id), product_name, qty, unit_price`
      }
    },

    "py-13-2": {
      id: "py-13-2",
      stageId: 113,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "13-2 SQL 語法",
      enTitle: "Essential SQL Syntax (DDL & DML / CRUD)",
      difficulty: "中階",
      estTime: "20 分鐘",
      objectives: [
        "掌握資料定義語言（DDL）的 CREATE TABLE 建表語法與常見型別",
        "熟悉資料操作語言（DML）的 CRUD 四大指令：INSERT、SELECT、UPDATE、DELETE",
        "學會使用 WHERE、ORDER BY、LIMIT 與參數化佔位符防止 SQL 注入"
      ],
      syntax: `CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
INSERT INTO products (name, price) VALUES (?, ?);
SELECT name, price FROM products WHERE price >= 500 ORDER BY price DESC;
UPDATE products SET price = ? WHERE id = ?;
DELETE FROM products WHERE id = ?;`,
      description: `SQL（Structured Query Language，結構化查詢語言）是操作所有關聯式資料庫的共通語言，最核心的語法可分為建表（DDL）與資料增刪改查（CRUD）：

1. **建立資料表（CREATE TABLE）**：定義資料表名稱、各欄位名稱、型別（\`INTEGER\`、\`TEXT\`、\`REAL\`）以及約束（\`PRIMARY KEY\`、\`NOT NULL\`）。
2. **新增資料（INSERT INTO）**：將新紀錄寫入指定欄位。
3. **查詢資料（SELECT）**：搭配 \`WHERE\` 篩選條件、\`ORDER BY\` 排序與 \`LIMIT\` 限制回傳筆數。
4. **更新與刪除（UPDATE / DELETE）**：務必加上 \`WHERE\` 條件限定影響範圍；在 Python 中傳入變數時應一律使用參數化查詢（\`?\` 或 \`%s\`），嚴禁直接用字串拼接 SQL。`,
      codeSnippet: `# 以 Python 整理標準 SQL CRUD 語法範本（可搭配 sqlite3 或 MySQL 驅動執行）
SQL_CREATE = """
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL
);
"""

SQL_INSERT = "INSERT INTO products (name, category, price) VALUES (?, ?, ?);"

SQL_SELECT = """
SELECT id, name, price
FROM products
WHERE category = ? AND price >= ?
ORDER BY price DESC
LIMIT 5;
"""

SQL_UPDATE = "UPDATE products SET price = ? WHERE name = ?;"

SQL_DELETE = "DELETE FROM products WHERE id = ?;"

for label, sql in [
    ("建表 DDL", SQL_CREATE),
    ("新增 INSERT", SQL_INSERT),
    ("查詢 SELECT", SQL_SELECT),
    ("更新 UPDATE", SQL_UPDATE),
    ("刪除 DELETE", SQL_DELETE),
]:
    print(f"=== {label} ===")
    print(sql.strip())`,
      expectedOutput: `[SQL 語法範本輸出]
=== 建表 DDL ===
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL
);
=== 新增 INSERT ===
INSERT INTO products (name, category, price) VALUES (?, ?, ?);
=== 查詢 SELECT ===
SELECT id, name, price
FROM products
WHERE category = ? AND price >= ?
ORDER BY price DESC
LIMIT 5;
=== 更新 UPDATE ===
UPDATE products SET price = ? WHERE name = ?;
=== 刪除 DELETE ===
DELETE FROM products WHERE id = ?;`,
      lineExplanations: [
        { line: "CREATE TABLE IF NOT EXISTS products (...)", desc: "僅在資料表尚未存在時建立，避免重複執行腳本時發生錯誤。" },
        { line: "WHERE category = ? AND price >= ?", desc: "使用問號佔位符傳遞篩選條件，能有效防止 SQL Injection 攻擊。" },
        { line: "ORDER BY price DESC LIMIT 5", desc: "依價格由高到低（DESC）排序，並只取前 5 筆資料。" },
        { line: "UPDATE products SET price = ? WHERE name = ?", desc: "透過 WHERE 精準鎖定要更新價格的商品。" }
      ],
      commonMistakes: [
        {
          error: "執行 UPDATE 或 DELETE 時忘記加上 WHERE 條件",
          why: "少了 `WHERE` 會導致整張資料表的所有紀錄被全部修改或清空，造成嚴重資料遺失。",
          fix: "下達修改或刪除指令前，先用相同的 `WHERE` 條件執行 `SELECT` 確認受影響的資料筆數。"
        },
        {
          error: "使用 f-string 直接把使用者輸入拼進 SQL 指令",
          why: "容易遭到 SQL 注入（SQL Injection）攻擊，且特殊字元（如單引號）會導致語法錯誤。",
          fix: "一律使用資料庫驅動提供的參數化佔位符（SQLite 用 `?`，PyMySQL 用 `%s`）。"
        }
      ],
      basicPractice: {
        question: "寫出一段 SQL `SELECT` 語句，從 `products` 表查詢所有 `price < 300` 的商品名稱，並依 `price` 由低到高（ASC）排序。",
        hint: "使用 `WHERE price < 300 ORDER BY price ASC`。",
        solution: `sql = "SELECT name, price FROM products WHERE price < 300 ORDER BY price ASC;"`
      },
      advancedChallenge: {
        question: "寫出一段 SQL `GROUP BY` 聚合查詢，計算 `products` 表中每個 `category` 的商品數量與平均價格。",
        hint: "使用 `COUNT(*)` 與 `AVG(price)` 搭配 `GROUP BY category`。",
        solution: `sql = """
SELECT category, COUNT(*) AS item_count, AVG(price) AS avg_price
FROM products
GROUP BY category;
"""`
      }
    },

    "py-13-3": {
      id: "py-13-3",
      stageId: 113,
      categoryId: "python-complete",
      title: "13-3 存取SQLite",
      enTitle: "Accessing SQLite with sqlite3",
      difficulty: "中階",
      estTime: "20 分鐘",
      objectives: [
        "了解 SQLite 輕量無伺服器資料庫的特性與標準庫 sqlite3 的操作流程",
        "學會使用 sqlite3.connect(':memory:') 建立連線、執行建表與批次寫入",
        "掌握參數化查詢、commit() 交易提交與 fetchall() 讀取結果"
      ],
      syntax: `import sqlite3

conn = sqlite3.connect(":memory:")   # 或 "app.db"
cur = conn.cursor()
cur.execute("CREATE TABLE ...", ())
cur.executemany("INSERT INTO ... VALUES (?, ?)", rows)
conn.commit()
rows = cur.fetchall()
conn.close()`,
      description: `SQLite 是內建於 Python 標準函式庫（\`sqlite3\`）的嵌入式關聯式資料庫，不需要安裝或啟動額外的資料庫伺服器，整個資料庫即為單一檔案（或純記憶體 \`:memory:\`），非常適合本機工具、測試與中小型資料儲存：

1. **連線與游標（Connection & Cursor）**：呼叫 \`sqlite3.connect()\` 建立連線，傳入 \`":memory:"\` 可在記憶體中建立高速暫存資料庫。
2. **執行與批次寫入**：\`cur.execute()\` 執行單筆 SQL，\`cur.executemany()\` 可一次批次寫入多筆 tuple 資料。
3. **交易與關閉**：新增、更新、刪除後必須呼叫 \`conn.commit()\` 提交變更（或使用 \`with conn:\` 自動提交），最後呼叫 \`conn.close()\` 釋放資源。`,
      codeSnippet: `import sqlite3

# 1. 建立記憶體 SQLite 資料庫連線
conn = sqlite3.connect(":memory:")
cur = conn.cursor()

# 2. 建立資料表
cur.execute("""
CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    score INTEGER NOT NULL
)
""")

# 3. 批次新增多筆資料（參數化查詢）
sample_data = [
    ("林小華", 88),
    ("陳大明", 95),
    ("張雅婷", 76),
]
cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)", sample_data)
conn.commit()

# 4. 更新資料
cur.execute("UPDATE students SET score = ? WHERE name = ?", (82, "張雅婷"))
conn.commit()

# 5. 條件查詢並依成績由高到低排序
cur.execute("SELECT id, name, score FROM students WHERE score >= ? ORDER BY score DESC", (80,))
rows = cur.fetchall()

print("80 分以上名單:")
for sid, name, score in rows:
    print(f"#{sid} {name}: {score} 分")

conn.close()`,
      expectedOutput: `80 分以上名單:
#2 陳大明: 95 分
#1 林小華: 88 分
#3 張雅婷: 82 分`,
      lineExplanations: [
        { line: 'conn = sqlite3.connect(":memory:")', desc: "在記憶體中建立臨時 SQLite 資料庫，程式結束後自動釋放，無需寫入磁碟。" },
        { line: 'cur.executemany("INSERT INTO students (name, score) VALUES (?, ?)", sample_data)', desc: "使用佔位符 ? 批次寫入多筆學生紀錄，兼顧效能與安全性。" },
        { line: "conn.commit()", desc: "將 INSERT 與 UPDATE 的交易正式提交寫入資料庫。" },
        { line: 'cur.execute("SELECT ... WHERE score >= ? ...", (80,))', desc: "注意單一參數 tuple 必須加上尾隨逗號 (80,)，否則會被視為一般整數。" }
      ],
      commonMistakes: [
        {
          error: "單一參數傳入 (80) 而漏寫逗號",
          why: "在 Python 中 `(80)` 只是括號包起來的整數而非 tuple，`cur.execute()` 會拋出 `ValueError` 或 `ProgrammingError`。",
          fix: "單一參數務必寫成 `(80,)` 或使用串列 `[80]`。"
        },
        {
          error: "新增或修改實體 .db 檔後忘記呼叫 conn.commit()",
          why: "未提交的交易在程式關閉連線時會自動回滾（Rollback），導致資料沒有真正寫入檔案。",
          fix: "變更資料後呼叫 `conn.commit()`，或使用 `with sqlite3.connect('app.db') as conn:` 自動管理交易。"
        }
      ],
      basicPractice: {
        question: "在 `sqlite3` 記憶體資料庫中建立 `items(name TEXT, qty INTEGER)`，寫入 `('螺絲', 50)` 後以 `fetchone()` 查詢並印出結果。",
        hint: "執行 `SELECT name, qty FROM items` 後呼叫 `cur.fetchone()`。",
        solution: `import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("CREATE TABLE items (name TEXT, qty INTEGER)")
cur.execute("INSERT INTO items VALUES (?, ?)", ("螺絲", 50))
conn.commit()
cur.execute("SELECT name, qty FROM items")
print(cur.fetchone())
conn.close()`
      },
      advancedChallenge: {
        question: "設定 `conn.row_factory = sqlite3.Row`，讓查詢結果可以透過欄位名稱（如 `row['name']`）存取，並計算所有學生的平均分數。",
        hint: "將 `conn.row_factory = sqlite3.Row` 設於建立游標之前，再查詢 `SELECT AVG(score) AS avg_score FROM students`。",
        solution: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.execute("CREATE TABLE students (name TEXT, score INTEGER)")
cur.executemany("INSERT INTO students VALUES (?, ?)", [("A", 80), ("B", 90)])
cur.execute("SELECT AVG(score) AS avg_score FROM students")
row = cur.fetchone()
print("平均分數:", row["avg_score"])
conn.close()`
      }
    },

    "py-13-4": {
      id: "py-13-4",
      stageId: 113,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "13-4 Mysql資料庫",
      enTitle: "MySQL Database Architecture & Setup",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "了解 MySQL 主從架構（Client-Server）與 SQLite 的實務差異",
        "認識 MySQL 連線參數（主機、埠號 3306、帳號、密碼、字元集 utf8mb4）",
        "學會使用標準 SQL 建立 MySQL 資料庫、資料表與專用權限帳號"
      ],
      syntax: `-- MySQL 建庫與建表常用指令
CREATE DATABASE IF NOT EXISTS youbike_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE youbike_db;
CREATE TABLE stations (
  sno VARCHAR(20) PRIMARY KEY,
  sna VARCHAR(100) NOT NULL,
  tot INT NOT NULL
);`,
      description: `當專案需要多人同時連線、高併發寫入或跨主機存取資料時，就會使用像 **MySQL**（或相容的 MariaDB）這樣的伺服器型關聯式資料庫：

1. **主從架構（Client-Server）**：MySQL 以背景服務（預設監聽 TCP Port \`3306\`）持續運行，Python 程式透過網路協定驗證帳號密碼後存取資料。
2. **字元集設定（utf8mb4）**：建立資料庫與連線時務必使用 \`utf8mb4\`，才能完整儲存繁體中文、生僻字與 Emoji。
3. **連線參數管理**：實務上應透過環境變數讀取主機、帳號與密碼，避免將機密密碼硬編碼在原始碼中。`,
      codeSnippet: `import os

# MySQL 連線組態範例（實務上由環境變數讀取敏感密碼）
MYSQL_CONFIG = {
    "host": os.environ.get("MYSQL_HOST", "127.0.0.1"),
    "port": int(os.environ.get("MYSQL_PORT", "3306")),
    "user": os.environ.get("MYSQL_USER", "py_user"),
    "password": os.environ.get("MYSQL_PASSWORD", "your_password"),
    "database": os.environ.get("MYSQL_DB", "youbike_db"),
    "charset": "utf8mb4",
}

INIT_SQL = """
CREATE DATABASE IF NOT EXISTS youbike_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE youbike_db;

CREATE TABLE IF NOT EXISTS youbike_stations (
    sno VARCHAR(20) PRIMARY KEY,
    sna VARCHAR(100) NOT NULL,
    sarea VARCHAR(50) NOT NULL,
    total INT NOT NULL,
    available_rent_bikes INT NOT NULL,
    available_return_bikes INT NOT NULL,
    updated_at DATETIME NOT NULL
);
"""

print("MySQL 連線目標:", f"{MYSQL_CONFIG['host']}:{MYSQL_CONFIG['port']}/{MYSQL_CONFIG['database']}")
print("字元集:", MYSQL_CONFIG["charset"])
print("初始化 SQL 預覽:\\n" + INIT_SQL.strip())`,
      expectedOutput: `[本機 MySQL 環境設定預覽]
MySQL 連線目標: 127.0.0.1:3306/youbike_db
字元集: utf8mb4
初始化 SQL 預覽:
CREATE DATABASE IF NOT EXISTS youbike_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
...`,
      lineExplanations: [
        { line: 'os.environ.get("MYSQL_PASSWORD", "your_password")', desc: "優先從系統環境變數讀取資料庫密碼，降低密碼外洩風險。" },
        { line: '"port": int(os.environ.get("MYSQL_PORT", "3306"))', desc: "MySQL 預設通訊埠為 3306，並轉為整數供驅動程式使用。" },
        { line: "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci", desc: "設定完整 UTF-8 編碼與排序規則，確保中文站名正確儲存。" }
      ],
      commonMistakes: [
        {
          error: "沿用舊版 utf8 編碼而非 utf8mb4",
          why: "MySQL 的 `utf8` 實際上僅支援最多 3 位元組（utf8mb3），遇到部分中文字或符號會寫入失敗。",
          fix: "建庫、建表與連線設定一律指定 `utf8mb4`。"
        },
        {
          error: "直接以 root 帳號部署應用程式連線",
          why: "root 具備最高系統權限，一旦應用程式存在漏洞會放大資安風險。",
          fix: "在 MySQL 中為專案建立專屬帳號，僅授予該資料庫所需的讀寫權限。"
        }
      ],
      basicPractice: {
        question: "寫出建立 `sensor_logs` 資料表的 MySQL DDL，包含自動遞增 `id`、`device_name VARCHAR(50)` 與 `value FLOAT`。",
        hint: "在 MySQL 中自動遞增關鍵字為 `AUTO_INCREMENT`。",
        solution: `sql = """
CREATE TABLE IF NOT EXISTS sensor_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_name VARCHAR(50) NOT NULL,
    value FLOAT NOT NULL
);
"""`
      },
      advancedChallenge: {
        question: "撰寫一段函式 `build_mysql_uri(cfg)`，將 `MYSQL_CONFIG` 字典組合成 SQLAlchemy 使用的連線字串 `mysql+pymysql://user:pass@host:port/db?charset=utf8mb4`。",
        hint: "使用 f-string 讀取字典內各欄位並拼接查詢參數 `charset`。",
        solution: `def build_mysql_uri(cfg):
    return (
        f"mysql+pymysql://{cfg['user']}:{cfg['password']}"
        f"@{cfg['host']}:{cfg['port']}/{cfg['database']}"
        f"?charset={cfg['charset']}"
    )`
      }
    },

    "py-13-5": {
      id: "py-13-5",
      stageId: 113,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "13-5 使用SQLAlchemy與PyMySql存取Mysql",
      enTitle: "Connecting to MySQL with PyMySQL & SQLAlchemy",
      difficulty: "進階",
      estTime: "22 分鐘",
      objectives: [
        "學會使用 PyMySQL 驅動程式直接執行參數化 SQL 讀寫 MySQL",
        "理解 SQLAlchemy Engine、連線池（Connection Pool）與 text() 參數綁定",
        "學會使用 SQLAlchemy ORM 將資料表映射為 Python 類別進行操作"
      ],
      syntax: `# 安裝：pip install pymysql sqlalchemy
import pymysql
from sqlalchemy import create_engine, text

engine = create_engine("mysql+pymysql://user:pw@127.0.0.1:3306/db?charset=utf8mb4")
with engine.begin() as conn:
    conn.execute(text("INSERT INTO ... VALUES (:name)"), {"name": "範例"})`,
      description: `在 Python 中連線 MySQL 最常見的組合是底層驅動 **PyMySQL** 搭配上層工具 **SQLAlchemy**：

1. **PyMySQL（純 Python 驅動）**：遵循 Python DB-API 2.0 規範，使用 \`%s\` 作為參數佔位符，透過 \`DictCursor\` 可直接取得字典格式的查詢結果。
2. **SQLAlchemy Core（Engine + 連線池）**：以 \`mysql+pymysql://...\` 連線字串建立 \`Engine\`，內建連線池管理並透過 \`text()\` 搭配 \`:param\` 具名參數安全執行 SQL。
3. **SQLAlchemy ORM**：將資料表對應為 Python 類別，讓開發者能以物件導向方式新增與查詢資料，且未來更換資料庫引擎（如 SQLite 換 MySQL）幾乎不需重寫業務邏輯。`,
      codeSnippet: `import pymysql
from sqlalchemy import create_engine, text

DB_URI = "mysql+pymysql://py_user:your_password@127.0.0.1:3306/youbike_db?charset=utf8mb4"


def query_with_pymysql():
    """方式一：使用 PyMySQL 直接查詢"""
    conn = pymysql.connect(
        host="127.0.0.1",
        port=3306,
        user="py_user",
        password="your_password",
        database="youbike_db",
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
    )
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT sno, sna, available_rent_bikes FROM youbike_stations LIMIT %s", (3,))
            for row in cur.fetchall():
                print("[PyMySQL]", row)
    finally:
        conn.close()


def upsert_with_sqlalchemy():
    """方式二：使用 SQLAlchemy Engine + 參數化交易"""
    engine = create_engine(DB_URI, pool_pre_ping=True)
    sql = text("""
        INSERT INTO youbike_stations (sno, sna, sarea, total, available_rent_bikes, available_return_bikes, updated_at)
        VALUES (:sno, :sna, :sarea, :total, :rent, :ret, NOW())
        ON DUPLICATE KEY UPDATE
            available_rent_bikes = VALUES(available_rent_bikes),
            available_return_bikes = VALUES(available_return_bikes),
            updated_at = NOW()
    """)
    sample = {
        "sno": "500101001",
        "sna": "捷運科技大樓站",
        "sarea": "大安區",
        "total": 28,
        "rent": 14,
        "ret": 14,
    }
    with engine.begin() as conn:
        conn.execute(sql, sample)
    print("[SQLAlchemy] 寫入或更新完成")


if __name__ == "__main__":
    upsert_with_sqlalchemy()
    query_with_pymysql()`,
      expectedOutput: `[本機 MySQL 服務啟動後執行結果範例]
[SQLAlchemy] 寫入或更新完成
[PyMySQL] {'sno': '500101001', 'sna': '捷運科技大樓站', 'available_rent_bikes': 14}`,
      lineExplanations: [
        { line: "cursorclass=pymysql.cursors.DictCursor", desc: "讓 PyMySQL 查詢回傳的每一列皆為 dict，方便直接以欄位名稱取值。" },
        { line: "engine = create_engine(DB_URI, pool_pre_ping=True)", desc: "建立 SQLAlchemy 引擎並開啟 pool_pre_ping，自動偵測並重連已斷開的閒置連線。" },
        { line: "with engine.begin() as conn:", desc: "開啟交易區塊，區塊正常結束時自動 commit，發生例外時自動 rollback。" },
        { line: "ON DUPLICATE KEY UPDATE ...", desc: "MySQL 專用的 Upsert 語法：若主鍵已存在則更新車輛數，避免重複主鍵錯誤。" }
      ],
      commonMistakes: [
        {
          error: "在 SQLAlchemy 2.0 中直接將純字串傳給 conn.execute()",
          why: "SQLAlchemy 2.0 要求原生 SQL 字串必須以 `text(...)` 包裝，否則會引發 `ObjectNotExecutableError`。",
          fix: "匯入 `from sqlalchemy import text` 並改寫為 `conn.execute(text('SELECT ...'))`。"
        },
        {
          error: "忘記安裝 pymysql 就使用 mysql+pymysql:// 連線字串",
          why: "SQLAlchemy 本身不包含資料庫底層驅動，缺少 `pymysql` 會觸發 `ModuleNotFoundError`。",
          fix: "在虛擬環境中同時安裝 `pip install sqlalchemy pymysql`。"
        }
      ],
      basicPractice: {
        question: "使用 SQLAlchemy `engine.connect()` 執行 `SELECT COUNT(*) FROM youbike_stations`，並用 `scalar()` 取得單一總筆數。",
        hint: "呼叫 `conn.execute(text('SELECT COUNT(*) FROM youbike_stations')).scalar()`。",
        solution: `with engine.connect() as conn:
    total = conn.execute(text("SELECT COUNT(*) FROM youbike_stations")).scalar()
    print("站點總數:", total)`
      },
      advancedChallenge: {
        question: "將 `upsert_with_sqlalchemy()` 改寫為可接收多筆站點字典的串列 `records`，並透過 `conn.execute(sql, records)` 一次批次寫入。",
        hint: "SQLAlchemy 的 `conn.execute(sql, list_of_dicts)` 會自動以 executemany 批次執行。",
        solution: `def bulk_upsert(engine, sql, records):
    with engine.begin() as conn:
        conn.execute(sql, records)
    print(f"已批次處理 {len(records)} 筆站點資料")`
      }
    },

    // -------------------------------------------------------------------------
    // CH14 第三方模組
    // -------------------------------------------------------------------------
    "py-14-1": {
      id: "py-14-1",
      stageId: 114,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "14-1 推薦的第三方模組",
      enTitle: "Recommended Third-Party Python Packages & pip",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "認識 PyPI 套件生態系與各領域主流第三方模組（網路、資料、視覺化、介面）",
        "學會使用 venv 建立獨立虛擬環境，避免不同專案套件版本衝突",
        "掌握 pip install、pip list 與 requirements.txt 匯出匯入流程"
      ],
      syntax: `# 建立並啟用虛擬環境（Windows PowerShell）
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1

# 安裝與匯出套件清單
pip install requests pillow numpy matplotlib jieba
pip freeze > requirements.txt
pip install -r requirements.txt`,
      description: `Python 之所以在資料科學、自動化與後端開發領域極受歡迎，關鍵在於 PyPI（Python Package Index）上超過數十萬個高品質第三方模組：

1. **網路與爬蟲**：\`requests\`（HTTP 請求）、\`beautifulsoup4\`（HTML 解析）、\`httpx\`（非同步 HTTP）。
2. **資料分析與視覺化**：\`numpy\`（數值陣列）、\`pandas\`（表格分析）、\`matplotlib\`（圖表繪製）。
3. **影像與中文處理**：\`Pillow\`（圖片縮放、濾鏡、浮水印）、\`jieba\`（中文斷詞）。
4. **環境管理最佳實務**：每個專案都應建立獨立的 \`venv\` 虛擬環境，並透過 \`requirements.txt\` 鎖定套件版本，方便團隊成員或伺服器一鍵還原環境。`,
      codeSnippet: `import importlib.metadata

# 檢查本機環境中常用第三方套件的安裝狀態與版本
recommended_packages = [
    ("requests", "HTTP 請求與 API 存取"),
    ("beautifulsoup4", "HTML / XML 網頁解析"),
    ("Pillow", "圖片縮放、裁切與格式轉換"),
    ("numpy", "高效能多維陣列與數值計算"),
    ("matplotlib", "資料視覺化與圖表繪製"),
    ("jieba", "中文斷詞與關鍵字分析"),
    ("SQLAlchemy", "關聯式資料庫與 ORM 工具"),
]

print(f"{'套件名稱':<16} | {'狀態/版本':<12} | 用途說明")
print("-" * 62)
for pkg, purpose in recommended_packages:
    try:
        ver = importlib.metadata.version(pkg)
        status = f"v{ver}"
    except importlib.metadata.PackageNotFoundError:
        status = "未安裝"
    print(f"{pkg:<16} | {status:<12} | {purpose}")`,
      expectedOutput: `[本機環境執行結果範例]
套件名稱             | 狀態/版本        | 用途說明
--------------------------------------------------------------
requests         | v2.32.3      | HTTP 請求與 API 存取
beautifulsoup4   | v4.12.3      | HTML / XML 網頁解析
Pillow           | v10.4.0      | 圖片縮放、裁切與格式轉換
numpy            | v2.1.1       | 高效能多維陣列與數值計算
matplotlib       | v3.9.2       | 資料視覺化與圖表繪製
jieba            | 未安裝          | 中文斷詞與關鍵字分析
SQLAlchemy       | v2.0.35      | 關聯式資料庫與 ORM 工具`,
      lineExplanations: [
        { line: "import importlib.metadata", desc: "Python 3.8+ 內建的標準模組，可在程式中查詢已安裝套件的版本與中繼資料。" },
        { line: "ver = importlib.metadata.version(pkg)", desc: "依據 PyPI 發行名稱查詢該套件目前安裝的版本號。" },
        { line: "except importlib.metadata.PackageNotFoundError:", desc: "當本機尚未安裝該套件時攔截例外並標示為「未安裝」。" }
      ],
      commonMistakes: [
        {
          error: "所有專案共用系統全域 Python 直接 pip install",
          why: "不同專案可能相依於不相容的套件版本，容易造成舊專案突然無法執行。",
          fix: "為每個專案建立獨立虛擬環境 `python -m venv .venv`，啟用後再安裝套件。"
        },
        {
          error: "將 .venv 虛擬環境資料夾提交到 Git 版本控制",
          why: "虛擬環境包含大量二進位檔且與作業系統相依，會讓儲存庫肥大且無法跨平台共用。",
          fix: "將 `.venv/` 加入 `.gitignore`，僅提交 `requirements.txt`。"
        }
      ],
      basicPractice: {
        question: "寫出在終端機一次安裝 `requests`、`Pillow` 與 `jieba` 並將版本清單輸出至 `requirements.txt` 的指令。",
        hint: "使用 `pip install` 與 `pip freeze > requirements.txt`。",
        solution: `# 終端機指令
pip install requests Pillow jieba
pip freeze > requirements.txt`
      },
      advancedChallenge: {
        question: "修改上方 Python 腳本，把所有「未安裝」的套件收集成串列，並在最後印出一行可直接複製執行的 `pip install ...` 指令。",
        hint: "建立 `missing = []`，遇到 `PackageNotFoundError` 時加入 `pkg`，最後用 `' '.join(missing)` 組合。",
        solution: `import importlib.metadata

pkgs = ["requests", "Pillow", "numpy", "jieba"]
missing = []
for pkg in pkgs:
    try:
        importlib.metadata.version(pkg)
    except importlib.metadata.PackageNotFoundError:
        missing.append(pkg)

if missing:
    print("建議執行:", "pip install " + " ".join(missing))`
      }
    },

    "py-14-2": {
      id: "py-14-2",
      stageId: 114,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "14-2 圖片處理",
      enTitle: "Image Processing with Pillow (PIL)",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "認識 Pillow（PIL）套件的安裝方式與 Image 物件核心屬性",
        "學會開啟、建立、縮放（thumbnail / resize）、旋轉與裁切圖片",
        "學會套用濾鏡、轉換灰階並另存為不同圖片格式（PNG / JPEG）"
      ],
      syntax: `# 安裝：pip install Pillow
from PIL import Image, ImageFilter

with Image.open("photo.jpg") as img:
    print(img.size, img.format, img.mode)
    img.thumbnail((800, 800))
    gray = img.convert("L")
    gray.save("photo_gray.png")`,
      description: `**Pillow**（Python Imaging Library 的現代維護分支，匯入名稱為 \`PIL\`）是 Python 最常用的 2D 影像處理套件，適合批次產生縮圖、格式轉換、加浮水印與簡易修圖：

1. **讀取屬性**：使用 \`Image.open()\` 載入圖片後，可取得 \`.size\`（寬、高像素）、\`.format\`（格式）與 \`.mode\`（色彩模式如 \`RGB\`、\`RGBA\`、\`L\` 灰階）。
2. **縮放與裁切**：\`resize((w, h))\` 強制調整至指定尺寸；\`thumbnail((max_w, max_h))\` 則會**等比例縮放**避免圖片變形；\`crop((left, top, right, bottom))\` 可裁切指定矩形區域。
3. **濾鏡與繪圖**：搭配 \`ImageFilter\` 可套用模糊（\`BLUR\`）或銳化（\`SHARPEN\`），搭配 \`ImageDraw\` 可在圖片上繪製圖形或文字標籤。`,
      codeSnippet: `from PIL import Image, ImageDraw, ImageFilter

# 1. 建立一張 400x240 的底圖（無需事先準備外部圖檔即可測試）
canvas = Image.new("RGB", (400, 240), color=(30, 58, 138))
draw = ImageDraw.Draw(canvas)
draw.rectangle([40, 40, 360, 200], outline=(255, 255, 255), width=4)
draw.text((115, 110), "Python Pillow Demo", fill=(255, 230, 128))
canvas.save("demo_card.png")

# 2. 開啟圖片並進行等比例縮放、灰階與濾鏡處理
with Image.open("demo_card.png") as img:
    print("原始尺寸:", img.size, "格式:", img.format, "色彩模式:", img.mode)

    # 等比例縮小至 200x200 範圍內
    thumb = img.copy()
    thumb.thumbnail((200, 200))
    thumb.save("demo_thumb.png")
    print("縮圖尺寸:", thumb.size)

    # 轉為灰階並套用高斯模糊
    blurred_gray = img.convert("L").filter(ImageFilter.GaussianBlur(radius=2))
    blurred_gray.save("demo_gray_blur.jpg")
    print("已輸出 demo_thumb.png 與 demo_gray_blur.jpg")`,
      expectedOutput: `[本機環境執行結果範例（需安裝 Pillow）]
原始尺寸: (400, 240) 格式: PNG 色彩模式: RGB
縮圖尺寸: (200, 120)
已輸出 demo_thumb.png 與 demo_gray_blur.jpg`,
      lineExplanations: [
        { line: 'canvas = Image.new("RGB", (400, 240), color=(30, 58, 138))', desc: "建立一張深藍色 400×240 像素的新 RGB 影像。" },
        { line: "thumb.thumbnail((200, 200))", desc: "就地等比例縮小圖片，400×240 會自動縮為 200×120 保持長寬比。" },
        { line: 'img.convert("L").filter(ImageFilter.GaussianBlur(radius=2))', desc: "先將影像轉為單通道灰階（L），再套用半徑為 2 的高斯模糊濾鏡。" }
      ],
      commonMistakes: [
        {
          error: "直接將含透明通道的 RGBA 圖片存成 JPEG",
          why: "JPEG 格式不支援透明度，直接存檔會引發 `OSError: cannot write mode RGBA as JPEG`。",
          fix: "存成 `.jpg` 前先執行 `img.convert('RGB').save('out.jpg')`。"
        },
        {
          error: "誤以為 thumbnail() 會回傳新圖片而寫成 thumb = img.thumbnail(...)",
          why: "`thumbnail()` 是就地（in-place）修改原物件，傳回值為 `None`。",
          fix: "先呼叫 `thumb = img.copy()`，再單獨呼叫 `thumb.thumbnail((200, 200))`。"
        }
      ],
      basicPractice: {
        question: "開啟 `demo_card.png`，將圖片順時針旋轉 90 度（`rotate(-90, expand=True)`）並另存為 `demo_rotated.png`。",
        hint: "加上 `expand=True` 可避免旋轉後邊角被裁切。",
        solution: `from PIL import Image
with Image.open("demo_card.png") as img:
    rotated = img.rotate(-90, expand=True)
    rotated.save("demo_rotated.png")`
      },
      advancedChallenge: {
        question: "結合 `pathlib`，將 `./photos` 資料夾中所有 `.jpg` 圖片批次等比例縮小至寬高不超過 640px，並存入 `./thumbnails` 資料夾。",
        hint: "使用 `Path('./photos').glob('*.jpg')` 與 `img.thumbnail((640, 640))`。",
        solution: `from pathlib import Path
from PIL import Image

out_dir = Path("./thumbnails")
out_dir.mkdir(exist_ok=True)
for p in Path("./photos").glob("*.jpg"):
    with Image.open(p) as img:
        img.thumbnail((640, 640))
        img.save(out_dir / p.name)`
      }
    },

    "py-14-3": {
      id: "py-14-3",
      stageId: 114,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "14-3 數學相關",
      enTitle: "Scientific & Mathematical Computing (NumPy, SciPy, SymPy)",
      difficulty: "中階",
      estTime: "20 分鐘",
      objectives: [
        "掌握 NumPy ndarray 向量化運算、統計函式與矩陣乘法",
        "認識 SciPy 在科學計算、線性迴歸與最佳化上的應用",
        "認識 SymPy 符號運算，進行代數化簡、微積分與解方程式"
      ],
      syntax: `# 安裝：pip install numpy scipy sympy
import numpy as np
from scipy import stats
import sympy as sp

arr = np.array([10, 20, 30, 40])
arr.mean(), arr.std()
x = sp.Symbol("x")
sp.solve(x**2 - 5*x + 6, x)`,
      description: `標準庫 \`math\` 適合單一數值運算，而遇到大量陣列計算、統計檢定或代數推導時，Python 科學計算三大主力套件能大幅提升效率：

1. **NumPy**：提供底層由 C 語言實作的 \`ndarray\` 多維陣列，支援**向量化運算（Vectorization）**與廣播機制，速度遠勝純 Python 迴圈。
2. **SciPy**：建立在 NumPy 之上，提供線性代數、訊號處理、插值、統計檢定與迴歸分析（如 \`scipy.stats.linregress\`）。
3. **SymPy**：純 Python 符號數學套件，可保留分數與根號精確值，執行多項式展開、因式分解、解方程式以及微分與積分。`,
      codeSnippet: `import numpy as np
from scipy import stats
import sympy as sp

# 1. NumPy 陣列向量化運算與統計
temps = np.array([23.5, 24.0, 25.2, 24.8, 26.1])
print("平均溫度:", round(float(temps.mean()), 2))
print("標準差:", round(float(temps.std()), 2))
print("轉華氏溫度:", np.round(temps * 9 / 5 + 32, 1))

# 2. NumPy 矩陣相乘
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print("矩陣乘積:\\n", A @ B)

# 3. SciPy 線性迴歸分析
hours = np.array([1, 2, 3, 4, 5])
scores = np.array([52, 61, 70, 81, 89])
reg = stats.linregress(hours, scores)
print(f"迴歸斜率: {reg.slope:.2f}, 截距: {reg.intercept:.2f}, R^2: {reg.rvalue**2:.4f}")

# 4. SymPy 符號代數與微分
x = sp.Symbol("x")
expr = x**2 - 5 * x + 6
print("解方程式 x^2 - 5x + 6 = 0:", sp.solve(expr, x))
print("一階導數:", sp.diff(expr, x))`,
      expectedOutput: `[本機環境執行結果範例（需安裝 numpy, scipy, sympy）]
平均溫度: 24.72
標準差: 0.91
轉華氏溫度: [74.3 75.2 77.4 76.6 79. ]
矩陣乘積:
 [[19 22]
 [43 50]]
迴歸斜率: 9.40, 截距: 42.40, R^2: 0.9990
解方程式 x^2 - 5x + 6 = 0: [2, 3]
一階導數: 2*x - 5`,
      lineExplanations: [
        { line: "temps * 9 / 5 + 32", desc: "NumPy 向量化運算會自動對陣列中每個元素同步執行公式，不需撰寫 for 迴圈。" },
        { line: "A @ B", desc: "使用 @ 運算子執行標準線性代數矩陣乘法（不同於 A * B 的逐元素相乘）。" },
        { line: "reg = stats.linregress(hours, scores)", desc: "以 SciPy 計算簡單線性迴歸，取得斜率、截距與相關係數 rvalue。" },
        { line: "sp.solve(expr, x) / sp.diff(expr, x)", desc: "SymPy 透過符號物件 x 精確求得方程式的根與微分結果。" }
      ],
      commonMistakes: [
        {
          error: "誤把 A * B 當成矩陣乘法",
          why: "在 NumPy `ndarray` 中，`*` 代表對應位置逐元素相乘（Hadamard product），並非矩陣內積。",
          fix: "進行矩陣相乘時使用 `A @ B` 或 `np.matmul(A, B)`。"
        },
        {
          error: "忘記先宣告 SymPy 符號變數就直接寫公式",
          why: "未經 `sp.Symbol('x')` 定義的 `x` 會觸發 `NameError`。",
          fix: "先以 `x, y = sp.symbols('x y')` 建立符號物件。"
        }
      ],
      basicPractice: {
        question: "使用 NumPy 建立 1 到 10 的整數陣列（`np.arange(1, 11)`），計算其總和、最大值與中位數（`np.median`）。",
        hint: "依序呼叫 `arr.sum()`、`arr.max()` 與 `np.median(arr)`。",
        solution: `import numpy as np
arr = np.arange(1, 11)
print("總和:", arr.sum(), "最大值:", arr.max(), "中位數:", np.median(arr))`
      },
      advancedChallenge: {
        question: "使用 `sympy.integrate` 計算函數 $3x^2 + 2x$ 從 $x = 0$ 到 $x = 2$ 的定積分。",
        hint: "呼叫 `sp.integrate(3*x**2 + 2*x, (x, 0, 2))`。",
        solution: `import sympy as sp
x = sp.Symbol("x")
result = sp.integrate(3 * x**2 + 2 * x, (x, 0, 2))
print("定積分結果:", result)`
      }
    },

    "py-14-4": {
      id: "py-14-4",
      stageId: 114,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "14-4 斷詞處理",
      enTitle: "Traditional Chinese Word Segmentation with jieba",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解中文斷詞在自然語言處理（NLP）與文字探勘中的重要性",
        "學會使用 jieba 的精確模式、全模式與搜尋引擎模式進行斷詞",
        "學會新增自訂專有名詞（add_word）與結合 Counter 統計關鍵字詞頻"
      ],
      syntax: `# 安裝：pip install jieba
import jieba

jieba.add_word("速博康")             # 加入自訂詞彙
words = jieba.lcut(text)            # 精確模式（回傳串列）
jieba.lcut(text, cut_all=True)      # 全模式
jieba.lcut_for_search(text)         # 搜尋引擎模式`,
      description: `英文單字之間天生有空白分隔，但中文句子沒有空白，因此進行關鍵字擷取、情緒分析或建立文字雲前，必須先做「斷詞（Word Segmentation）」。**jieba（結巴）**是 Python 最受歡迎的中文斷詞套件：

1. **三種斷詞模式**：
   - **精確模式（預設）**：將句子最精確地切開，最適合文本分析（\`jieba.lcut()\`）。
   - **全模式（\`cut_all=True\`）**：列出所有可能成詞的組合，速度快但會有重疊。
   - **搜尋引擎模式（\`lcut_for_search()\`）**：在精確模式基礎上對長詞再次切分，適合建立搜尋索引。
2. **繁體中文最佳化**：台灣實務建議搭配 \`dict.txt.big\` 繁體詞庫（透過 \`jieba.set_dictionary()\` 載入），並以 \`jieba.add_word()\` 補上領域專有名詞（如產品名稱或站名）。`,
      codeSnippet: `from collections import Counter
import jieba

# 1. 加入台灣常用與領域專有名詞，避免被錯誤拆開
for term in ["微笑單車", "YouBike", "人機介面", "繁體中文"]:
    jieba.add_word(term)

sentence = "我每天騎乘微笑單車 YouBike 到公司，並使用 Python 開發人機介面與繁體中文分析工具。"

# 2. 比較精確模式與搜尋引擎模式
precise = jieba.lcut(sentence)
search_mode = jieba.lcut_for_search(sentence)

print("精確模式:", " / ".join(precise))
print("搜尋模式:", " / ".join(search_mode))

# 3. 過濾停用詞與標點，統計前 5 大高頻詞
stop_words = {"我", "的", "到", "並", "與", "，", "。", " "}
clean_words = [w for w in precise if w not in stop_words and len(w) > 1]
top_words = Counter(clean_words).most_common(5)
print("關鍵詞統計:", top_words)`,
      expectedOutput: `[本機環境執行結果範例（需安裝 jieba）]
精確模式: 我 / 每天 / 騎乘 / 微笑單車 /   / YouBike /   / 到 / 公司 / ， / 並 / 使用 /   / Python /   / 開發 / 人機介面 / 與 / 繁體中文 / 分析 / 工具 / 。
搜尋模式: 我 / 每天 / 騎乘 / 微笑 / 單車 / 微笑單車 / ...
關鍵詞統計: [('每天', 1), ('騎乘', 1), ('微笑單車', 1), ('YouBike', 1), ('公司', 1)]`,
      lineExplanations: [
        { line: 'jieba.add_word(term)', desc: "動態將領域專有名詞加入詞典，確保「人機介面」、「微笑單車」不會被切碎。" },
        { line: "precise = jieba.lcut(sentence)", desc: "以精確模式執行斷詞並直接回傳 list（cut() 回傳的是生成器）。" },
        { line: "clean_words = [w for w in precise if w not in stop_words and len(w) > 1]", desc: "移除標點、空白與無意義虛詞，保留具代表性的雙字以上詞彙。" }
      ],
      commonMistakes: [
        {
          error: "直接對繁體文本使用預設簡體詞典且未加自訂詞",
          why: "jieba 預設內建詞典偏重簡體與中國大陸用語，遇到台灣專有名詞常會被拆成單字。",
          fix: "下載官方繁體大詞庫 `dict.txt.big` 並以 `jieba.set_dictionary('dict.txt.big')` 載入，同時搭配自訂詞典 `load_userdict()`。"
        },
        {
          error: "把 jieba.cut() 當成串列重複索引或取 len()",
          why: "`jieba.cut()` 回傳的是 generator（生成器），不支援索引與重複走訪。",
          fix: "直接改用 `jieba.lcut()` 即可取得標準 `list`。"
        }
      ],
      basicPractice: {
        question: "使用 `jieba.add_word('臺北捷運')` 並對 `'搭臺北捷運轉乘微笑單車很方便'` 執行精確斷詞，以 `' | '` 連接印出。",
        hint: "呼叫 `' | '.join(jieba.lcut(text))`。",
        solution: `import jieba
jieba.add_word("臺北捷運")
jieba.add_word("微笑單車")
print(" | ".join(jieba.lcut("搭臺北捷運轉乘微笑單車很方便")))`
      },
      advancedChallenge: {
        question: "使用 `jieba.analyse.extract_tags(text, topK=5, withWeight=True)` 透過 TF-IDF 演算法從一段技術文章中擷取前 5 個關鍵詞與權重。",
        hint: "需先匯入 `import jieba.analyse`。",
        solution: `import jieba.analyse

article = "Python 結合 SQLite 與 MySQL 資料庫，能快速建立自動化資料蒐集、網頁爬蟲與視覺化分析系統。"
keywords = jieba.analyse.extract_tags(article, topK=5, withWeight=True)
for word, weight in keywords:
    print(f"{word}: {weight:.4f}")`
      }
    },

    // -------------------------------------------------------------------------
    // CH15 資料蒐集與分析
    // -------------------------------------------------------------------------
    "py-15-1": {
      id: "py-15-1",
      stageId: 115,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "15-1 下載YouBike資料與分析",
      enTitle: "Downloading & Analyzing YouBike Open Data",
      difficulty: "進階",
      estTime: "22 分鐘",
      objectives: [
        "學會串接臺北市 YouBike 2.0 即時開放資料 JSON API",
        "了解 YouBike 資料欄位意義（sno、sna、sarea、total、available_rent_bikes、available_return_bikes）",
        "學會進行區域彙總統計，找出各行政區總站數、可用車輛與無車可借站點"
      ],
      syntax: `import requests
from collections import defaultdict

YOUBIKE_URL = "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"
stations = requests.get(YOUBIKE_URL, timeout=15).json()`,
      description: `臺北市政府交通局提供即時更新的 **YouBike 2.0 開放資料 JSON API**，非常適合作為整合「網路擷取、資料清理、資料庫儲存與視覺化分析」的完整實戰專題：

1. **常見關鍵欄位**：
   - \`sno\`：站點代號（唯一主鍵）。
   - \`sna\`：場站中文名稱（通常帶有 \`YouBike2.0_\` 前綴，清理後更易閱讀）。
   - \`sarea\`：所屬行政區（如大安區、信義區）。
   - \`Quantity\`（或舊版 \`total\`）：場站總停車格數。
   - \`available_rent_bikes\`：目前可借車輛數；\`available_return_bikes\`：目前可還空位數。
2. **分析流程**：先下載並驗證 JSON 結構，再依行政區分組統計總車位、可借車數與缺車站點，為後續入庫與繪圖做好準備。`,
      codeSnippet: `from collections import defaultdict
import requests

YOUBIKE_URL = (
    "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"
)


def fetch_youbike_data():
    """下載臺北市 YouBike 2.0 即時站點資料"""
    res = requests.get(YOUBIKE_URL, timeout=15)
    res.raise_for_status()
    return res.json()


def analyze_by_district(stations):
    """依行政區彙總站點數、可借車輛數與剩餘空位數"""
    summary = defaultdict(lambda: {"stations": 0, "rent": 0, "return": 0, "empty": 0})
    for st in stations:
        area = st.get("sarea", "未知區域")
        rent = int(st.get("available_rent_bikes", 0))
        ret = int(st.get("available_return_bikes", 0))
        summary[area]["stations"] += 1
        summary[area]["rent"] += rent
        summary[area]["return"] += ret
        if rent == 0:
            summary[area]["empty"] += 1
    return summary


if __name__ == "__main__":
    data = fetch_youbike_data()
    print(f"成功下載 {len(data)} 個 YouBike 2.0 站點資料")
    stats = analyze_by_district(data)

    # 依可借車輛數由高到低印出前 5 大行政區
    top5 = sorted(stats.items(), key=lambda kv: kv[1]["rent"], reverse=True)[:5]
    print(f"{'行政區':<8} | {'站數':>4} | {'可借車輛':>6} | {'剩餘空位':>6} | {'無車站點':>6}")
    print("-" * 46)
    for area, info in top5:
        print(f"{area:<8} | {info['stations']:>4} | {info['rent']:>6} | {info['return']:>6} | {info['empty']:>6}")`,
      expectedOutput: `[本機連網執行結果範例（數值依即時路況變動）]
成功下載 1450 個 YouBike 2.0 站點資料
行政區      |   站數 |   可借車輛 |   剩餘空位 |   無車站點
----------------------------------------------
大安區      |  182 |   2410 |   2890 |     12
信義區      |  135 |   1820 |   2150 |      8
內湖區      |  148 |   1690 |   2040 |     11`,
      lineExplanations: [
        { line: "res = requests.get(YOUBIKE_URL, timeout=15)", desc: "向臺北市政府開放資料伺服器發送 GET 請求，並設定 15 秒逾時保護。" },
        { line: 'summary = defaultdict(lambda: {"stations": 0, ...})', desc: "使用 defaultdict 搭配 lambda 為每個行政區自動初始化統計字典。" },
        { line: "sorted(stats.items(), key=lambda kv: kv[1]['rent'], reverse=True)[:5]", desc: "依各區可借車輛總數由高到低排序，取出前 5 名行政區。" }
      ],
      commonMistakes: [
        {
          error: "未留意開放資料欄位名稱改版（如 total 與 Quantity）",
          why: "政府開放資料偶爾會調整欄位命名，直接寫 `st['total']` 可能引發 `KeyError`。",
          fix: "使用 `.get()` 提供備援讀取，例如 `st.get('Quantity', st.get('total', 0))`。"
        },
        {
          error: "短時間內用迴圈高頻率狂打開放資料 API",
          why: "YouBike 即時資料約每分鐘更新一次，過度頻繁請求可能被伺服器限流或封鎖 IP。",
          fix: "設定合理的擷取間隔（例如每 1~5 分鐘一次），開發測試時可先將 JSON 存成局部檔案離線練習。"
        }
      ],
      basicPractice: {
        question: "寫一段程式，從下載的 `data` 中篩選出「大安區」且目前可借車輛數大於等於 15 輛的站點名稱（移除 `YouBike2.0_` 前綴）。",
        hint: "使用 `st['sna'].replace('YouBike2.0_', '')` 清理站名。",
        solution: `daan_sites = [
    st["sna"].replace("YouBike2.0_", "")
    for st in data
    if st.get("sarea") == "大安區" and int(st.get("available_rent_bikes", 0)) >= 15
]
print("符合站點數:", len(daan_sites))`
      },
      advancedChallenge: {
        question: "將下載的即時資料另存為附帶時間戳記的本機 JSON 檔（例如 `youbike_20261224_0930.json`），以便後續離線重現分析結果。",
        hint: "搭配 `datetime.now().strftime()` 與 `json.dump(..., ensure_ascii=False, indent=2)`。",
        solution: `import json
from datetime import datetime

filename = f"youbike_{datetime.now().strftime('%Y%m%d_%H%M')}.json"
with open(filename, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
print("已儲存快照:", filename)`
      }
    },

    "py-15-2": {
      id: "py-15-2",
      stageId: 115,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "15-2 資料儲存到MySQL資料庫",
      enTitle: "Storing YouBike Data into MySQL",
      difficulty: "進階",
      estTime: "22 分鐘",
      objectives: [
        "設計適合儲存 YouBike 即時快照的 MySQL 資料表結構（含時間欄位與索引）",
        "學會使用 SQLAlchemy 批次寫入（Bulk Upsert）上千筆站點資料",
        "理解交易（Transaction）在大量寫入時對效能與資料一致性的重要性"
      ],
      syntax: `from sqlalchemy import create_engine, text

engine = create_engine(DB_URI, pool_pre_ping=True)
with engine.begin() as conn:
    conn.execute(text(UPSERT_SQL), cleaned_rows)`,
      description: `將即時擷取的 YouBike 資料長期寫入 MySQL 資料庫，就能累積歷史紀錄並進行尖峰時段缺車分析。本單元實作完整的「ETL（擷取 → 轉換清理 → 載入入庫）」流程：

1. **資料轉換（Transform）**：將 API 原始欄位統一轉換為資料庫所需型別（如移除站名前綴、轉型整數、補上擷取時間）。
2. **單一交易批次寫入（Batch Load）**：把上千筆站點放進同一個 \`with engine.begin() as conn:\` 交易中執行 \`conn.execute(sql, rows)\`，寫入速度可比逐筆 commit 快上數十倍。
3. **重複鍵更新（Upsert）**：使用 \`ON DUPLICATE KEY UPDATE\` 讓最新快照可即時更新站點狀態表，不需先刪除再重建。`,
      codeSnippet: `from datetime import datetime
import requests
from sqlalchemy import create_engine, text

YOUBIKE_URL = (
    "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"
)
DB_URI = "mysql+pymysql://py_user:your_password@127.0.0.1:3306/youbike_db?charset=utf8mb4"

CREATE_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS youbike_stations (
    sno VARCHAR(20) PRIMARY KEY,
    sna VARCHAR(100) NOT NULL,
    sarea VARCHAR(50) NOT NULL,
    total INT NOT NULL,
    available_rent_bikes INT NOT NULL,
    available_return_bikes INT NOT NULL,
    updated_at DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
"""

UPSERT_SQL = """
INSERT INTO youbike_stations
    (sno, sna, sarea, total, available_rent_bikes, available_return_bikes, updated_at)
VALUES
    (:sno, :sna, :sarea, :total, :rent, :ret, :updated_at)
ON DUPLICATE KEY UPDATE
    sna = VALUES(sna),
    total = VALUES(total),
    available_rent_bikes = VALUES(available_rent_bikes),
    available_return_bikes = VALUES(available_return_bikes),
    updated_at = VALUES(updated_at);
"""


def transform_records(raw_stations):
    """清理並正規化 API 站點資料"""
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    cleaned = []
    for st in raw_stations:
        cleaned.append({
            "sno": str(st["sno"]),
            "sna": st.get("sna", "").replace("YouBike2.0_", ""),
            "sarea": st.get("sarea", ""),
            "total": int(st.get("Quantity", st.get("total", 0))),
            "rent": int(st.get("available_rent_bikes", 0)),
            "ret": int(st.get("available_return_bikes", 0)),
            "updated_at": now,
        })
    return cleaned


def save_to_mysql(records):
    engine = create_engine(DB_URI, pool_pre_ping=True)
    with engine.begin() as conn:
        conn.execute(text(CREATE_TABLE_SQL))
        conn.execute(text(UPSERT_SQL), records)
    print(f"成功寫入/更新 {len(records)} 筆 YouBike 站點至 MySQL")


if __name__ == "__main__":
    raw = requests.get(YOUBIKE_URL, timeout=15).json()
    rows = transform_records(raw)
    save_to_mysql(rows)`,
      expectedOutput: `[本機 MySQL 啟動且連網執行結果範例]
成功寫入/更新 1450 筆 YouBike 站點至 MySQL`,
      lineExplanations: [
        { line: 'st.get("sna", "").replace("YouBike2.0_", "")', desc: "在寫入資料庫前先清理重複前綴，讓後續報表與圖表標籤更簡潔。" },
        { line: 'int(st.get("Quantity", st.get("total", 0)))', desc: "同時相容新舊版 API 的總車位欄位名稱，提升程式強健性。" },
        { line: "conn.execute(text(UPSERT_SQL), records)", desc: "以單一交易批次執行所有站點的寫入或更新，兼顧效能與原子性。" }
      ],
      commonMistakes: [
        {
          error: "在 for 迴圈內每一筆資料都執行一次 conn.commit()",
          why: "上千筆資料各提交一次會產生大量磁碟 I/O，寫入耗時可能從不到 1 秒拖慢到數十秒。",
          fix: "將整個批次放進單一 `with engine.begin() as conn:` 交易中一次提交。"
        },
        {
          error: "將站點編號 sno 存成整數 INT 而非字串 VARCHAR",
          why: "若未來編號出現前導零或英數字混編，整數欄位會遺失前導零或寫入失敗。",
          fix: "站點代碼、電話與郵遞區號這類識別碼一律以 `VARCHAR` 儲存。"
        }
      ],
      basicPractice: {
        question: "寫一段 SQLAlchemy 查詢，從 `youbike_stations` 表撈出每個 `sarea` 行政區的 `SUM(available_rent_bikes)` 與 `SUM(available_return_bikes)`。",
        hint: "搭配 `GROUP BY sarea` 並以 `conn.execute(text(...)).fetchall()` 取得結果。",
        solution: `QUERY_SQL = """
SELECT sarea,
       SUM(available_rent_bikes) AS total_rent,
       SUM(available_return_bikes) AS total_return
FROM youbike_stations
GROUP BY sarea
ORDER BY total_rent DESC;
"""`
      },
      advancedChallenge: {
        question: "若要保留每 10 分鐘的「歷史趨勢」而非覆蓋最新狀態，應該如何調整主鍵與資料表設計？",
        hint: "建立歷史表 `youbike_history`，以 `(sno, captured_at)` 作為複合主鍵（或新增自動遞增 `id` 並對 `(sno, captured_at)` 建立索引）。",
        solution: `HISTORY_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS youbike_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sno VARCHAR(20) NOT NULL,
    available_rent_bikes INT NOT NULL,
    available_return_bikes INT NOT NULL,
    captured_at DATETIME NOT NULL,
    INDEX idx_sno_time (sno, captured_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
"""`
      }
    },

    "py-15-3": {
      id: "py-15-3",
      stageId: 115,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "15-3 製作YouBike剩餘車位數與可用車輛數圖表",
      enTitle: "Visualizing YouBike Data with Matplotlib",
      difficulty: "進階",
      estTime: "22 分鐘",
      objectives: [
        "學會使用 matplotlib 繪製群組長條圖（Grouped Bar Chart）比較可用車輛數與剩餘空位數",
        "掌握 matplotlib 繁體中文字型設定，徹底解決中文顯示方塊亂碼問題",
        "學會加上數值標籤、圖例、座標軸標題並輸出高解析度 PNG 圖檔"
      ],
      syntax: `# 安裝：pip install matplotlib numpy
import matplotlib.pyplot as plt
import numpy as np

plt.rcParams["font.sans-serif"] = ["Microsoft JhengHei", "PingFang TC", "Noto Sans CJK TC"]
plt.rcParams["axes.unicode_minus"] = False
plt.bar(x - width/2, rent_list, width, label="可用車輛數")
plt.savefig("youbike_chart.png", dpi=150, bbox_inches="tight")`,
      description: `資料分析的最後一哩路是將數字轉化為一目了然的視覺化圖表。本單元使用 **matplotlib** 搭配 **NumPy**，將各行政區（或重點站點）的「可用車輛數」與「剩餘車位數」繪製成雙柱狀比較圖：

1. **解決中文亂碼**：matplotlib 預設字型不含中文字，在 Windows 須設定 \`Microsoft JhengHei\`（微軟正黑體），macOS 可用 \`PingFang TC\`，Linux 可用 \`Noto Sans CJK TC\`，並關閉 \`axes.unicode_minus\` 避免負號異常。
2. **群組長條圖排版**：利用 \`np.arange(len(labels))\` 計算 X 軸基準座標，再分別向左、右偏移 \`width / 2\`，即可並排呈現「可用車輛」與「剩餘空位」。
3. **圖表美化與輸出**：使用 \`ax.bar_label()\` 自動在柱頂標示精確數字，最後透過 \`plt.savefig(..., dpi=150)\` 存成高畫質圖檔供報告或網頁使用。`,
      codeSnippet: `import matplotlib.pyplot as plt
import numpy as np

# 1. 設定繁體中文字型，避免圖表中文顯示為方塊
plt.rcParams["font.sans-serif"] = ["Microsoft JhengHei", "PingFang TC", "Noto Sans CJK TC", "sans-serif"]
plt.rcParams["axes.unicode_minus"] = False

# 2. 範例資料（實務上可由 15-1 API 或 15-2 MySQL 查詢結果代入）
districts = ["大安區", "信義區", "中正區", "松山區", "內湖區"]
available_bikes = [2410, 1820, 1540, 1320, 1690]
available_slots = [2890, 2150, 1760, 1480, 2040]

x = np.arange(len(districts))
width = 0.36

# 3. 繪製群組長條圖
fig, ax = plt.subplots(figsize=(10, 5.5))
bars_bikes = ax.bar(x - width / 2, available_bikes, width, label="可用車輛數", color="#2563eb")
bars_slots = ax.bar(x + width / 2, available_slots, width, label="剩餘車位數", color="#10b981")

# 4. 加上標題、座標軸、圖例與柱頂數值標籤
ax.set_title("臺北市各行政區 YouBike 2.0 可用車輛數與剩餘車位數", fontsize=14, pad=14)
ax.set_xlabel("行政區", fontsize=11)
ax.set_ylabel("數量（輛 / 格）", fontsize=11)
ax.set_xticks(x)
ax.set_xticklabels(districts, fontsize=11)
ax.grid(axis="y", linestyle="--", alpha=0.4)
ax.legend()

ax.bar_label(bars_bikes, padding=3, fontsize=9)
ax.bar_label(bars_slots, padding=3, fontsize=9)

plt.tight_layout()
plt.savefig("youbike_summary.png", dpi=150)
print("圖表已輸出至 youbike_summary.png")
plt.show()`,
      expectedOutput: `[本機環境執行結果範例（需安裝 matplotlib 與 numpy）]
圖表已輸出至 youbike_summary.png
（同時跳出視窗顯示 5 個行政區的藍色「可用車輛數」與綠色「剩餘車位數」並排長條圖）`,
      lineExplanations: [
        { line: 'plt.rcParams["font.sans-serif"] = ["Microsoft JhengHei", ...]', desc: "依序指定 Windows、macOS 與 Linux 常見的繁體中文字型，確保跨平台不亂碼。" },
        { line: "ax.bar(x - width / 2, ...) 與 ax.bar(x + width / 2, ...)", desc: "將兩組長條圖分別向左與向右偏移半個柱寬，形成整齊並排的群組長條圖。" },
        { line: "ax.bar_label(bars_bikes, padding=3, fontsize=9)", desc: "自動在每根長條正上方標註精確數值，讓讀者快速比對。" },
        { line: 'plt.savefig("youbike_summary.png", dpi=150)', desc: "必須在 plt.show() 之前呼叫 savefig()，避免清空畫布導致存出空白圖檔。" }
      ],
      commonMistakes: [
        {
          error: "先呼叫 plt.show() 再呼叫 plt.savefig()",
          why: "`plt.show()` 關閉視窗後會清空目前畫布，導致隨後存出的圖片變成全白。",
          fix: "一律先執行 `plt.savefig()` 存檔，最後才呼叫 `plt.show()`。"
        },
        {
          error: "圖表中文全部變成空白方塊（□□□）",
          why: "matplotlib 預設的 DejaVu Sans 字型不包含中文字形。",
          fix: "在繪圖前透過 `plt.rcParams['font.sans-serif']` 設定系統已安裝的繁體中文字型。"
        }
      ],
      basicPractice: {
        question: "將圖表改為「堆疊長條圖（Stacked Bar Chart）」，讓剩餘車位數直接堆疊在可用車輛數上方以呈現各區總車格數。",
        hint: "兩組 `ax.bar` 皆放在座標 `x`，並在第二組加上 `bottom=available_bikes`。",
        solution: `ax.bar(x, available_bikes, width=0.5, label="可用車輛數", color="#2563eb")
ax.bar(x, available_slots, width=0.5, bottom=available_bikes, label="剩餘車位數", color="#10b981")`
      },
      advancedChallenge: {
        question: "改寫程式，直接從 MySQL 查詢出前 8 大行政區的彙總資料，動態繪製水平長條圖（`ax.barh`）並存成 `youbike_top8_barh.png`。",
        hint: "使用 `ax.barh(y - h/2, ...)` 與 `ax.set_yticks(y)`、`ax.set_yticklabels(districts)`。",
        solution: `fig, ax = plt.subplots(figsize=(9, 6))
y = np.arange(len(districts))
h = 0.36
ax.barh(y - h / 2, available_bikes, h, label="可用車輛數", color="#2563eb")
ax.barh(y + h / 2, available_slots, h, label="剩餘車位數", color="#10b981")
ax.set_yticks(y)
ax.set_yticklabels(districts)
ax.legend()
plt.tight_layout()
plt.savefig("youbike_top8_barh.png", dpi=150)`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.PYTHON_CURRICULUM_PART3 = PYTHON_CURRICULUM_PART3;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PYTHON_CURRICULUM_PART3;
}
