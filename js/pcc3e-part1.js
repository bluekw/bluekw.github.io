/**
 * 《Python 程式設計：從入門到實踐（第 3 版）》課程資料庫 — 上冊（CH1 ～ CH11）
 * 參考原書 Eric Matthes（第 3 版）第一部分「基礎知識」
 * 包含 2 個階段（stageId: 201 ~ 202）、共 11 個單元。
 */

const PCC3E_PART1 = {
  stages: [
    {
      id: 201,
      categoryId: "pcc3e",
      shortLabel: "基礎上",
      badgeClass: "stage-1",
      title: "第一部分上：環境、變數、容器與流程控制 (CH1–CH7)",
      enTitle: "Part 1A: Basics, Lists, Conditions, Dicts & Loops",
      description: "從 VS Code 與終端機環境起步，紮實掌握第 3 版字串新方法、串列 CRUD 與排序、元組、PEP 8、if 條件、字典巢狀結構與 while 迴圈控制。",
      lessonIds: ["pcc-ch01", "pcc-ch02", "pcc-ch03", "pcc-ch04", "pcc-ch05", "pcc-ch06", "pcc-ch07"]
    },
    {
      id: 202,
      categoryId: "pcc3e",
      shortLabel: "基礎下",
      badgeClass: "stage-2",
      title: "第一部分下：函式、類別、pathlib 與 pytest (CH8–CH11)",
      enTitle: "Part 1B: Functions, Classes, Files & Testing",
      description: "進階掌握函式模組化、物件導向繼承與組合，以及第 3 版核心更新：使用 pathlib 讀寫檔案與 JSON，並以業界標準 pytest 撰寫自動化測試。",
      lessonIds: ["pcc-ch08", "pcc-ch09", "pcc-ch10", "pcc-ch11"]
    }
  ],

  lessons: {
    "pcc-ch01": {
      id: "pcc-ch01",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 1 章：起步（環境建置與 VS Code）",
      enTitle: "Chapter 1: Getting Started",
      difficulty: "入門",
      estTime: "15 分鐘",
      objectives: [
        "確認本機安裝 Python 3.9+（建議 3.11+）並了解 Windows PATH 設定",
        "區分互動式直譯器（REPL `>>>`）與執行 `.py` 腳本檔案",
        "掌握 Windows（CMD/PowerShell）與 Ubuntu/WSL/macOS 的終端機執行指令",
        "學會閱讀初步 Traceback 錯誤訊息並建立排錯思維"
      ],
      syntax: `# [Windows CMD / PowerShell] 查詢版本與執行程式
python --version
python hello_world.py

# [Ubuntu / WSL / macOS Terminal] 統一使用 python3
python3 --version
python3 hello_world.py`,
      description: `第 3 版全面改用 **VS Code** 搭配 Microsoft 官方 Python 擴充功能作為開發環境。

1. **安裝關鍵提醒（Windows）**：執行 python.org 官方安裝程式時務必勾選底部 \`Add python.exe to PATH\`；若忘記勾選可改用內建啟動器 \`py\` 或重新執行安裝檔修正。
2. **命名慣例**：Python 腳本檔名一律採全小寫加底線（如 \`hello_world.py\`），避免空格或中文造成跨平台路徑問題。
3. **排錯心法**：遇到 Traceback 先看最後一行的錯誤型別與行號；Python 嚴格區分大小寫，但**不會檢查字串引號內的英文拼字**。`,
      codeSnippet: `# 第 1 章：第一個 Python 程式與環境語法驗證
greeting = "Hello Python world!"
editor = "VS Code"
print(greeting)
print(f"Recommended Editor: {editor}")`,
      expectedOutput: `Hello Python world!
Recommended Editor: VS Code`,
      lineExplanations: [
        { line: 'greeting = "Hello Python world!"', desc: '建立字串變數，引號內文字由直譯器原樣保存。' },
        { line: 'print(greeting)', desc: '呼叫內建函式 print() 輸出結果至終端機（注意須全小寫）。' },
        { line: 'print(f"Recommended Editor: {editor}")', desc: '使用 f-string 將變數直接嵌入輸出字串。' }
      ],
      commonMistakes: [
        {
          error: "Windows 終端機顯示「'python' 不是內部或外部命令」",
          why: "安裝 Python 時忘記勾選 Add Python to PATH，導致系統找不到執行檔。",
          fix: "重新執行官方安裝程式選 Modify 勾選加入環境變數，並重開終端機，或改用 `py` 指令。"
        },
        {
          error: "將 print 誤寫成 Print 引發 NameError",
          why: "Python 識別字嚴格區分大小寫。",
          fix: "確認內建函式皆為小寫 `print()`。"
        }
      ],
      basicPractice: {
        question: "建立一個變數 `course_name = 'Python Crash Course 3E'` 並印出 `Welcome to Python Crash Course 3E!`。",
        hint: "搭配 f-string 與 `print()` 輸出。",
        solution: `course_name = "Python Crash Course 3E"
print(f"Welcome to {course_name}!")`
      },
      advancedChallenge: {
        question: "在單一 `print()` 中使用換行符 `\\n` 印出 3 行自己的學習目標清單。",
        hint: "在字串中插入 `\\n` 即可換行。",
        solution: `print("1. 熟悉語法\\n2. 撰寫自動化測試\\n3. 完成實戰專案")`
      }
    },

    "pcc-ch02": {
      id: "pcc-ch02",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 2 章：變數與簡單資料型別",
      enTitle: "Chapter 2: Variables and Simple Data Types",
      difficulty: "入門",
      estTime: "20 分鐘",
      objectives: [
        "建立「變數是標籤而非盒子」的正確認知與命名規範",
        "熟練字串大小寫轉換、f-string、strip 空白清理",
        "掌握第 3 版新增的 `removeprefix()` 與 `removesuffix()` 方法",
        "理解浮點數精度特性、數字底線分組、多重賦值與常數約定"
      ],
      syntax: `# 第 3 版新增（Python 3.9+）：移除前綴與後綴
simple_url = "https://nostarch.com".removeprefix("https://")
stem = "python_notes.txt".removesuffix(".txt")

# 數字底線分組、多重賦值、常數全大寫約定
universe_age = 14_000_000_000
x, y, z = 0, 0, 0
MAX_CONNECTIONS = 5000`,
      description: `在 Python 內部，**變數是貼在資料物件上的標籤**；重新賦值時只是改貼標籤。

1. **字串不可變性**：呼叫 \`.strip()\`、\`.removeprefix()\` 或 \`.removesuffix()\` 只會回傳新字串，必須重新賦值才會永久生效。
2. **數值與除法規則**：在 Python 3 中，除法 \`/\` 的結果**永遠是浮點數**（如 \`4 / 2\` 為 \`2.0\`）；浮點數因二進位 IEEE 754 表示法可能出現 \`0.30000000000000004\`，顯示時可用 \`f"{val:.2f}"\` 控制小數位。
3. **Python 之禪（\`import this\`）**：優美勝於醜陋、簡潔勝於複雜、可讀性至關重要。`,
      codeSnippet: `name = "  ada lovelace  "
clean_name = name.strip().title()
url = "https://nostarch.com".removeprefix("https://")
filename = "python_notes.txt".removesuffix(".txt")
universe_age = 14_000_000_000

print(f"Hello, {clean_name}!")
print(f"Domain: {url}")
print(f"Stem: {filename}")
print(f"Age: {universe_age:,} | 4/2 = {4 / 2}")`,
      expectedOutput: `Hello, Ada Lovelace!
Domain: nostarch.com
Stem: python_notes
Age: 14,000,000,000 | 4/2 = 2.0`,
      lineExplanations: [
        { line: 'clean_name = name.strip().title()', desc: '方法鏈式呼叫：先移除頭尾空白，再將每個單字首字母轉大寫。' },
        { line: 'url = "https://nostarch.com".removeprefix("https://")', desc: '第 3 版重點：安全移除指定開頭前綴，不會誤刪字串內其他字元。' },
        { line: 'universe_age = 14_000_000_000', desc: '底線僅用於提升閱讀性，Python 儲存數值時會自動忽略。' }
      ],
      commonMistakes: [
        {
          error: "單引號字串內直接出現英文縮寫撇號 `'Python's'`",
          why: "Python 會將第二個單引號視為字串結束，引發 SyntaxError。",
          fix: "改用雙引號包住外層：`\"One of Python's strengths\"`。"
        },
        {
          error: "呼叫 `text.rstrip()` 後發現原變數空白沒消失",
          why: "字串為不可變物件，方法回傳的是新字串。",
          fix: "將回傳值重新賦值：`text = text.rstrip()`。"
        }
      ],
      basicPractice: {
        question: "將字串 `'https://example.org/report.pdf'` 去掉開頭 `'https://'` 與結尾 `'.pdf'` 並印出。",
        hint: "連續使用 `.removeprefix()` 與 `.removesuffix()`。",
        solution: `s = "https://example.org/report.pdf"
print(s.removeprefix("https://").removesuffix(".pdf"))`
      },
      advancedChallenge: {
        question: "計算 `0.1 + 0.2`，並以 f-string 格式化為小數點後兩位輸出 `0.30`。",
        hint: "使用格式規格 `:.2f`。",
        solution: `val = 0.1 + 0.2
print(f"{val:.2f}")`
      }
    },

    "pcc-ch03": {
      id: "pcc-ch03",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 3 章：串列簡介（CRUD 與排序）",
      enTitle: "Chapter 3: Introducing Lists",
      difficulty: "入門",
      estTime: "20 分鐘",
      objectives: [
        "熟練 0-based 索引與負數索引（`-1` 永遠指向最後一項）",
        "清楚區分三種刪除方式：`del`、`pop()`、`remove()` 的選用時機",
        "分辨永久排序 `sort()`、暫時排序 `sorted()` 與反轉 `reverse()`",
        "學會排查最常見的 `IndexError: list index out of range`"
      ],
      syntax: `# 增刪改基本語法
items.append("new")     # 尾端追加
items.insert(0, "head") # 指定索引插入
del items[0]            # 依索引永久刪除（不回傳）
last = items.pop()      # 彈出尾端並回傳其值
items.remove("val")     # 依值刪除第一個符合項

# 排序與反轉
sorted(items)           # 暫時排序（不改原串列）
items.sort(reverse=True)# 永久降冪排序
items.reverse()         # 單純前後反轉（非依字母排序）`,
      description: `串列（\`list\`）是有序、可動態增刪的集合，建議一律使用複數名詞命名（如 \`cars\`、\`guests\`）。

1. **刪除三劍客選用準則**：刪除後不再使用用 \`del\`；刪除後還需要取出該值繼續處理用 \`pop()\`；只知道值不知道位置用 \`remove()\`（注意只刪第一個符合項）。
2. **避免 \`IndexError\`**：對空串列存取 \`list[-1]\` 也會引發索引錯誤；除錯時先印出 \`len(my_list)\` 與實際內容。`,
      codeSnippet: `guests = ["albert einstein", "ada lovelace", "nikola tesla"]
guests[2] = "marie curie"
guests.insert(0, "alan turing")
guests.append("grace hopper")

popped = guests.pop()
print(f"暫時排序: {sorted(guests)}")
print(f"原串列不變: {guests}")
print(f"移出名單: {popped.title()} | 剩餘人數: {len(guests)}")`,
      expectedOutput: `暫時排序: ['ada lovelace', 'alan turing', 'albert einstein', 'marie curie']
原串列不變: ['alan turing', 'albert einstein', 'ada lovelace', 'marie curie']
移出名單: Grace Hopper | 剩餘人數: 4`,
      lineExplanations: [
        { line: 'guests[2] = "marie curie"', desc: '透過索引 2 直接替換第三位嘉賓。' },
        { line: 'popped = guests.pop()', desc: '從串列尾端移除元素並接收其回傳值。' },
        { line: 'sorted(guests)', desc: '回傳全新排序串列，不破壞原本邀請順序。' }
      ],
      commonMistakes: [
        {
          error: "把 `cars.reverse()` 當成降冪字母排序",
          why: "`reverse()` 只是單純將目前順序前後顛倒，不會進行字母排序。",
          fix: "需要降冪排序請使用 `cars.sort(reverse=True)` 或 `sorted(cars, reverse=True)`。"
        },
        {
          error: "誤以為 `list.remove(x)` 會清除全部重複的 `x`",
          why: "`remove()` 只刪除第一個找到的符合元素。",
          fix: "要刪除所有重複項需搭配第 7 章的 `while x in my_list: my_list.remove(x)`。"
        }
      ],
      basicPractice: {
        question: "建立串列 `places = ['tokyo', 'zurich', 'kyoto']`，先印出暫時排序結果，再永久反轉並印出。",
        hint: "依序呼叫 `sorted(places)` 與 `places.reverse()`。",
        solution: `places = ["tokyo", "zurich", "kyoto"]
print(sorted(places))
places.reverse()
print(places)`
      },
      advancedChallenge: {
        question: "在 `nums = [10, 20, 30, 40]` 中，利用 `pop(0)` 依序取出前兩個元素並計算總和。",
        hint: "呼叫兩次 `nums.pop(0)` 相加。",
        solution: `nums = [10, 20, 30, 40]
total = nums.pop(0) + nums.pop(0)
print(total, nums)`
      }
    },

    "pcc-ch04": {
      id: "pcc-ch04",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 4 章：操作串列、切片、元組與 PEP 8",
      enTitle: "Chapter 4: Working with Lists",
      difficulty: "入門",
      estTime: "20 分鐘",
      objectives: [
        "使用 `for` 迴圈遍歷串列並避免 5 種常見縮排與遺漏冒號錯誤",
        "運用 `range()`、`min()`、`max()`、`sum()` 與串列推導式建立數值串列",
        "掌握切片 `[:]` 建立獨立副本，區分複製與直接賦值 `=` 的陷阱",
        "使用不可變元組（Tuple）保護固定資料並遵守 PEP 8 風格規範"
      ],
      syntax: `# 串列推導式（單行生成平方數）
squares = [value ** 2 for value in range(1, 11)]

# 切片複製 vs 直接賦值
copy_list = original[:]   # 正確：獨立副本
same_ref = original       # 陷阱：指向同一個串列

# 元組（不可變）與單元素尾隨逗號
dimensions = (200, 50)
single_tuple = (3,)`,
      description: `本章從靜態串列邁向自動化批次處理：

1. **\`range(start, stop, step)\` 左閉右開**：不包含 \`stop\` 本身，例如 \`range(1, 6)\` 產生 \`1, 2, 3, 4, 5\`。
2. **複製串列黃金法則**：必須使用完整切片 \`my_foods[:]\`；直接寫 \`a = b\` 只會讓兩個標籤指向同一個串列物件，改一邊另一邊會跟著變。
3. **PEP 8 核心**：每層縮排 4 個空格、每行建議不超過 79 字元、適度使用單一空行區隔邏輯區塊。`,
      codeSnippet: `cubes = [n ** 3 for n in range(1, 6)]
print("立方數:", cubes)
print(f"最小={min(cubes)}, 最大={max(cubes)}, 總和={sum(cubes)}")

my_foods = ["pizza", "pasta", "cake"]
friend_foods = my_foods[:]
friend_foods.append("ice cream")
print("我的菜單:", my_foods)
print("朋友菜單:", friend_foods)

dimensions = (200, 50)
print("固定視窗尺寸:", dimensions)`,
      expectedOutput: `立方數: [1, 8, 27, 64, 125]
最小=1, 最大=125, 總和=225
我的菜單: ['pizza', 'pasta', 'cake']
朋友菜單: ['pizza', 'pasta', 'cake', 'ice cream']
固定視窗尺寸: (200, 50)`,
      lineExplanations: [
        { line: 'cubes = [n ** 3 for n in range(1, 6)]', desc: '串列推導式：將建立空串列、for 迴圈與 append 精簡為一行。' },
        { line: 'friend_foods = my_foods[:]', desc: '透過完整切片建立獨立副本，後續新增冰品不會影響 my_foods。' },
        { line: 'dimensions = (200, 50)', desc: '使用圓括號定義不可變元組，防止程式執行期間被誤改元素。' }
      ],
      commonMistakes: [
        {
          error: "寫成 `single = (3)` 以為建立了元組",
          why: "元組本質上由逗號定義，無逗號的 `(3)` 只是整數 3。",
          fix: "單一元素元組必須加上尾隨逗號：`single = (3,)`。"
        },
        {
          error: "總結性 `print()` 誤縮排進 `for` 迴圈內",
          why: "Python 不會報語法錯，但會導致總結訊息被重複印出多次。",
          fix: "將迴圈結束後才執行的程式碼取消縮排。"
        }
      ],
      basicPractice: {
        question: "用串列推導式產生 3～30 之間所有 3 的倍數並印出。",
        hint: "搭配 `range(3, 31, 3)`。",
        solution: `multiples = [n for n in range(3, 31, 3)]
print(multiples)`
      },
      advancedChallenge: {
        question: "取出串列 `players = ['a', 'b', 'c', 'd', 'e']` 的前 3 項與最後 2 項（使用負數切片）。",
        hint: "`players[:3]` 與 `players[-2:]`。",
        solution: `players = ["a", "b", "c", "d", "e"]
print(players[:3], players[-2:])`
      }
    },

    "pcc-ch05": {
      id: "pcc-ch05",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 5 章：if 語句與條件邏輯",
      enTitle: "Chapter 5: if Statements",
      difficulty: "入門",
      estTime: "20 分鐘",
      objectives: [
        "熟練比較運算子、忽略大小寫比對、邏輯 `and`/`or` 與成員測試 `in`/`not in`",
        "正確區分互斥條件（`if-elif-else`）與非互斥多條件（多組獨立 `if`）",
        "理解防禦性省略 `else` 改用明確 `elif` 的設計好處",
        "運用 Truthy / Falsy 特性在遍歷前先檢查空串列"
      ],
      syntax: `# 互斥多分支（只會執行第一個通過的分支）
if age < 4:
    price = 0
elif age < 18:
    price = 25
elif age >= 18:
    price = 40

# 檢查空串列（空串列在條件測試中為 False）
if requested_toppings:
    for item in requested_toppings:
        print(item)`,
      description: `\`if\` 語句讓程式能依據不同情境做出決策：

1. **選用口訣**：只想執行**一個**區塊用 \`if-elif-else\`；多個條件可能**同時成立**（例如披薩同時加蘑菇與起司）必須用多個獨立 \`if\`。
2. **忽略大小寫驗證**：比對使用者名稱唯一性時，先將現有名單轉為全小寫副本 \`[u.lower() for u in users]\`，不破壞原始顯示名稱。
3. **PEP 8 規範**：比較運算子兩側各加一個空白（\`if age < 18:\`）。`,
      codeSnippet: `current_users = ["Admin", "Eric", "Alice"]
new_users = ["eric", "Sara", "ALICE"]
current_lower = [u.lower() for u in current_users]

for user in new_users:
    if user.lower() in current_lower:
        print(f"帳號 '{user}' 已被使用")
    else:
        print(f"帳號 '{user}' 可以註冊")`,
      expectedOutput: `帳號 'eric' 已被使用
帳號 'Sara' 可以註冊
帳號 'ALICE' 已被使用`,
      lineExplanations: [
        { line: 'current_lower = [u.lower() for u in current_users]', desc: '建立全小寫對照串列，確保不區分大小寫且不修改原名單。' },
        { line: 'if user.lower() in current_lower:', desc: '使用成員運算子 in 檢查是否撞名。' }
      ],
      commonMistakes: [
        {
          error: "在需要檢查多個獨立配料時誤用 `if-elif`",
          why: "`if-elif` 只要第一個條件成立就會跳過後面所有分支，導致漏掉其他配料。",
          fix: "彼此獨立的條件應改寫為多組獨立的 `if` 語句。"
        }
      ],
      basicPractice: {
        question: "印出 1～5 的英文序數（`1st`, `2nd`, `3rd`, `4th`, `5th`）。",
        hint: "使用 `for` 迴圈搭配 `if-elif-else` 分別處理 1, 2, 3 與其他數字。",
        solution: `for n in range(1, 6):
    if n == 1:
        print("1st")
    elif n == 2:
        print("2nd")
    elif n == 3:
        print("3rd")
    else:
        print(f"{n}th")`
      },
      advancedChallenge: {
        question: "寫一段檢查：若 `orders = []` 為空印出「目前無訂單」，否則逐筆印出訂單編號。",
        hint: "直接以 `if orders:` 判斷非空。",
        solution: `orders = []
if orders:
    for o in orders:
        print(o)
else:
    print("目前無訂單")`
      }
    },

    "pcc-ch06": {
      id: "pcc-ch06",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 6 章：字典與巢狀資料結構",
      enTitle: "Chapter 6: Dictionaries",
      difficulty: "基礎",
      estTime: "25 分鐘",
      objectives: [
        "熟練字典鍵值對的查詢、動態新增、修改與 `del` 刪除",
        "使用 `.get(key, default)` 安全取值，避免 `KeyError` 崩潰",
        "掌握 `.items()`、`.keys()`、`sorted()` 與 `.values()` 搭配集合 `set()` 去重",
        "運用三大巢狀模式：串列存字典、字典存串列、字典存字典"
      ],
      syntax: `# 安全取值避免 KeyError
points = alien.get("points", 0)

# 遍歷鍵值對與去除重複值
for k, v in favorite_languages.items():
    print(k, v)
unique_langs = sorted(set(favorite_languages.values()))`,
      description: `字典（\`dict\`）透過鍵值對建立資料關聯，Python 3.7+ 預設保留元素插入順序。

1. **\`.get()\` 防呆**：當不確定某個鍵是否存在時，用 \`d.get('key', '預設值')\` 取代 \`d['key']\`。
2. **集合（\`set\`）vs 字典（\`dict\`）**：兩者都用大括號 \`{}\`，但集合內沒有冒號且自動剔除重複項。
3. **巢狀設計原則**：巢狀層級建議控制在 2～3 層內，且同類內層字典保持相同鍵名結構，程式會更簡潔。`,
      codeSnippet: `favorite_languages = {
    "jen": "python",
    "sarah": "c",
    "edward": "rust",
    "phil": "python",
}

print("查詢不存在的鍵:", favorite_languages.get("erin", "尚未填寫"))
unique_langs = sorted(set(favorite_languages.values()))
print("不重複語言:", ", ".join(lang.title() for lang in unique_langs))

aliens = [{"color": "green", "points": 5} for _ in range(3)]
aliens[0]["color"] = "yellow"
aliens[0]["points"] = 10
print("前兩隻外星人:", aliens[:2])`,
      expectedOutput: `查詢不存在的鍵: 尚未填寫
不重複語言: C, Python, Rust
前兩隻外星人: [{'color': 'yellow', 'points': 10}, {'color': 'green', 'points': 5}]`,
      lineExplanations: [
        { line: 'favorite_languages.get("erin", "尚未填寫")', desc: '鍵不存在時回傳預設訊息，不拋出 KeyError。' },
        { line: 'sorted(set(favorite_languages.values()))', desc: '先用 set() 去除重複的 python，再以 sorted() 排序輸出。' },
        { line: 'aliens = [{"color": "green", "points": 5} for _ in range(3)]', desc: '串列中存字典：每個元素都是獨立的新字典，互不干擾。' }
      ],
      commonMistakes: [
        {
          error: "直接寫 `d['missing_key']` 導致程式中斷",
          why: "中括號存取不存在的鍵會立刻引發 `KeyError`。",
          fix: "改用 `d.get('missing_key', default_value)`。"
        }
      ],
      basicPractice: {
        question: "建立城市字典 `cities = {'taipei': 'taiwan', 'tokyo': 'japan'}`，用 `.items()` 印出 `Taipei is in Taiwan.`。",
        hint: "使用 `for city, country in cities.items():` 搭配 `.title()`。",
        solution: `cities = {"taipei": "taiwan", "tokyo": "japan"}
for city, country in cities.items():
    print(f"{city.title()} is in {country.title()}.")`
      },
      advancedChallenge: {
        question: "建立字典存串列 `user_skills = {'ada': ['python', 'math'], 'linus': ['c', 'git']}`，印出每人擁有的技能數。",
        hint: "在 `.items()` 迴圈中使用 `len(skills)`。",
        solution: `user_skills = {"ada": ["python", "math"], "linus": ["c", "git"]}
for user, skills in user_skills.items():
    print(f"{user.title()}: {len(skills)} 項技能")`
      }
    },

    "pcc-ch07": {
      id: "pcc-ch07",
      stageId: 201,
      categoryId: "pcc3e",
      title: "第 7 章：使用者輸入與 while 迴圈",
      enTitle: "Chapter 7: User Input and while Loops",
      difficulty: "基礎",
      estTime: "20 分鐘",
      objectives: [
        "了解 `input()` 永遠回傳字串，並以 `int()` 轉型後再做數值比較",
        "運用求模運算子 `%` 判斷奇偶數與倍數",
        "掌握四種 `while` 控制模式：條件、標誌 Flag、`break`、`continue`",
        "使用 `while` 迴圈在兩個串列間搬移資料與清除串列內所有重複值"
      ],
      syntax: `# 1. 標誌控制與 break / continue
active = True
while active:
    # 條件達成時設 active = False 或 break
    break

# 2. 清除串列中「所有」特定值
while "pastrami" in sandwich_orders:
    sandwich_orders.remove("pastrami")`,
      description: `\`for\` 迴圈適合遍歷固定集合，**不應在 \`for\` 迴圈中直接增刪同一個串列**；需要在遍歷同時修改串列時，請使用 \`while\` 迴圈。

1. **\`input()\` 型別陷阱**：使用者輸入 \`21\` 得到的是字串 \`'21'\`，直接比較 \`>= 18\` 會引發 \`TypeError\`，須先 \`int()\` 轉型。
2. **中斷無窮迴圈**：漏寫計數器遞增或把遞增寫在 \`continue\` 後面會造成無窮迴圈，按 **\`Ctrl + C\`** 可立即中斷終端機程式。`,
      codeSnippet: `# 練習 7.8 & 7.9：熟食店三明治訂單處理（含缺貨清理與 FIFO 製作）
sandwich_orders = ["tuna", "pastrami", "club", "pastrami", "blt"]
finished_sandwiches = []

while "pastrami" in sandwich_orders:
    sandwich_orders.remove("pastrami")

while sandwich_orders:
    current = sandwich_orders.pop(0)
    print(f"製作完成: {current}")
    finished_sandwiches.append(current)

print("總完成清單:", finished_sandwiches)`,
      expectedOutput: `製作完成: tuna
製作完成: club
製作完成: blt
總完成清單: ['tuna', 'club', 'blt']`,
      lineExplanations: [
        { line: 'while "pastrami" in sandwich_orders:', desc: '持續移除直到所有缺貨品項完全清除為止。' },
        { line: 'current = sandwich_orders.pop(0)', desc: '從佇列最前端依序取出訂單（先進先出 FIFO）。' }
      ],
      commonMistakes: [
        {
          error: "在 `while` 迴圈中把 `n += 1` 寫在 `continue` 之後",
          why: "觸發 `continue` 時會跳過遞增語句，導致條件永遠成立陷入無窮迴圈。",
          fix: "務必將計數器更新放在 `continue` 判斷之前。"
        }
      ],
      basicPractice: {
        question: "用 `while` 迴圈搭配 `continue` 印出 1～10 之間所有奇數。",
        hint: "若 `n % 2 == 0` 就 `continue`。",
        solution: `n = 0
while n < 10:
    n += 1
    if n % 2 == 0:
        continue
    print(n)`
      },
      advancedChallenge: {
        question: "將 `pending = ['alice', 'bob', 'carol']` 全部驗證並搬移至 `verified` 串列後印出兩個串列。",
        hint: "使用 `while pending:` 與 `pending.pop()`。",
        solution: `pending = ["alice", "bob", "carol"]
verified = []
while pending:
    verified.append(pending.pop(0))
print(pending, verified)`
      }
    },

    "pcc-ch08": {
      id: "pcc-ch08",
      stageId: 202,
      categoryId: "pcc3e",
      title: "第 8 章：函式與模組化設計",
      enTitle: "Chapter 8: Functions",
      difficulty: "基礎",
      estTime: "25 分鐘",
      objectives: [
        "區分形參（Parameter）與實參（Argument），熟練位置、關鍵字與預設值參數",
        "使用 `return` 回傳字典並以 `None` 設計可選參數",
        "了解函式原地修改串列的特性，以及何時傳入切片副本 `list[:]`",
        "熟練收集任意數量實參 `*args`（元組）與 `**kwargs`（字典）及模組匯入規範"
      ],
      syntax: `# *args 收集成元組，**kwargs 收集成字典
def make_car(manufacturer, model, **car_info):
    car_info["manufacturer"] = manufacturer
    car_info["model"] = model
    return car_info

# 傳入切片副本保護原串列不被修改
process_items(unprinted[:], completed)`,
      description: `函式是避免重複程式碼與拆分職責的核心工具：

1. **參數順序強制規定**：沒有預設值的形參必須排在有預設值的形參之前；\`*args\` 排在一般參數後，\`**kwargs\` 排在最後。
2. **模組匯入建議**：優先使用 \`import module\` 或 \`from module import func\`；**避免 \`from module import *\`**，以免靜默覆蓋既有同名函式。
3. **PEP 8**：函式預設值與關鍵字引數的等號兩側**不加空格**（\`def f(x=1):\`），相鄰函式以 2 個空行分隔。`,
      codeSnippet: `def build_person(first_name, last_name, age=None):
    """建立人員資訊字典，age 為可選參數"""
    person = {"first": first_name, "last": last_name}
    if age is not None:
        person["age"] = age
    return person

def make_car(manufacturer, model, **car_info):
    """使用 **kwargs 收集任意選配資訊"""
    car_info["manufacturer"] = manufacturer
    car_info["model"] = model
    return car_info

print(build_person("jimi", "hendrix", age=27))
print(make_car("subaru", "outback", color="blue", tow_package=True))`,
      expectedOutput: `{'first': 'jimi', 'last': 'hendrix', 'age': 27}
{'color': 'blue', 'tow_package': True, 'manufacturer': 'subaru', 'model': 'outback'}`,
      lineExplanations: [
        { line: 'def build_person(first_name, last_name, age=None):', desc: '使用 None 作為可選參數的標準佔位值。' },
        { line: 'def make_car(manufacturer, model, **car_info):', desc: '雙星號 ** 會將多餘的關鍵字實參自動封裝為字典。' }
      ],
      commonMistakes: [
        {
          error: "把有預設值的參數放在必填參數之前：`def describe(animal='dog', name):`",
          why: "Python 無法判斷單一位置實參該配對給誰，直接報 SyntaxError。",
          fix: "必填參數一律放前面：`def describe(name, animal='dog'):`。"
        }
      ],
      basicPractice: {
        question: "寫一個接收任意數量配料的 `make_pizza(size, *toppings)`，印出尺寸與所有配料。",
        hint: "用 `for` 迴圈遍歷 `toppings` 元組。",
        solution: `def make_pizza(size, *toppings):
    print(f"{size} 吋披薩配料: {', '.join(toppings)}")

make_pizza(12, "mushrooms", "cheese")`
      },
      advancedChallenge: {
        question: "寫一個函式 `send_messages(messages, sent)` 搬移訊息，但呼叫時用切片副本確保原串列 `msgs` 不變。",
        hint: "呼叫 `send_messages(msgs[:], sent)`。",
        solution: `def send_messages(messages, sent):
    while messages:
        sent.append(messages.pop(0))

msgs = ["Hi", "Hello"]
sent = []
send_messages(msgs[:], sent)
print(msgs, sent)`
      }
    },

    "pcc-ch09": {
      id: "pcc-ch09",
      stageId: 202,
      categoryId: "pcc3e",
      title: "第 9 章：類別（物件導向、繼承與組合）",
      enTitle: "Chapter 9: Classes",
      difficulty: "中階",
      estTime: "25 分鐘",
      objectives: [
        "掌握類別（`class`）、實例、屬性、方法、`__init__()` 與 `self` 的運作機制",
        "透過方法更新屬性並加入商業邏輯防呆（如禁止里程表往回調）",
        "熟練繼承（`super().__init__()`）、方法覆寫與組合（將實例作為屬性）",
        "遵循類別大駝峰命名（PascalCase）與標準庫先於自訂模組的匯入順序"
      ],
      syntax: `class Battery:
    def __init__(self, battery_size=40):
        self.battery_size = battery_size

class ElectricCar(Car):
    def __init__(self, make, model, year):
        super().__init__(make, model, year)  # 初始化父類別屬性
        self.battery = Battery()             # 組合：將實例作為屬性`,
      description: `物件導向（OOP）讓你能將「資料（屬性）」與「操作（方法）」封裝在一起：

1. **繼承（is-a）vs 組合（has-a）**：電動車「是一種」汽車用繼承；電動車「擁有」電池用組合，將電池拆成獨立 \`Battery\` 類別避免單一類別過度膨脹。
2. **資安提醒**：本章介紹的標準庫 \`random\` 屬偽隨機數，適合模擬擲骰或抽籤，**不可用於密碼或 Token 生成**（資安用途應改用 \`secrets\`）。`,
      codeSnippet: `class Car:
    def __init__(self, make, model, year):
        self.make = make
        self.model = model
        self.year = year
        self.odometer_reading = 0

    def update_odometer(self, mileage):
        if mileage >= self.odometer_reading:
            self.odometer_reading = mileage
        else:
            print("禁止往回調整里程表！")

class Battery:
    def __init__(self, battery_size=65):
        self.battery_size = battery_size

    def get_range(self):
        return 150 if self.battery_size == 40 else 225

class ElectricCar(Car):
    def __init__(self, make, model, year):
        super().__init__(make, model, year)
        self.battery = Battery()

my_leaf = ElectricCar("nissan", "leaf", 2024)
my_leaf.update_odometer(120)
my_leaf.update_odometer(50)
print(f"{my_leaf.year} {my_leaf.make.title()} 里程: {my_leaf.odometer_reading} | 續航: {my_leaf.battery.get_range()} 英里")`,
      expectedOutput: `禁止往回調整里程表！
2024 Nissan 里程: 120 | 續航: 225 英里`,
      lineExplanations: [
        { line: 'super().__init__(make, model, year)', desc: '呼叫父類別 Car 的建構函式，重用既有屬性初始化邏輯。' },
        { line: 'self.battery = Battery()', desc: '組合模式：將獨立的電池子系統封裝為屬性。' },
        { line: 'if mileage >= self.odometer_reading:', desc: '透過方法封裝防呆邏輯，防止非法狀態寫入。' }
      ],
      commonMistakes: [
        {
          error: "把 `__init__` 少打一條底線寫成 `_init_`",
          why: "Python 建立實例時只會自動呼叫雙底線 `__init__`，漏打將導致屬性全部未初始化。",
          fix: "確認前後各有兩條底線：`def __init__(self, ...):`。"
        }
      ],
      basicPractice: {
        question: "建立一個 `Restaurant` 類別，含 `name` 與 `cuisine_type` 屬性及 `describe()` 方法印出餐廳資訊。",
        hint: "在 `__init__` 中設定 `self.name` 與 `self.cuisine_type`。",
        solution: `class Restaurant:
    def __init__(self, name, cuisine_type):
        self.name = name
        self.cuisine_type = cuisine_type

    def describe(self):
        print(f"{self.name} 提供 {self.cuisine_type} 料理")

Restaurant("鼎泰豐", "中式點心").describe()`
      },
      advancedChallenge: {
        question: "建立一個 `Die` 類別（預設 6 面），搭配 `random.seed(42)` 與 `randint(1, self.sides)` 實作 `roll_die()`。",
        hint: "匯入 `random` 模組後在方法內回傳 `random.randint(1, self.sides)`。",
        solution: `import random
random.seed(42)
class Die:
    def __init__(self, sides=6):
        self.sides = sides
    def roll_die(self):
        return random.randint(1, self.sides)

d = Die()
print([d.roll_die() for _ in range(3)])`
      }
    },

    "pcc-ch10": {
      id: "pcc-ch10",
      stageId: 202,
      categoryId: "pcc3e",
      title: "第 10 章：檔案、pathlib、例外處理與 JSON",
      enTitle: "Chapter 10: Files and Exceptions (pathlib)",
      difficulty: "中階",
      estTime: "25 分鐘",
      objectives: [
        "掌握第 3 版核心更新：全面使用標準庫 `pathlib.Path` 跨平台讀寫檔案",
        "熟練 `try-except-else` 優雅處理 `ZeroDivisionError`、`FileNotFoundError` 與 `ValueError`",
        "理解何時回報錯誤、何時使用 `pass` 靜默失敗",
        "使用 `json.dumps()` 與 `json.loads()` 序列化／還原 Python 資料結構"
      ],
      syntax: `from pathlib import Path
import json

# 跨平台路徑一律用正斜線 /，讀寫建議加 encoding='utf-8'
path = Path("data/settings.json")
path.write_text(json.dumps({"user": "dean"}), encoding="utf-8")
data = json.loads(path.read_text(encoding="utf-8"))`,
      description: `第 3 版全面以現代化的 **\`pathlib\`** 取代舊版 \`open()\` 路徑拼接：

1. **\`write_text()\` 覆蓋警告**：若目標檔案已存在，\`write_text()\` 會直接清空覆蓋；寫入前可用 \`path.exists()\` 檢查。
2. **\`try-except-else\` 分工**：\`try\` 只放可能出錯的關鍵行；\`except\` 捕捉特定例外避免洩漏 Traceback；\`else\` 放「僅在 try 完全成功時」才執行的後續邏輯。
3. **JSON 持久化**：可將串列與字典完整存成跨語言通用的文字檔，重新啟動程式後原樣載入。`,
      codeSnippet: `import json

# 1. try-except-else 容錯除法
def safe_divide(a, b):
    try:
        ans = int(a) / int(b)
    except ZeroDivisionError:
        return "錯誤：除數不可為 0"
    except ValueError:
        return "錯誤：請輸入有效整數"
    else:
        return f"結果：{ans}"

print(safe_divide("10", "2"))
print(safe_divide("10", "0"))
print(safe_divide("10", "abc"))

# 2. JSON 序列化與反序列化（與 pathlib.write_text/read_text 搭配）
profile = {"username": "dean", "scores": [95, 88, 100]}
json_str = json.dumps(profile)
restored = json.loads(json_str)
print("JSON 還原:", restored["username"], sum(restored["scores"]))`,
      expectedOutput: `結果：5.0
錯誤：除數不可為 0
錯誤：請輸入有效整數
JSON 還原: dean 283`,
      lineExplanations: [
        { line: 'except ZeroDivisionError:', desc: '明確捕捉特定例外型別，而非籠統吞掉所有未知錯誤。' },
        { line: 'json_str = json.dumps(profile)', desc: '將 Python 字典序列化為 JSON 格式字串。' },
        { line: 'restored = json.loads(json_str)', desc: '將 JSON 字串還原為原生 Python 字典與串列。' }
      ],
      commonMistakes: [
        {
          error: "Windows 讀取含中文或特殊符號檔案時漏寫 `encoding='utf-8'`",
          why: "Windows 預設編碼可能為 cp950/gbk，讀取 UTF-8 檔案會拋出 UnicodeDecodeError。",
          fix: "呼叫 `path.read_text(encoding='utf-8')` 與 `path.write_text(..., encoding='utf-8')`。"
        }
      ],
      basicPractice: {
        question: "寫一個 `safe_int(text)` 函式，將文字轉為整數；若失敗捕捉 `ValueError` 並回傳 `None`。",
        hint: "使用 `try: return int(text)` 與 `except ValueError: return None`。",
        solution: `def safe_int(text):
    try:
        return int(text)
    except ValueError:
        return None

print(safe_int("42"), safe_int("hello"))`
      },
      advancedChallenge: {
        question: "將字典 `{'theme': 'dark', 'fps': 60}` 轉成帶 2 格縮排的 JSON 字串並印出。",
        hint: "在 `json.dumps()` 傳入 `indent=2`。",
        solution: `import json
print(json.dumps({"theme": "dark", "fps": 60}, indent=2))`
      }
    },

    "pcc-ch11": {
      id: "pcc-ch11",
      stageId: 202,
      categoryId: "pcc3e",
      title: "第 11 章：測試程式碼（pytest 自動化測試）",
      enTitle: "Chapter 11: Testing Your Code with pytest",
      difficulty: "中階",
      estTime: "25 分鐘",
      runMode: "local-env",
      objectives: [
        "使用 `pip` 升級自身並安裝業界標準測試框架 **pytest**（第 3 版重大更新）",
        "掌握 `pytest` 自動探索命名鐵則：`test_*.py` 與 `def test_*():`",
        "熟練常用 `assert` 斷言與解讀測試通過（`.`）與失敗（`F`）報告",
        "使用 **`@pytest.fixture`** 夾具消除重複的類別測試前置作業"
      ],
      syntax: `# [Windows CMD / PowerShell] 升級 pip 並安裝 pytest
python -m pip install --upgrade pip
python -m pip install --user pytest

# [Ubuntu / WSL / macOS Terminal]
python3 -m pip install --upgrade pip
python3 -m pip install --user pytest

# 執行專案內所有測試
pytest`,
      description: `第 3 版捨棄較繁瑣的 \`unittest\`，全面改用業界主流的 **\`pytest\`**。

1. **測試修復鐵律**：測試失敗時，應**修復被測程式碼**而非為了讓測試過關而改壞正確的測試案例。
2. **\`@pytest.fixture\` 原理**：在測試函式的形參中寫入與 fixture 同名的參數，\`pytest\` 就會自動呼叫 fixture 並為每個測試注入全新的獨立實例，確保測試互不污染。`,
      codeSnippet: `# test_employee.py（本機執行：pytest test_employee.py）
import pytest

class Employee:
    def __init__(self, first_name, last_name, annual_salary):
        self.first_name = first_name
        self.last_name = last_name
        self.annual_salary = annual_salary

    def give_raise(self, amount=5000):
        self.annual_salary += amount

@pytest.fixture
def sample_employee():
    """為每個測試案例提供全新的 Employee 實例"""
    return Employee("Dean", "Lan", 60_000)

def test_give_default_raise(sample_employee):
    sample_employee.give_raise()
    assert sample_employee.annual_salary == 65_000

def test_give_custom_raise(sample_employee):
    sample_employee.give_raise(10_000)
    assert sample_employee.annual_salary == 70_000`,
      expectedOutput: `[本機終端機執行 pytest 結果]
collected 2 items
test_employee.py ..                                      [100%]
2 passed in 0.02s`,
      lineExplanations: [
        { line: '@pytest.fixture', desc: '裝飾器宣告測試夾具，集中管理重複的物件初始化作業。' },
        { line: 'def test_give_default_raise(sample_employee):', desc: '形參名與 fixture 同名，pytest 自動注入新實例。' },
        { line: 'assert sample_employee.annual_salary == 65_000', desc: '直接使用 Python 原生 assert 斷言，失敗時會自動顯示詳細比對值。' }
      ],
      commonMistakes: [
        {
          error: "執行 `pytest` 顯示 `collected 0 items`",
          why: "測試檔名或測試函式名未以 `test_` 開頭。",
          fix: "將檔名改為 `test_xxx.py`，函式名改為 `def test_xxx():`。"
        }
      ],
      basicPractice: {
        question: "為 `get_formatted_name(first, last, middle='')` 撰寫兩個測試：不帶中間名與帶中間名。",
        hint: "使用 `assert get_formatted_name('janis', 'joplin') == 'Janis Joplin'`。",
        solution: `def test_first_last():
    assert get_formatted_name("janis", "joplin") == "Janis Joplin"

def test_first_middle_last():
    assert get_formatted_name("wolfgang", "mozart", "amadeus") == "Wolfgang Amadeus Mozart"`
      },
      advancedChallenge: {
        question: "思考：在 `pytest` 中如何驗證某個函式遇到非法輸入時確實拋出 `ValueError`？",
        hint: "使用 `with pytest.raises(ValueError):` 上下文管理器。",
        solution: `import pytest
def test_invalid_int():
    with pytest.raises(ValueError):
        int("not_a_number")`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.PCC3E_PART1 = PCC3E_PART1;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PCC3E_PART1;
}
