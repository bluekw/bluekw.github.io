/**
 * Python 初學到進階 (Python Beginner to Advanced)
 * 完整章節目錄資料庫 (CH1 ~ CH15，共 15 章、70 節)
 *
 * 設計原則：
 * 1. 完整對應 CH1 至 CH15 章節與小節結構，使用台灣常用繁體中文。
 * 2. 每一小節提供學習摘要、核心重點、標準 Python 3 程式碼範例與執行環境標示。
 * 3. 與本站 6 階段字串深度課程串聯，點擊即可無縫前往單元精讀或程式碼實驗室實作。
 */

const TOC_DATA = {
  categories: [
    { id: "all", label: "全部章節 (CH1-15)" },
    { id: "basics", label: "基礎入門 (CH1-3)" },
    { id: "flow", label: "流程與函式 (CH4-6)" },
    { id: "structure", label: "架構與進階 (CH7-10)" },
    { id: "practice", label: "函式庫與實戰 (CH11-15)" }
  ],

  chapters: [
    {
      id: "CH1",
      number: 1,
      title: "CH1 Python 簡介與程式編輯器介紹",
      category: "basics",
      summary: "認識 Python 語言特色、開發環境建置、標準輸入輸出與第一支程式。",
      sections: [
        {
          id: "1-1",
          title: "1-1 Python 簡介",
          summary: "認識 Python 的發展歷史、直譯式語言特性、跨平台優勢與廣泛應用領域（網頁、資料分析、AI、自動化）。",
          keyPoints: [
            "語法簡潔易讀，以縮排取代大括號界定程式區塊",
            "擁有龐大的標準函式庫（Batteries Included）與第三方生態系",
            "支援物件導向、函式式與程序式等多重程式設計典範"
          ],
          browserRunnable: true,
          codeExample: `import sys

print("歡迎學習 Python！")
print("目前 Python 版本資訊：", sys.version.split()[0])`,
          relatedLessons: ["1-1"]
        },
        {
          id: "1-2",
          title: "1-2 Python 開發環境",
          summary: "了解官方解譯器安裝、環境變數設定，以及 IDLE、VS Code、Jupyter Notebook 等常見編輯器選擇。",
          keyPoints: [
            "確認本機安裝 Python 3 並使用 python --version 或 py -3 --version 驗證",
            "VS Code 搭配 Python 擴充套件適合專案開發；Jupyter 適合資料分析",
            "本站內建 Pyodide 實驗室，初學者無須安裝即可在瀏覽器練習"
          ],
          browserRunnable: true,
          codeExample: `import platform

print("Python 版本：", platform.python_version())
print("實作版本：", platform.python_implementation())`,
          relatedLessons: []
        },
        {
          id: "1-3",
          title: "1-3 Python 的輸入與輸出",
          summary: "學會使用 print() 輸出資料（含 sep 與 end 參數），以及使用 input() 接收使用者文字輸入。",
          keyPoints: [
            "print(*objects, sep=' ', end='\\n') 可自訂分隔字元與結尾字元",
            "input('提示文字') 永遠回傳字串（str）型別，若需運算須先轉型",
            "搭配 f-string 可清楚排版輸出內容"
          ],
          browserRunnable: true,
          codeExample: `# 在本機終端機可使用：name = input("請輸入姓名：")
name = "王小明"
age = 20

print("姓名", name, "年齡", age, sep=" | ")
print("第一段", end=" -> ")
print("接續輸出")`,
          relatedLessons: ["4-1", "4-2"]
        },
        {
          id: "1-4",
          title: "1-4 第一個Python 程式",
          summary: "撰寫、儲存並執行第一支 .py 程式，掌握註解（#）與基本輸出結構。",
          keyPoints: [
            "單行註解以 # 開頭，多行說明常用三引號字串",
            "檔案存為 .py 後可在終端機以 python hello.py 執行",
            "養成寫清楚註解與命名變數的好習慣"
          ],
          browserRunnable: true,
          codeExample: `# 我的第一個 Python 程式
message = "Hello, Python World!"
print(message)
print("開始 Python 初學到進階之旅！")`,
          relatedLessons: ["1-1"]
        }
      ]
    },
    {
      id: "CH2",
      number: 2,
      title: "CH2 資料型別、變數與運算子",
      category: "basics",
      summary: "掌握 Python 基本資料型別、變數命名規則、各類運算子與字串操作基礎。",
      sections: [
        {
          id: "2-1",
          title: "2-1 Python 資料型別",
          summary: "認識 int（整數）、float（浮點數）、bool（布林值）、str（字串）與 NoneType，並使用 type() 查詢型別。",
          keyPoints: [
            "使用 type(x) 查看資料型別，isinstance(x, int) 判斷型別",
            "int()、float()、str()、bool() 用於明確型別轉換",
            "布林值為 True 與 False（首字母大寫）"
          ],
          browserRunnable: true,
          codeExample: `items = [42, 3.14, True, "Python", None]
for item in items:
    print(f"{item!r:<10} -> {type(item).__name__}")`,
          relatedLessons: ["4-2"]
        },
        {
          id: "2-2",
          title: "2-2 變數",
          summary: "了解 Python 動態型別指派、變數命名慣例（snake_case）、多重指派與變數交換技巧。",
          keyPoints: [
            "變數名稱區分大小寫，不可用數字開頭，也不可與保留字衝突",
            "推薦使用小寫底線命名法，例如 student_score",
            "支援 a, b = b, a 一行完成兩變數值交換"
          ],
          browserRunnable: true,
          codeExample: `student_name = "林小華"
x, y = 10, 20
x, y = y, x  # 交換數值

print(f"學生：{student_name}")
print(f"交換後 x={x}, y={y}")`,
          relatedLessons: ["1-1"]
        },
        {
          id: "2-3",
          title: "2-3 運算子",
          summary: "學習算術（+, -, *, /, //, %, **）、比較（==, !=, <, >）、邏輯（and, or, not）與指派運算子。",
          keyPoints: [
            "/ 為浮點除法，// 為整數商，% 為取餘數，** 為次方",
            "比較運算子結果為布林值，並支援串聯比較如 0 <= score <= 100",
            "邏輯運算具短路求值特性（Short-circuit evaluation）"
          ],
          browserRunnable: true,
          codeExample: `a, b = 17, 5
print("浮點除:", a / b)
print("整數商:", a // b, "餘數:", a % b)
print("2 的 8 次方:", 2 ** 8)
score = 85
print("分數是否介於 60~100:", 60 <= score <= 100)`,
          relatedLessons: ["2-1"]
        },
        {
          id: "2-4",
          title: "2-4 字串",
          summary: "掌握字串建立、索引、切片、不可變特性與常用內建方法（strip, split, replace, f-string）。",
          keyPoints: [
            "字串為不可變序列，正向索引由 0 起算、負向索引由 -1 起算",
            "切片 [start:stop:step] 採左閉右開區間，[::-1] 可反轉字串",
            "本站 6 大階段深度課程均針對字串提供完整教學與演練"
          ],
          browserRunnable: true,
          codeExample: `text = "  Python 字串處理  "
clean = text.strip()
print("清理後:", clean)
print("長度:", len(clean), "前六字:", clean[:6])
print("反轉:", clean[::-1])`,
          relatedLessons: ["1-1", "1-2", "1-3", "1-4", "2-2", "4-1"]
        },
        {
          id: "2-5",
          title: "2-5 範例練習",
          summary: "結合變數、算術運算子與 f-string 格式化，實作溫度轉換與 BMI 計算綜合練習。",
          keyPoints: [
            "先釐清輸入資料、公式運算與輸出格式三步驟",
            "使用 {:.2f} 控制浮點數顯示位數",
            "透過清楚的變數名稱提升程式可讀性"
          ],
          browserRunnable: true,
          codeExample: `# 範例：攝氏轉華氏 & BMI 計算
celsius = 26.5
fahrenheit = celsius * 9 / 5 + 32
print(f"攝氏 {celsius}°C = 華氏 {fahrenheit:.1f}°F")

height_m = 1.72
weight_kg = 65
bmi = weight_kg / (height_m ** 2)
print(f"身高 {height_m}m、體重 {weight_kg}kg -> BMI = {bmi:.2f}")`,
          relatedLessons: ["4-1", "4-2"]
        }
      ]
    },
    {
      id: "CH3",
      number: 3,
      title: "CH3 資料儲存容器tuple-串列-字典-集合",
      category: "basics",
      summary: "熟悉 Python 四大內建容器的語法、特性與適用情境，建立資料結構基礎。",
      sections: [
        {
          id: "3-1",
          title: "3-1 tuple",
          summary: "學習不可變的有序序列 tuple（元組），適合儲存不應被修改的固定資料組與拆包（Unpacking）。",
          keyPoints: [
            "使用圓括號 () 建立；單一元素元組必須加上逗號，如 (10,)",
            "不可增刪改元素，因此記憶體占用較低且可作為字典鍵（Key）",
            "支援元組拆包：x, y = (121.5, 25.0)"
          ],
          browserRunnable: true,
          codeExample: `coord = (25.0330, 121.5654)
lat, lng = coord  # 拆包
single = ("唯一元素",)

print(f"台北 101 座標：緯度 {lat}, 經度 {lng}")
print("單元素 tuple 型別:", type(single).__name__)`,
          relatedLessons: ["3-2", "3-3"]
        },
        {
          id: "3-2",
          title: "3-2 串列(list)",
          summary: "掌握最常用的可變有序容器 list，包含索引切片、append/insert/pop/remove 與排序操作。",
          keyPoints: [
            "使用中括號 [] 建立，可存放不同型別並動態增減元素",
            "append() 新增至末端、pop() 取出移除、sort() 原地排序",
            "sorted(lst) 回傳新排序串列而不改動原串列"
          ],
          browserRunnable: true,
          codeExample: `fruits = ["蘋果", "香蕉", "橘子"]
fruits.append("芒果")
removed = fruits.pop(1)

print("移除項目:", removed)
print("目前串列:", fruits)
print("排序數字:", sorted([30, 10, 50, 20]))`,
          relatedLessons: ["3-3", "3-4"]
        },
        {
          id: "3-3",
          title: "3-3 字典(dict)",
          summary: "學習鍵值對（Key-Value）對應容器 dict，快速以鍵查詢資料並避免 KeyError。",
          keyPoints: [
            "使用大括號 {key: value} 建立，鍵必須唯一且不可變",
            "優先使用 d.get(key, default) 安全取值",
            "透過 keys()、values()、items() 走訪字典內容"
          ],
          browserRunnable: true,
          codeExample: `student = {"name": "陳大文", "score": 92, "city": "台中"}
student["grade"] = "A"

print("姓名:", student.get("name"))
print("電話:", student.get("phone", "未填寫"))
for k, v in student.items():
    print(f"  {k}: {v}")`,
          relatedLessons: ["4-4"]
        },
        {
          id: "3-4",
          title: "3-4 集合(set)",
          summary: "認識無序且元素不重複的集合 set，善用交集、聯集、差集與快速去重功能。",
          keyPoints: [
            "建立空集合須用 set()，而非 {}（{} 代表空字典）",
            "常用於清單去除重複元素：list(set(items))",
            "支援集合運算：交集 (&)、聯集 (|)、差集 (-)"
          ],
          browserRunnable: true,
          codeExample: `a = {"Python", "SQL", "Git"}
b = {"Python", "Docker", "Linux"}

print("交集 (共同技能):", a & b)
print("聯集 (全部技能):", a | b)
print("差集 (僅 A 具備):", a - b)`,
          relatedLessons: ["6-5"]
        },
        {
          id: "3-5",
          title: "3-5 範例練習",
          summary: "綜合運用 list、dict 與 set，完成班級成績統計與不重複標籤整理。",
          keyPoints: [
            "依需求挑選容器：有序可變用 list、對應查詢用 dict、去重用 set",
            "結合 sum()、len()、max() 快速計算統計指標"
          ],
          browserRunnable: true,
          codeExample: `scores = {"小明": 88, "小華": 95, "小美": 79}
avg = sum(scores.values()) / len(scores)
top_student = max(scores, key=scores.get)

tags = ["python", "data", "python", "web", "data"]
unique_tags = sorted(set(tags))

print(f"平均分數：{avg:.1f}，最高分：{top_student} ({scores[top_student]})")
print("去重後標籤：", unique_tags)`,
          relatedLessons: ["4-4"]
        }
      ]
    },
    {
      id: "CH4",
      number: 4,
      title: "CH4 選擇結構",
      category: "flow",
      summary: "掌握條件分支控制流程，包含單向、雙向、多向、巢狀判斷與成員運算子 in。",
      sections: [
        {
          id: "4-1",
          title: "4-1 單向選擇結構",
          summary: "使用 if 條件式決定特定程式區塊是否執行，注意條件結尾冒號與 4 空白縮排。",
          keyPoints: [
            "語法：if 條件式: 後接縮排區塊",
            "條件為 True 才執行區塊，為 False 則直接略過"
          ],
          browserRunnable: true,
          codeExample: `temperature = 35
if temperature >= 33:
    print("高溫提醒：請多補充水分！")
print("氣象播報結束。")`,
          relatedLessons: []
        },
        {
          id: "4-2",
          title: "4-2 雙向選擇結構",
          summary: "使用 if ... else ... 處理「成立／不成立」二選一邏輯，並認識單行條件運算式。",
          keyPoints: [
            "if 與 else 必定只會執行其中一個分支",
            "簡潔三元運算式寫法：result = '及格' if score >= 60 else '不及格'"
          ],
          browserRunnable: true,
          codeExample: `score = 72
if score >= 60:
    print("測驗及格！")
else:
    print("請再接再厲。")

status = "偶數" if score % 2 == 0 else "奇數"
print(f"{score} 是 {status}")`,
          relatedLessons: []
        },
        {
          id: "4-3",
          title: "4-3 多向選擇結構",
          summary: "使用 if ... elif ... else 依序檢查多個互斥條件，常應用於成績等第與費用分級。",
          keyPoints: [
            "條件由上往下比對，命中第一個 True 後即跳離整個結構",
            "範圍判斷需注意由大到小或由小到大的順序"
          ],
          browserRunnable: true,
          codeExample: `score = 86
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"
print(f"分數 {score} 對應等第：{grade}")`,
          relatedLessons: []
        },
        {
          id: "4-4",
          title: "4-4 巢狀選擇結構",
          summary: "在 if 區塊中再包含內層 if 判斷，處理多層條件檢查（例如權限驗證與優惠資格）。",
          keyPoints: [
            "每一層巢狀皆須額外縮排 4 個空白",
            "若巢狀層數過深，可改用 and 合併條件或提早 return 提升可讀性"
          ],
          browserRunnable: true,
          codeExample: `is_member = True
amount = 1200

if is_member:
    if amount >= 1000:
        print("會員滿千享 85 折優惠！")
    else:
        print("會員享 95 折優惠！")
else:
    print("一般顧客原價計算。")`,
          relatedLessons: []
        },
        {
          id: "4-5",
          title: "4-5 條件判斷與運算子「in」",
          summary: "使用 in 與 not in 搭配 if 判斷子字串、串列元素或字典鍵是否存在。",
          keyPoints: [
            "字串比對：'Python' in text 會檢查子字串（區分大小寫）",
            "字典比對：key in my_dict 預設檢查的是「鍵（Key）」而非值",
            "比對多個合法值時，使用 x in ('a', 'b', 'c') 比連寫多個 or 更乾淨"
          ],
          browserRunnable: true,
          codeExample: `email = "learner@example.com"
allowed_roles = {"admin", "editor", "student"}
role = "student"

if "@" in email and email.endswith(".com"):
    print("信箱基本格式符合")

if role in allowed_roles:
    print(f"身分 '{role}' 驗證通過")`,
          relatedLessons: ["2-1", "3-2"]
        }
      ]
    },
    {
      id: "CH5",
      number: 5,
      title: "CH5 迴圈與生成式",
      category: "flow",
      summary: "學習 for 與 while 迴圈、流程控制指令、容器走訪與 Pythonic 的生成式語法。",
      sections: [
        {
          id: "5-1",
          title: "5-1 迴圈結構 — 使用for",
          summary: "搭配 range(start, stop, step) 或可迭代物件，執行固定次數或逐一走訪的重複作業。",
          keyPoints: [
            "range(5) 產生 0, 1, 2, 3, 4（含頭不含尾）",
            "range(1, 10, 2) 可設定起始值、終止值與遞增步距"
          ],
          browserRunnable: true,
          codeExample: `total = 0
for i in range(1, 11):
    total += i
print("1 加到 10 的總和:", total)

print("偶數序列:", list(range(2, 11, 2)))`,
          relatedLessons: ["4-4"]
        },
        {
          id: "5-2",
          title: "5-2 迴圈結構 — 使用while",
          summary: "當重複次數未知、需依條件持續執行時使用 while 迴圈，並務必更新結束條件避免無窮迴圈。",
          keyPoints: [
            "每次進入迴圈前檢查條件式，為 True 則繼續執行",
            "確保迴圈內有改變條件的語句，避免卡死"
          ],
          browserRunnable: true,
          codeExample: `countdown = 5
while countdown > 0:
    print(f"倒數 {countdown}...")
    countdown -= 1
print("發射！")`,
          relatedLessons: []
        },
        {
          id: "5-3",
          title: "5-3 巢狀迴圈",
          summary: "以雙層迴圈處理二維資料、表格座標與經典九九乘法表排版。",
          keyPoints: [
            "外層迴圈每執行 1 次，內層迴圈會完整走完一輪",
            "搭配 f-string 寬度對齊可輸出整齊矩陣"
          ],
          browserRunnable: true,
          codeExample: `# 列印 1~4 的乘法表
for i in range(1, 5):
    row = [f"{i}x{j}={i*j:2d}" for j in range(1, 5)]
    print("  ".join(row))`,
          relatedLessons: ["4-1"]
        },
        {
          id: "5-4",
          title: "5-4 迴圈結構特殊指令的使用—break、continue 與else",
          summary: "掌握 break（提前結束迴圈）、continue（跳過本輪）與迴圈專屬的 else（未觸發 break 時執行）。",
          keyPoints: [
            "break 立即中斷目前所屬的最內層迴圈",
            "continue 略過該輪剩餘程式，直接進入下一輪迭代",
            "for/while ... else 常用於搜尋與質數判定：正常跑完才執行 else"
          ],
          browserRunnable: true,
          codeExample: `num = 29
for divisor in range(2, int(num ** 0.5) + 1):
    if num % divisor == 0:
        print(f"{num} 不是質數（可被 {divisor} 整除）")
        break
else:
    print(f"{num} 是質數！")`,
          relatedLessons: []
        },
        {
          id: "5-5",
          title: "5-5 for 迴圈與資料儲存容器",
          summary: "使用 enumerate() 同步取得索引與值、zip() 並行走訪多個容器，以及走訪字典與字串。",
          keyPoints: [
            "enumerate(seq, start=1) 避免手動維護計數器",
            "zip(list1, list2) 將多個序列配對走訪"
          ],
          browserRunnable: true,
          codeExample: `names = ["蘋果", "香蕉", "葡萄"]
prices = [35, 25, 80]

for idx, (name, price) in enumerate(zip(names, prices), start=1):
    print(f"{idx}. {name}：NT$ {price}")`,
          relatedLessons: ["4-4"]
        },
        {
          id: "5-6",
          title: "5-6 生成式(comprehension)與產生器(generator)",
          summary: "使用串列/字典/集合生成式精簡建構容器，並認識節省記憶體的產生器運算式。",
          keyPoints: [
            "串列生成式：[x**2 for x in range(6) if x % 2 == 0]",
            "產生器運算式用圓括號 (x**2 for x in range(6))，採惰性求值節省記憶體"
          ],
          browserRunnable: true,
          codeExample: `squares = [x ** 2 for x in range(1, 7) if x % 2 == 0]
word_len = {w: len(w) for w in ["Python", "AI", "Data"]}
gen_sum = sum(x for x in range(1, 101))

print("偶數平方:", squares)
print("字詞長度字典:", word_len)
print("產生器加總 1~100:", gen_sum)`,
          relatedLessons: ["3-4", "5-4"]
        },
        {
          id: "5-7",
          title: "5-7 範例練習",
          summary: "實作費氏數列與字元頻率統計，綜合鍛鍊迴圈與生成式應用。",
          keyPoints: [
            "利用迴圈逐步推導前兩項之和生成費氏數列",
            "搭配條件篩選與統計完成資料整理"
          ],
          browserRunnable: true,
          codeExample: `# 產生前 10 項費氏數列
fib = [0, 1]
while len(fib) < 10:
    fib.append(fib[-1] + fib[-2])
print("費氏數列前 10 項:", fib)`,
          relatedLessons: ["4-4"]
        }
      ]
    },
    {
      id: "CH6",
      number: 6,
      title: "CH6 函式與遞迴",
      category: "flow",
      summary: "深入函式設計、參數傳遞、Lambda、產生器、閉包、裝飾器與遞迴思維。",
      sections: [
        {
          id: "6-1",
          title: "6-1 函式",
          summary: "使用 def 定義可重複使用的函式，降低程式重複度並提升維護性。",
          keyPoints: [
            "函式定義語法：def func_name(params): ... return value",
            "若省略 return，函式預設回傳 None"
          ],
          browserRunnable: true,
          codeExample: `def greet(name):
    return f"你好，{name}！歡迎練習函式。"

print(greet("小美"))`,
          relatedLessons: []
        },
        {
          id: "6-2",
          title: "6-2 函式範例練習",
          summary: "實作常用工具函式（如迴文檢查與清單統計），練習拆解子問題。",
          keyPoints: [
            "一個函式專注完成一項清楚的任務（單一職責原則）",
            "透過呼叫測試多組輸入邊界條件"
          ],
          browserRunnable: true,
          codeExample: `def is_palindrome(text):
    cleaned = text.replace(" ", "").lower()
    return cleaned == cleaned[::-1]

for word in ["level", "Python", "上海自來水來自海上"]:
    print(f"'{word}' 是否為迴文：{is_palindrome(word)}")`,
          relatedLessons: ["1-3"]
        },
        {
          id: "6-3",
          title: "6-3 函式的輸入與輸出",
          summary: "掌握預設參數、關鍵字參數、不定長度參數 *args / **kwargs 與多值回傳。",
          keyPoints: [
            "*args 將多餘位置參數收成 tuple；**kwargs 將關鍵字參數收成 dict",
            "可透過 return a, b 一次回傳多個結果（實質為 tuple）"
          ],
          browserRunnable: true,
          codeExample: `def summarize(*scores, bonus=0):
    adjusted = [s + bonus for s in scores]
    return min(adjusted), max(adjusted), sum(adjusted) / len(adjusted)

low, high, avg = summarize(75, 88, 92, bonus=3)
print(f"最低={low}, 最高={high}, 平均={avg:.1f}")`,
          relatedLessons: []
        },
        {
          id: "6-4",
          title: "6-4 函式的說明文件",
          summary: "使用三引號撰寫 Docstring 說明函式用途、參數與回傳值，並透過 __doc__ 查閱。",
          keyPoints: [
            "置於函式第一行的三引號字串即為 Docstring",
            "可使用 help(func) 或 func.__doc__ 讀取說明文件"
          ],
          browserRunnable: true,
          codeExample: `def calc_area(width, height):
    """計算矩形面積。

    Args:
        width (float): 寬度
        height (float): 高度
    Returns:
        float: 面積結果
    """
    return width * height

print("面積:", calc_area(5, 8))
print("文件說明:\\n" + calc_area.__doc__.strip())`,
          relatedLessons: ["1-1"]
        },
        {
          id: "6-5",
          title: "6-5 函式視為物件",
          summary: "理解 Python 中函式屬於一級物件（First-class Object），可指派給變數、存入容器或作為引數傳遞。",
          keyPoints: [
            "不加括號的函式名稱代表函式物件本身",
            "高階函式（如 sorted(key=...)、map()、filter()）皆善用此特性"
          ],
          browserRunnable: true,
          codeExample: `def apply_action(items, func):
    return [func(x) for x in items]

words = ["  python ", "  STRING "]
print(apply_action(words, str.strip))
print(apply_action(words, lambda s: s.strip().upper()))`,
          relatedLessons: ["2-2", "2-3"]
        },
        {
          id: "6-6",
          title: "6-6 函式lambda",
          summary: "學習匿名單行函式 lambda，適合撰寫簡短的排序規則或回呼邏輯。",
          keyPoints: [
            "語法：lambda 參數: 單一運算式（自動回傳結果，不可含複雜陳述句）",
            "最常搭配 sorted() 的 key 參數指定排序依據"
          ],
          browserRunnable: true,
          codeExample: `products = [("鍵盤", 1200), ("滑鼠", 650), ("螢幕", 4800)]
by_price = sorted(products, key=lambda item: item[1])
print("依價格由低到高:", by_price)`,
          relatedLessons: []
        },
        {
          id: "6-7",
          title: "6-7 產生器(generator)",
          summary: "在函式中使用 yield 關鍵字逐步產出數值，處理大量資料流時可大幅減少記憶體消耗。",
          keyPoints: [
            "呼叫含 yield 的函式會回傳 generator 物件，使用 next() 或 for 迭代取值",
            "每次 yield 會暫停函式並保存區域狀態，下次從暫停處繼續"
          ],
          browserRunnable: true,
          codeExample: `def even_generator(limit):
    for n in range(0, limit + 1, 2):
        yield n

gen = even_generator(10)
print("逐一取出:", next(gen), next(gen))
print("其餘項目:", list(gen))`,
          relatedLessons: []
        },
        {
          id: "6-8",
          title: "6-8 內部函式",
          summary: "在函式內部定義輔助用的巢狀函式（Inner Function），封裝局部邏輯並減少全域命名空間污染。",
          keyPoints: [
            "內部函式可讀取外部函式的區域變數",
            "外部無法直接呼叫內部函式，達成良好封裝性"
          ],
          browserRunnable: true,
          codeExample: `def format_report(title, lines):
    def wrap_line(text):
        return f"  - {text.strip()}"

    body = "\\n".join(wrap_line(line) for line in lines)
    return f"【{title}】\\n{body}"

print(format_report("待辦清單", [" 學習函式 ", " 練習切片 "]))`,
          relatedLessons: ["3-4"]
        },
        {
          id: "6-9",
          title: "6-9 closure 函式",
          summary: "認識閉包（Closure）：內部函式記住並保留外部函式的自由變數狀態，即使外部函式已執行完畢。",
          keyPoints: [
            "構成閉包三條件：巢狀函式、引用外部變數、外部函式回傳內部函式",
            "若需修改外層變數，須使用 nonlocal 關鍵字"
          ],
          browserRunnable: true,
          codeExample: `def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print("double(7) =", double(7), "| triple(7) =", triple(7))`,
          relatedLessons: []
        },
        {
          id: "6-10",
          title: "6-10 Decorator(裝飾器)",
          summary: "學習以 @decorator 語法在不修改原函式程式碼的前提下，為函式擴充日誌、計時或權限檢查功能。",
          keyPoints: [
            "裝飾器本質上是接收函式並回傳包裝函式的高階函式",
            "使用 functools.wraps 保留原函式的名稱與說明文件"
          ],
          browserRunnable: true,
          codeExample: `from functools import wraps

def log_call(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"[LOG] 呼叫函式：{func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"[LOG] 回傳結果：{result}")
        return result
    return wrapper

@log_call
def add(a, b):
    return a + b

add(12, 30)`,
          relatedLessons: []
        },
        {
          id: "6-11",
          title: "6-11 遞迴",
          summary: "理解函式呼叫自身的遞迴（Recursion）思維，必備「終止條件（Base Case）」與「遞迴步驟」。",
          keyPoints: [
            "沒有正確終止條件會觸發 RecursionError",
            "適合處理階層計算、樹狀目錄走訪與分治演算法"
          ],
          browserRunnable: true,
          codeExample: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("5! =", factorial(5))
print("6! =", factorial(6))`,
          relatedLessons: []
        }
      ]
    },
    {
      id: "CH7",
      number: 7,
      title: "CH7 模組、套件與獨立程式",
      category: "structure",
      summary: "學習模組匯入機制、套件目錄結構與 __name__ == '__main__' 獨立腳本規範。",
      sections: [
        {
          id: "7-1",
          title: "7-1 模組",
          summary: "每個 .py 檔案即是一個模組（Module），學習 import、from ... import 與 as 別名匯入方式。",
          keyPoints: [
            "使用 import math 或 from math import sqrt 匯入功能",
            "使用 import statistics as stats 簡化命名並避免衝突"
          ],
          browserRunnable: true,
          codeExample: `import math
from statistics import mean

nums = [10, 20, 30, 40]
print("平均數:", mean(nums))
print("開根號 144:", math.sqrt(144))`,
          relatedLessons: []
        },
        {
          id: "7-2",
          title: "7-2 套件",
          summary: "了解將多個相關模組組織為套件（Package）資料夾的結構，以及 __init__.py 的角色。",
          keyPoints: [
            "套件是以資料夾階層管理的模組集合，例如 my_pkg/utils.py",
            "透過 __init__.py 控制套件初始化與公開匯出介面"
          ],
          browserRunnable: true,
          codeExample: `# 專案常見套件目錄結構示範
structure = """
my_project/
├── main.py
└── my_pkg/
    ├── __init__.py
    ├── string_utils.py
    └── math_utils.py
"""
print("標準 Python 套件結構：" + structure)`,
          relatedLessons: []
        },
        {
          id: "7-3",
          title: "7-3 腳本程式",
          summary: "掌握 if __name__ == '__main__': 入口保護寫法與 sys.argv 命令列參數處理。",
          keyPoints: [
            "直接執行檔案時 __name__ 為 '__main__'；被匯入時為模組名稱",
            "將測試與主程式放於入口保護下，讓模組同時可被匯入與獨立執行"
          ],
          browserRunnable: true,
          codeExample: `def run_task(target="Python"):
    print(f"執行獨立腳本任務：處理 {target}")

if __name__ == "__main__":
    run_task("CH7 腳本示範")`,
          relatedLessons: []
        }
      ]
    },
    {
      id: "CH8",
      number: 8,
      title: "CH8 類別與例外",
      category: "structure",
      summary: "建立物件導向程式設計（OOP）基礎，並學習完善的例外捕捉與錯誤防禦機制。",
      sections: [
        {
          id: "8-1",
          title: "8-1 類別",
          summary: "學習使用 class 定義類別、__init__ 建構子、實體屬性與方法，以及繼承與 __str__ 表示法。",
          keyPoints: [
            "類別名稱採大駝峰（PascalCase），方法第一個參數慣例為 self",
            "子類別可繼承父類別屬性與方法，並以 super() 呼叫父類別建構子"
          ],
          browserRunnable: true,
          codeExample: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def is_passed(self):
        return self.score >= 60

    def __str__(self):
        return f"Student(name={self.name}, score={self.score})"

s = Student("王小明", 85)
print(s, "| 是否及格:", s.is_passed())`,
          relatedLessons: []
        },
        {
          id: "8-2",
          title: "8-2 例外(exception)",
          summary: "使用 try / except / else / finally 優雅處理執行期錯誤，並可透過 raise 主動拋出例外。",
          keyPoints: [
            "明確捕捉特定例外型別（如 ValueError、ZeroDivisionError），避免裸寫 except:",
            "finally 區塊無論是否發生例外都會執行，適合釋放資源"
          ],
          browserRunnable: true,
          codeExample: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        return "錯誤：除數不可為 0"
    else:
        return f"結果：{result:.2f}"

print(safe_divide(10, 4))
print(safe_divide(10, 0))`,
          relatedLessons: ["3-1", "4-2"]
        }
      ]
    },
    {
      id: "CH9",
      number: 9,
      title: "CH9 進階字串處理",
      category: "structure",
      summary: "深入字元編碼本質（ASCII、Unicode、UTF-8）與正規表示式實戰，與本站階段五深度連動。",
      sections: [
        {
          id: "9-1",
          title: "9-1 ASCII 編碼",
          summary: "認識 7 位元 ASCII 編碼表（0~127），並使用 ord() 與 chr() 進行英數字元與碼位換算。",
          keyPoints: [
            "ASCII 涵蓋英文字母、數字與常見符號，如 'A'=65、'a'=97、'0'=48",
            "大小寫英文字母碼位差值固定為 32"
          ],
          browserRunnable: true,
          codeExample: `for ch in ["A", "Z", "a", "0"]:
    print(f"字元 '{ch}' -> ASCII 碼位: {ord(ch)}")
print("碼位 66 對應字元:", chr(66))`,
          relatedLessons: ["5-2"]
        },
        {
          id: "9-2",
          title: "9-2 Unicode 編碼",
          summary: "理解 Python 3 原生 Unicode 字串與 UTF-8 位元組編碼（encode/decode）之間的本質差異。",
          keyPoints: [
            "Python str 儲存的是 Unicode 字元序列，中文與英文皆佔 1 個索引長度",
            "UTF-8 採變動長度編碼：英文佔 1 byte、常用繁體中文佔 3 bytes",
            "字串索引絕不等同於 UTF-8 位元組位置"
          ],
          browserRunnable: true,
          codeExample: `text = "Python台灣"
utf8_bytes = text.encode("utf-8")

print("字元數 len(text):", len(text))
print("UTF-8 位元組數:", len(utf8_bytes))
print("解碼還原:", utf8_bytes.decode("utf-8"))`,
          relatedLessons: ["4-3", "5-2"]
        },
        {
          id: "9-3",
          title: "9-3 正規表示式(regular expression)",
          summary: "運用 re 模組的 search、findall、sub 與原生字串 r'' 進行樣式搜尋、擷取與格式驗證。",
          keyPoints: [
            "撰寫 pattern 務必使用原生字串 r'...' 避免反斜線跳脫干擾",
            "常用語法：\\d（數字）、\\w（英數底線）、\\s（空白）、+（一次以上）"
          ],
          browserRunnable: true,
          codeExample: `import re

text = "客服信箱：help@example.com，聯絡電話：0912-345678"
email = re.search(r"[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}", text)
mobile = re.search(r"09\\d{2}-?\\d{6}", text)

print("擷取信箱:", email.group() if email else "無")
print("擷取手機:", mobile.group() if mobile else "無")`,
          relatedLessons: ["5-3"]
        }
      ]
    },
    {
      id: "CH10",
      number: 10,
      title: "CH10 資料夾與檔案",
      category: "structure",
      summary: "學習 pathlib/os 路徑操作、with 上下文管理器與純文字、CSV、二進位檔案讀寫。",
      sections: [
        {
          id: "10-1",
          title: "10-1 資料夾與檔案相關模組",
          summary: "使用現代化的 pathlib.Path 與 os 模組處理跨平台路徑組合、副檔名解析與目錄列舉。",
          keyPoints: [
            "pathlib.Path 支援以 / 運算子安全串接跨平台路徑",
            "提供 .name、.stem、.suffix、.exists() 等直覺屬性與方法"
          ],
          browserRunnable: true,
          codeExample: `from pathlib import Path

p = Path("data") / "reports" / "sales_2026.csv"
print("完整路徑:", p)
print("檔名:", p.name, "| 主檔名:", p.stem, "| 副檔名:", p.suffix)`,
          relatedLessons: ["3-3"]
        },
        {
          id: "10-2",
          title: "10-2 存取文字檔",
          summary: "使用 with open(..., encoding='utf-8') 安全讀寫文字檔，確保檔案自動關閉且中文不亂碼。",
          keyPoints: [
            "處理繁體中文檔案務必明確指定 encoding='utf-8'",
            "with 區塊結束時會自動呼叫 close()，避免檔案鎖定"
          ],
          browserRunnable: true,
          codeExample: `import io

# 以記憶體文字流示範 with 讀寫行為（本機可替換為 open("note.txt", "w", encoding="utf-8")）
buf = io.StringIO()
buf.write("第一行：Python 檔案讀寫\\n")
buf.write("第二行：務必指定 UTF-8 編碼\\n")

buf.seek(0)
for idx, line in enumerate(buf, start=1):
    print(f"Line {idx}: {line.strip()}")`,
          relatedLessons: ["4-3", "5-2"]
        },
        {
          id: "10-3",
          title: "10-3 存取csv 檔",
          summary: "透過標準庫 csv.reader 與 csv.DictReader 解析與輸出逗號分隔表格資料。",
          keyPoints: [
            "csv.DictReader 會自動以首列作為鍵名，存取欄位更具可讀性",
            "在 Windows 寫入 CSV 時建議加上 newline='' 避免多餘空行"
          ],
          browserRunnable: true,
          codeExample: `import csv
import io

csv_text = "姓名,城市,分數\\n小明,台北,90\\n小華,高雄,85\\n"
reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(f"{row['姓名']} ({row['城市']}) -> {row['分數']} 分")`,
          relatedLessons: ["6-4"]
        },
        {
          id: "10-4",
          title: "10-4 存取二進位檔",
          summary: "使用 'rb' / 'wb' 模式讀寫圖片、音訊或序列化位元組資料，理解 bytes 與 str 的區別。",
          keyPoints: [
            "二進位模式不可指定 encoding 參數，讀寫單位皆為 bytes",
            "適合處理非純文字檔案或網路封包資料"
          ],
          browserRunnable: true,
          codeExample: `import io

raw_bytes = "Python二進位示範".encode("utf-8")
binary_stream = io.BytesIO(raw_bytes)

chunk = binary_stream.read(6)
rest = binary_stream.read()
print("前 6 位元組:", chunk)
print("其餘位元組解碼:", rest.decode("utf-8"))`,
          relatedLessons: ["5-2"]
        }
      ]
    },
    {
      id: "CH11",
      number: 11,
      title: "CH11 標準函式庫",
      category: "practice",
      summary: "善用 Python 內建強大工具：sys/os、itertools、datetime、collections 與資料夾備份實作。",
      sections: [
        {
          id: "11-1",
          title: "11-1 系統相關的模組",
          summary: "運用 sys 與 os 查詢系統平台、Python 路徑與環境變數設定。",
          keyPoints: [
            "sys.version、sys.platform 查詢執行環境資訊",
            "os.environ.get('KEY', 'default') 安全讀取環境變數"
          ],
          browserRunnable: true,
          codeExample: `import os
import sys

print("作業系統平台:", sys.platform)
print("模組搜尋路徑數量:", len(sys.path))
print("讀取自訂環境變數:", os.environ.get("APP_ENV", "development"))`,
          relatedLessons: []
        },
        {
          id: "11-2",
          title: "11-2 可迭代的函式庫",
          summary: "使用 itertools 提供的高效組合工具（chain、combinations、permutations、islice）。",
          keyPoints: [
            "itertools 回傳惰性迭代器，處理大量排列組合不爆記憶體",
            "combinations 取組合（不計順序）、permutations 取排列（計順序）"
          ],
          browserRunnable: true,
          codeExample: `import itertools

items = ["A", "B", "C"]
print("兩兩組合:", list(itertools.combinations(items, 2)))
print("串接多序列:", list(itertools.chain([1, 2], [3, 4])))`,
          relatedLessons: []
        },
        {
          id: "11-3",
          title: "11-3 時間函式庫",
          summary: "使用 datetime、timedelta 與 strftime/strptime 進行日期運算與格式字串互轉。",
          keyPoints: [
            "datetime.now() 取得目前時間，timedelta(days=7) 計算日期加減",
            "strftime() 將日期轉字串，strptime() 將字串解析為日期物件"
          ],
          browserRunnable: true,
          codeExample: `from datetime import datetime, timedelta

base = datetime(2026, 12, 24, 9, 30)
next_week = base + timedelta(days=7)
print("基準日期:", base.strftime("%Y-%m-%d %H:%M"))
print("七天之後:", next_week.strftime("%Y/%m/%d"))`,
          relatedLessons: ["4-1"]
        },
        {
          id: "11-4",
          title: "11-4 collections 套件",
          summary: "認識進階容器 Counter（頻率計數）、defaultdict（自動初始化）與 namedtuple。",
          keyPoints: [
            "Counter(seq).most_common(3) 一行找出出現頻率前三名",
            "defaultdict(list) 在分組歸類資料時免去檢查鍵是否存在"
          ],
          browserRunnable: true,
          codeExample: `from collections import Counter, defaultdict

counts = Counter("abracadabra")
print("前三大字元:", counts.most_common(3))

groups = defaultdict(list)
for city, name in [("台北", "小明"), ("台中", "小華"), ("台北", "小美")]:
    groups[city].append(name)
print("依城市分組:", dict(groups))`,
          relatedLessons: ["4-4", "6-2"]
        },
        {
          id: "11-5",
          title: "11-5 綜合應用—備份資料夾",
          summary: "結合 datetime 時間戳記與 zipfile / shutil 建立自動化資料夾壓縮備份流程。",
          keyPoints: [
            "以 YYYYMMDD_HHMMSS 命名備份檔避免覆蓋舊檔",
            "zipfile 可將多檔案打包為單一 .zip 壓縮檔"
          ],
          browserRunnable: true,
          codeExample: `import io
import zipfile
from datetime import datetime

timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
backup_name = f"backup_{timestamp}.zip"

mem_zip = io.BytesIO()
with zipfile.ZipFile(mem_zip, "w", zipfile.ZIP_DEFLATED) as zf:
    zf.writestr("readme.txt", "Python 自動備份測試內容")

with zipfile.ZipFile(mem_zip, "r") as zf:
    print("建立備份檔名:", backup_name)
    print("壓縮檔內檔案清單:", zf.namelist())`,
          relatedLessons: []
        }
      ]
    },
    {
      id: "CH12",
      number: 12,
      title: "CH12 擷取網頁資料",
      category: "practice",
      summary: "學習 HTTP 請求模組，並掌握 JSON、XML 與 HTML（Beautiful Soup）資料解析。",
      sections: [
        {
          id: "12-1",
          title: "12-1 模組urllib.request、urllib.response 與requests",
          summary: "了解內建 urllib.request 與廣受歡迎的第三方套件 requests 如何發送 HTTP GET/POST 請求。",
          keyPoints: [
            "urllib.request 為標準庫不須額外安裝；requests 語法更精簡直覺",
            "發送請求務必設定 timeout 與檢查 status_code == 200",
            "本機安裝指令：pip install requests"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install requests
import requests

url = "https://httpbin.org/get"
resp = requests.get(url, params={"course": "python"}, timeout=10)
print("HTTP 狀態碼:", resp.status_code)
print("回傳 JSON:", resp.json())`,
          relatedLessons: []
        },
        {
          id: "12-2",
          title: "12-2 存取JSON",
          summary: "使用標準庫 json 的 loads/dumps 與 load/dump 在 Python 字典與 JSON 字串間轉換。",
          keyPoints: [
            "json.loads() 解析 JSON 字串為 Python dict/list",
            "json.dumps(data, ensure_ascii=False, indent=2) 讓繁體中文正常顯示不轉跳脫碼"
          ],
          browserRunnable: true,
          codeExample: `import json

raw_json = '{"station": "捷運市政府站", "available": 18, "spaces": 12}'
data = json.loads(raw_json)
print("場站:", data["station"], "| 可借車輛:", data["available"])

pretty = json.dumps(data, ensure_ascii=False, indent=2)
print("格式化輸出:\\n" + pretty)`,
          relatedLessons: ["6-4"]
        },
        {
          id: "12-3",
          title: "12-3 存取XML",
          summary: "透過標準庫 xml.etree.ElementTree 解析階層式 XML 資料與擷取節點屬性與文字。",
          keyPoints: [
            "ET.fromstring() 解析 XML 字串，findall() 與 find() 查詢子節點",
            "以 .text 取得標籤文字，以 .attrib 或 .get() 取得屬性"
          ],
          browserRunnable: true,
          codeExample: `import xml.etree.ElementTree as ET

xml_data = """
<catalog>
  <book id="1"><title>Python 入門</title><price>480</price></book>
  <book id="2"><title>資料分析實戰</title><price>560</price></book>
</catalog>
"""
root = ET.fromstring(xml_data)
for book in root.findall("book"):
    print(f"[{book.get('id')}] {book.find('title').text} - NT$ {book.find('price').text}")`,
          relatedLessons: []
        },
        {
          id: "12-4",
          title: "12-4 使用套件Beautiful Soup 存取HTML",
          summary: "學習使用 BeautifulSoup 解析 HTML DOM 結構，搭配 find_all() 與 CSS 選擇器 select() 擷取網頁內容。",
          keyPoints: [
            "本機安裝指令：pip install beautifulsoup4 lxml",
            "soup.select('css_selector') 可直接沿用前端 CSS 選擇器語法"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install beautifulsoup4
from bs4 import BeautifulSoup

html = """
<html><body>
  <h1 class="title">Python 課程公告</h1>
  <ul><li>第一章</li><li>第二章</li></ul>
</body></html>
"""
soup = BeautifulSoup(html, "html.parser")
print("標題:", soup.select_one("h1.title").get_text(strip=True))
print("項目:", [li.get_text(strip=True) for li in soup.select("ul li")])`,
          relatedLessons: []
        }
      ]
    },
    {
      id: "CH13",
      number: 13,
      title: "CH13 關聯式資料庫",
      category: "practice",
      summary: "掌握關聯式資料庫概念、SQL 基本語法、內建 SQLite 以及 MySQL / SQLAlchemy 整合。",
      sections: [
        {
          id: "13-1",
          title: "13-1 關聯式資料庫概論",
          summary: "理解資料表（Table）、紀錄（Row）、欄位（Column）、主鍵（Primary Key）與外來鍵（Foreign Key）。",
          keyPoints: [
            "主鍵唯一識別每一筆資料列，避免資料重複",
            "透過外來鍵關聯多張資料表，降低資料冗餘並維持一致性"
          ],
          browserRunnable: true,
          codeExample: `schema = {
    "students": ["id (PK)", "name", "email"],
    "enrollments": ["id (PK)", "student_id (FK)", "course_name", "score"]
}
for table, cols in schema.items():
    print(f"資料表 {table}: {', '.join(cols)}")`,
          relatedLessons: []
        },
        {
          id: "13-2",
          title: "13-2 SQL 語法",
          summary: "掌握資料庫核心 CRUD 指令：CREATE TABLE、INSERT、SELECT ... WHERE ... ORDER BY、UPDATE 與 DELETE。",
          keyPoints: [
            "查詢使用 SELECT ... FROM ... WHERE ... 篩選條件",
            "執行 UPDATE 與 DELETE 時務必確認 WHERE 條件，避免誤改整張表"
          ],
          browserRunnable: true,
          codeExample: `sql_examples = [
    "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, score INTEGER);",
    "INSERT INTO users (name, score) VALUES ('小明', 92);",
    "SELECT name, score FROM users WHERE score >= 80 ORDER BY score DESC;"
]
for idx, stmt in enumerate(sql_examples, 1):
    print(f"{idx}. {stmt}")`,
          relatedLessons: []
        },
        {
          id: "13-3",
          title: "13-3 存取SQLite",
          summary: "使用 Python 內建 sqlite3 模組建立資料表、以參數化查詢（?）防範 SQL Injection 並讀取結果。",
          keyPoints: [
            "Python 內建 sqlite3，不須額外安裝資料庫伺服器",
            "永遠使用參數化佔位符 (?) 傳入值，切勿直接字串拼接 SQL"
          ],
          browserRunnable: true,
          codeExample: `import sqlite3

with sqlite3.connect(":memory:") as conn:
    cur = conn.cursor()
    cur.execute("CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT, hours INTEGER)")
    cur.executemany(
        "INSERT INTO courses (title, hours) VALUES (?, ?)",
        [("字串基礎", 2), ("正規表示式", 3), ("SQLite 實作", 2)]
    )
    for row in cur.execute("SELECT id, title, hours FROM courses ORDER BY hours DESC"):
        print(row)`,
          relatedLessons: []
        },
        {
          id: "13-4",
          title: "13-4 Mysql資料庫",
          summary: "認識開源關聯式資料庫 MySQL 的架構、連線參數（Host, Port, User, Database）與 UTF-8mb4 字元集設定。",
          keyPoints: [
            "MySQL 預設埠號為 3306，適合多人並行存取的正式專案",
            "建立資料庫建議使用 utf8mb4 編碼，完整支援繁體中文與 Emoji"
          ],
          browserRunnable: true,
          codeExample: `mysql_config = {
    "host": "127.0.0.1",
    "port": 3306,
    "database": "python_learn_db",
    "charset": "utf8mb4"
}
print("MySQL 連線設定範例:", mysql_config)`,
          relatedLessons: ["5-2"]
        },
        {
          id: "13-5",
          title: "13-5 使用SQLAlchemy與PyMySql存取Mysql",
          summary: "了解透過 SQLAlchemy ORM/Engine 搭配 PyMySQL 驅動程式連線 MySQL 並執行安全參數化查詢。",
          keyPoints: [
            "本機安裝指令：pip install sqlalchemy pymysql",
            "連線字串格式：mysql+pymysql://user:password@host:3306/db_name?charset=utf8mb4",
            "機密密碼應透過環境變數載入，切勿寫死在程式碼中"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install sqlalchemy pymysql
import os
from sqlalchemy import create_engine, text

db_url = os.environ.get(
    "MYSQL_URL",
    "mysql+pymysql://user:password@127.0.0.1:3306/youbike_db?charset=utf8mb4"
)
engine = create_engine(db_url, echo=False)
with engine.connect() as conn:
    rows = conn.execute(text("SELECT NOW() AS server_time"))
    print(rows.mappings().all())`,
          relatedLessons: []
        }
      ]
    },
    {
      id: "CH14",
      number: 14,
      title: "CH14 第三方模組",
      category: "practice",
      summary: "介紹 pip 套件管理與常見領域第三方套件：影像處理 Pillow、數值計算 NumPy 與中文斷詞 jieba。",
      sections: [
        {
          id: "14-1",
          title: "14-1 推薦的第三方模組",
          summary: "認識 PyPI 生態系與 pip / venv 虛擬環境管理，快速查找與安裝優質開源套件。",
          keyPoints: [
            "使用 python -m venv .venv 隔離各專案套件版本",
            "以 pip freeze > requirements.txt 紀錄專案相依清單"
          ],
          browserRunnable: true,
          codeExample: `recommended = {
    "網頁請求": ["requests", "beautifulsoup4"],
    "資料分析": ["numpy", "pandas", "matplotlib"],
    "影像處理": ["Pillow"],
    "中文斷詞": ["jieba"]
}
for domain, pkgs in recommended.items():
    print(f"{domain}: {', '.join(pkgs)}")`,
          relatedLessons: []
        },
        {
          id: "14-2",
          title: "14-2 圖片處理",
          summary: "使用 Pillow（PIL）載入圖片、調整尺寸縮放、裁切、旋轉與轉檔儲存。",
          keyPoints: [
            "本機安裝指令：pip install Pillow",
            "Image.open() 讀圖、thumbnail() 等比例縮圖、save() 輸出圖片"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install Pillow
from PIL import Image

img = Image.open("sample.jpg")
print("原始尺寸:", img.size, "格式:", img.format)
img.thumbnail((800, 800))
img.save("sample_thumb.jpg")`,
          relatedLessons: []
        },
        {
          id: "14-3",
          title: "14-3 數學相關",
          summary: "介紹科學運算基礎套件 NumPy 與標準庫 math/decimal，進行向量運算與高精度數值處理。",
          keyPoints: [
            "本機安裝指令：pip install numpy",
            "NumPy ndarray 支援向量化運算，效能遠勝純 Python 迴圈"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install numpy
import numpy as np

scores = np.array([78, 85, 92, 66, 95])
print("平均:", np.mean(scores))
print("標準差:", np.std(scores))
print("全體加 5 分:", scores + 5)`,
          relatedLessons: []
        },
        {
          id: "14-4",
          title: "14-4 斷詞處理",
          summary: "使用 jieba 套件對繁體中文句子進行分詞，並搭配 Counter 進行中文詞頻統計。",
          keyPoints: [
            "本機安裝指令：pip install jieba",
            "可透過 jieba.add_word() 或載入繁體詞典提升斷詞準確度"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install jieba
import jieba
from collections import Counter

text = "台北 YouBike 微笑單車讓通勤與旅遊都非常方便"
words = [w for w in jieba.cut(text) if len(w.strip()) > 1]
print("斷詞結果:", words)
print("詞頻:", Counter(words).most_common(5))`,
          relatedLessons: ["4-3", "6-2"]
        }
      ]
    },
    {
      id: "CH15",
      number: 15,
      title: "CH15 資料蒐集與分析",
      category: "practice",
      summary: "整合網路擷取、JSON 解析、資料庫儲存與視覺化圖表，完成 YouBike 公開資料分析專題。",
      sections: [
        {
          id: "15-1",
          title: "15-1 下載YouBike資料與分析",
          summary: "從政府開放資料平台取得 YouBike JSON 即時資訊，篩選行政區並計算各站可借車輛與空位率。",
          keyPoints: [
            "解析每站關鍵欄位：站名（sna）、行政區（sarea）、可借車數（available_rent_bikes）、可還空位（available_return_bikes）",
            "可先於瀏覽器用模擬 JSON 測試篩選與排序邏輯，再銜接本機 requests 下載"
          ],
          browserRunnable: true,
          codeExample: `import json

# 模擬 YouBike 2.0 開放資料 JSON 結構
sample_json = """
[
  {"sna": "YouBike2.0_捷運市政府站", "sarea": "信義區", "available_rent_bikes": 18, "available_return_bikes": 12},
  {"sna": "YouBike2.0_臺大資訊大樓", "sarea": "大安區", "available_rent_bikes": 5, "available_return_bikes": 25},
  {"sna": "YouBike2.0_台北101", "sarea": "信義區", "available_rent_bikes": 22, "available_return_bikes": 8}
]
"""
stations = json.loads(sample_json)
xinyi = [s for s in stations if s["sarea"] == "信義區"]

for s in sorted(xinyi, key=lambda x: x["available_rent_bikes"], reverse=True):
    name = s["sna"].replace("YouBike2.0_", "")
    print(f"{name:<8} | 可借: {s['available_rent_bikes']:>2} 輛 | 空位: {s['available_return_bikes']:>2} 格")`,
          relatedLessons: ["3-4", "4-1"]
        },
        {
          id: "15-2",
          title: "15-2 資料儲存到MySQL資料庫",
          summary: "設計 YouBike 站點即時紀錄表，將解析後的開放資料批次寫入 MySQL 資料庫以便後續歷史追蹤。",
          keyPoints: [
            "使用 SQLAlchemy + PyMySQL 執行批次參數化 INSERT 寫入",
            "記錄擷取時間欄位（captured_at），方便分析尖峰離峰借還趨勢"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install sqlalchemy pymysql
import os
from sqlalchemy import create_engine, text

db_url = os.environ.get("MYSQL_URL", "mysql+pymysql://user:pass@127.0.0.1:3306/youbike_db?charset=utf8mb4")
engine = create_engine(db_url)

records = [
    {"sna": "捷運市政府站", "sarea": "信義區", "bikes": 18, "spaces": 12},
    {"sna": "台北101", "sarea": "信義區", "bikes": 22, "spaces": 8}
]

insert_sql = text(
    "INSERT INTO youbike_status (station_name, area, available_bikes, empty_spaces) "
    "VALUES (:sna, :sarea, :bikes, :spaces)"
)
with engine.begin() as conn:
    conn.execute(insert_sql, records)
print(f"成功寫入 {len(records)} 筆 YouBike 資料")`,
          relatedLessons: []
        },
        {
          id: "15-3",
          title: "15-3 製作YouBike剩餘車位數與可用車輛數圖表",
          summary: "使用 Matplotlib 繪製各場站的「可用車輛數」與「剩餘車位數」分組長條圖，直覺呈現站點供需狀態。",
          keyPoints: [
            "本機安裝指令：pip install matplotlib",
            "在 Windows 顯示中文字型需設定 plt.rcParams['font.sans-serif'] = ['Microsoft JhengHei']",
            "並排長條圖可清楚對比單車供給與空位容量"
          ],
          browserRunnable: false,
          codeExample: `# 需於本機執行：pip install matplotlib
import matplotlib.pyplot as plt

plt.rcParams["font.sans-serif"] = ["Microsoft JhengHei"]
plt.rcParams["axes.unicode_minus"] = False

stations = ["捷運市政府站", "臺大資訊大樓", "台北101"]
bikes = [18, 5, 22]
spaces = [12, 25, 8]

x = range(len(stations))
width = 0.35

plt.figure(figsize=(8, 4.5))
plt.bar([i - width / 2 for i in x], bikes, width=width, label="可用車輛數")
plt.bar([i + width / 2 for i in x], spaces, width=width, label="剩餘車位數")
plt.xticks(list(x), stations)
plt.ylabel("數量")
plt.title("YouBike 場站可用車輛數與剩餘車位數比較")
plt.legend()
plt.tight_layout()
plt.savefig("youbike_chart.png")`,
          relatedLessons: []
        }
      ]
    }
  ],

  /**
   * 輔助方法：取得所有小節的扁平清單（依 CH1 ~ CH15 順序）
   */
  getAllSections() {
    const list = [];
    this.chapters.forEach(ch => {
      ch.sections.forEach(sec => {
        list.push({ ...sec, chapterId: ch.id, chapterTitle: ch.title, chapterNumber: ch.number });
      });
    });
    return list;
  },

  /**
   * 輔助方法：依小節 ID（如 "9-3"）取得小節與所屬章節
   */
  getSectionById(sectionId) {
    for (const ch of this.chapters) {
      const sec = ch.sections.find(s => s.id === sectionId);
      if (sec) {
        return { chapter: ch, section: sec };
      }
    }
    return null;
  }
};

window.TOC_DATA = TOC_DATA;
