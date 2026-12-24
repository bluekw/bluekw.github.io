/**
 * Python 完整學習課程（Part 2：CH6 ~ CH10）
 * 涵蓋：函式與遞迴、模組套件與獨立程式、類別與例外、進階字串處理、資料夾與檔案
 *
 * 設計原則：
 * 1. 繁體中文（台灣習慣用語）：程式碼、變數、函式、參數、引數、傳回值、串列、字典、元組、類別、例外。
 * 2. 所有非 local-env 單元皆為純標準 Python 3 可執行程式碼，輸出與 expectedOutput 100% 吻合。
 * 3. local-env 單元皆符合標準 Python 3 語法（可通過 compile() 驗證）。
 */

const PYTHON_CURRICULUM_PART2 = {
  stages: [
    {
      id: 106,
      categoryId: "python-complete",
      shortLabel: "CH6",
      badgeClass: "stage-6",
      title: "CH6 函式與遞迴",
      enTitle: "CH6: Functions & Recursion",
      description: "從基本函式定義、參數傳遞、說明文件、一級物件特性一路深入 lambda、產生器、閉包、裝飾器與遞迴思維。",
      lessonIds: [
        "py-6-1", "py-6-2", "py-6-3", "py-6-4", "py-6-5",
        "py-6-6", "py-6-7", "py-6-8", "py-6-9", "py-6-10", "py-6-11"
      ]
    },
    {
      id: 107,
      categoryId: "python-complete",
      shortLabel: "CH7",
      badgeClass: "stage-7",
      title: "CH7 模組、套件與獨立程式",
      enTitle: "CH7: Modules, Packages & Scripts",
      description: "學習如何使用與建立模組、規劃套件目錄結構（__init__.py），以及撰寫可由命令列執行的獨立腳本程式。",
      lessonIds: ["py-7-1", "py-7-2", "py-7-3"]
    },
    {
      id: 108,
      categoryId: "python-complete",
      shortLabel: "CH8",
      badgeClass: "stage-8",
      title: "CH8 類別與例外",
      enTitle: "CH8: Classes & Exceptions",
      description: "掌握物件導向程式設計（類別、建構式、方法與繼承），並學會以 try/except/finally 與自訂例外強化程式穩定度。",
      lessonIds: ["py-8-1", "py-8-2"]
    },
    {
      id: 109,
      categoryId: "python-complete",
      shortLabel: "CH9",
      badgeClass: "stage-1",
      title: "CH9 進階字串處理",
      enTitle: "CH9: Advanced String Processing",
      description: "深入理解 ASCII 與 Unicode（UTF-8）字元編碼原理，並運用正規表示式（re 模組）進行精準文字比對與擷取。",
      lessonIds: ["py-9-1", "py-9-2", "py-9-3"]
    },
    {
      id: 110,
      categoryId: "python-complete",
      shortLabel: "CH10",
      badgeClass: "stage-2",
      title: "CH10 資料夾與檔案",
      enTitle: "CH10: Folders & File I/O",
      description: "學習 pathlib 與 os 檔案系統操作，以及文字檔、CSV 試算表與二進位檔案的標準讀寫技巧。",
      lessonIds: ["py-10-1", "py-10-2", "py-10-3", "py-10-4"]
    }
  ],

  lessons: {
    // =========================================================================
    // CH6 函式與遞迴
    // =========================================================================
    "py-6-1": {
      id: "py-6-1",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-1 函式",
      enTitle: "Functions Basics",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "理解函式（Function）在模組化與重複利用程式碼中的角色",
        "掌握使用 def 關鍵字定義函式與呼叫函式的語法",
        "區分沒有 return 時函式預設傳回 None 的行為"
      ],
      syntax: `def 函式名稱(參數1, 參數2):
    # 函式主體（縮排 4 個空白）
    return 傳回值`,
      description: `函式（Function）是將一段可重複執行的邏輯封裝起來的程式區塊。透過函式，我們可以避免複製貼上相同的程式碼，讓程式結構更清晰且容易維護。

1. **定義函式**：使用 \`def\` 關鍵字加上函式名稱、小括號 \`()\` 與冒號 \`:\`，主體必須縮排。
2. **呼叫函式**：寫出函式名稱並加上小括號 \`()\`，程式就會跳進函式內部執行。
3. **return 傳回值**：使用 \`return\` 將計算結果交回呼叫端；若函式沒有寫 \`return\`，Python 會自動傳回 \`None\`。`,
      codeSnippet: `def greet(name):
    print(f"哈囉，{name}！歡迎學習 Python 函式。")

def add(a, b):
    return a + b

result_greet = greet("小明")
print("greet 的傳回值:", result_greet)

total = add(15, 27)
print("15 + 27 =", total)`,
      expectedOutput: `哈囉，小明！歡迎學習 Python 函式。
greet 的傳回值: None
15 + 27 = 42`,
      lineExplanations: [
        { line: "def greet(name):", desc: "定義名為 greet 的函式，接收一個參數 name。" },
        { line: "return a + b", desc: "計算 a + b 並將結果傳回給呼叫端，同時結束函式執行。" },
        { line: 'result_greet = greet("小明")', desc: "呼叫 greet 印出訊息；因為沒有 return，變數 result_greet 會收到 None。" },
        { line: "total = add(15, 27)", desc: "傳入引數 15 與 27，將傳回值 42 指派給變數 total。" }
      ],
      commonMistakes: [
        {
          error: "TypeError: add() missing 1 required positional argument: 'b'",
          why: "定義函式時設定了兩個必要參數，但呼叫時只傳入了一個引數。",
          fix: "確認呼叫函式時傳入的引數個數與定義一致，例如 add(15, 27)。"
        },
        {
          error: "忘記加上小括號，例如 print(greet)",
          why: "未加小括號不會執行函式，只會印出函式物件本身的記憶體資訊。",
          fix: "呼叫執行函式時務必加上小括號與對應引數，例如 greet(\"小明\")。"
        }
      ],
      basicPractice: {
        question: "定義一個名為 square(n) 的函式，傳回 n 的平方，並印出 square(9) 的結果。",
        hint: "在函式中使用 return n * n 或 return n ** 2。",
        solution: `def square(n):
    return n * n

print(square(9))`
      },
      advancedChallenge: {
        question: "定義一個名為 is_even(num) 的函式，判斷整數是否為偶數並傳回布林值 True 或 False，接著測試 4 與 7。",
        hint: "使用取餘數運算子 %，直接回傳 num % 2 == 0。",
        solution: `def is_even(num):
    return num % 2 == 0

print(is_even(4))
print(is_even(7))`
      }
    },

    "py-6-2": {
      id: "py-6-2",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-2 函式範例練習",
      enTitle: "Function Practice Examples",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "練習將常見實務運算（溫度轉換、成績分級、統計摘要）封裝成函式",
        "學會讓多個函式彼此協作以完成完整任務",
        "理解單一職責原則：每個函式專注處理一件事"
      ],
      syntax: `def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

def grade_score(score):
    if score >= 90:
        return "A"
    return "B"`,
      description: `學會語法後，最重要的是練習將「重複出現的邏輯」拆解為獨立函式。良好的函式設計通常遵守**單一職責原則（Single Responsibility）**：一個函式只做一件事，並透過清楚的名稱表達用途。

本單元透過三個常見情境練習：
1. **數值轉換函式**：將攝氏溫度換算為華氏溫度。
2. **條件判斷函式**：依據分數回傳對應等第（A/B/C/D）。
3. **函式組合呼叫**：在報表函式中呼叫其他小函式，讓主流程簡潔易讀。`,
      codeSnippet: `def c_to_f(celsius):
    return celsius * 9 / 5 + 32

def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "D"

def summarize_scores(scores):
    avg = sum(scores) / len(scores)
    grade = get_grade(avg)
    return avg, grade

print(f"25°C = {c_to_f(25):.1f}°F")
avg_score, final_grade = summarize_scores([88, 92, 79, 85])
print(f"平均分數: {avg_score:.1f}, 等第: {final_grade}")`,
      expectedOutput: `25°C = 77.0°F
平均分數: 86.0, 等第: B`,
      lineExplanations: [
        { line: "def c_to_f(celsius):", desc: "將攝氏轉華氏公式封裝成獨立函式，方便任意位置重複呼叫。" },
        { line: "def get_grade(score):", desc: "利用 if-elif-else 依分數區間回傳單一等第字串。" },
        { line: "grade = get_grade(avg)", desc: "在 summarize_scores 內部重複利用 get_grade，避免重複寫判斷邏輯。" },
        { line: "avg_score, final_grade = summarize_scores(...)", desc: "將函式傳回的元組（tuple）直接拆解指派給兩個變數。" }
      ],
      commonMistakes: [
        {
          error: "在計算函式內只寫 print() 而忘記寫 return",
          why: "若只印出結果卻未傳回，外部呼叫端將無法把結果拿去進行下一步計算（會拿到 None）。",
          fix: "運算型函式應使用 return 傳回結果，由呼叫端決定是否要印出。"
        }
      ],
      basicPractice: {
        question: "撰寫函式 calc_bmi(weight_kg, height_m)，回傳四捨五入到小數點後 1 位的 BMI 值（體重 / 身高平方），並測試 65 公斤、1.72 公尺。",
        hint: "使用 round(weight_kg / (height_m ** 2), 1)。",
        solution: `def calc_bmi(weight_kg, height_m):
    return round(weight_kg / (height_m ** 2), 1)

print(calc_bmi(65, 1.72))`
      },
      advancedChallenge: {
        question: "撰寫函式 filter_passed(scores, threshold=60)，回傳所有大於等於及格門檻的分數串列，並測試 [55, 72, 60, 48, 90]。",
        hint: "可以使用串列推導式 [s for s in scores if s >= threshold]。",
        solution: `def filter_passed(scores, threshold=60):
    return [s for s in scores if s >= threshold]

print(filter_passed([55, 72, 60, 48, 90]))`
      }
    },

    "py-6-3": {
      id: "py-6-3",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-3 函式的輸入與輸出",
      enTitle: "Function Arguments & Return Values",
      difficulty: "基礎",
      estTime: "18 分鐘",
      objectives: [
        "區分位置引數（Positional）、關鍵字引數（Keyword）與預設參數值",
        "掌握可變長度參數 *args（元組）與 **kwargs（字典）的用法",
        "學會透過元組拆解回傳多個輸出值"
      ],
      syntax: `def func(pos, default="值", *args, **kwargs):
    return pos, args, kwargs`,
      description: `Python 函式提供極具彈性的參數（Parameter）與傳回值（Return Value）機制：

1. **預設參數值**：可在定義時指定預設值（如 \`discount=0.9\`），呼叫時若省略便會自動套用；注意預設參數必須放在一般位置參數之後。
2. **關鍵字引數**：呼叫時以 \`參數名=值\` 指定，可不依定義順序傳入，提升可讀性。
3. **可變長度參數**：\`*args\` 會將多餘的位置引數打包成**元組（tuple）**；\`**kwargs\` 會將多餘的關鍵字引數打包成**字典（dict）**。
4. **多值回傳**：\`return a, b\` 實際上會回傳一個元組 \`(a, b)\`，呼叫端可直接用 \`x, y = func()\` 拆解接收。`,
      codeSnippet: `def calc_order(customer, *prices, discount=1.0, **meta):
    subtotal = sum(prices)
    final_price = round(subtotal * discount, 2)
    return subtotal, final_price, meta

sub, total, info = calc_order("小華", 120, 250, 130, discount=0.8, note="VIP")
print("小計:", sub)
print("折後總價:", total)
print("備註資訊:", info)`,
      expectedOutput: `小計: 500
折後總價: 400.0
備註資訊: {'note': 'VIP'}`,
      lineExplanations: [
        { line: "def calc_order(customer, *prices, discount=1.0, **meta):", desc: "*prices 收集所有商品價格為元組；discount 為僅限關鍵字的預設參數；**meta 收集額外鍵值資訊。" },
        { line: "subtotal = sum(prices)", desc: "直接對元組 prices 加總得到未折扣金額。" },
        { line: "return subtotal, final_price, meta", desc: "一次傳回三個數值（打包為元組）。" },
        { line: "sub, total, info = calc_order(...)", desc: "以多重指派（unpacking）接收三個傳回值。" }
      ],
      commonMistakes: [
        {
          error: "使用可變物件（如 [] 或 {}）當作預設參數值",
          why: "預設參數值只會在函式定義時建立一次，若在函式內修改該串列，會影響後續每一次呼叫。",
          fix: "改用 None 當預設值，並在函式內寫 `if items is None: items = []`。"
        },
        {
          error: "SyntaxError: positional argument follows keyword argument",
          why: "呼叫函式時把位置引數寫在關鍵字引數之後。",
          fix: "所有位置引數必須放在關鍵字引數之前。"
        }
      ],
      basicPractice: {
        question: "定義函式 sum_all(*nums)，計算任意多個數字的總和並回傳，測試 sum_all(10, 20, 30, 40)。",
        hint: "在函式中使用內建函式 sum(nums)。",
        solution: `def sum_all(*nums):
    return sum(nums)

print(sum_all(10, 20, 30, 40))`
      },
      advancedChallenge: {
        question: "定義函式 min_max(numbers) 同時傳回串列的最小值與最大值，並用 lo, hi 接收印出 [18, 5, 42, 9] 的結果。",
        hint: "使用 return min(numbers), max(numbers)。",
        solution: `def min_max(numbers):
    return min(numbers), max(numbers)

lo, hi = min_max([18, 5, 42, 9])
print(f"最小: {lo}, 最大: {hi}")`
      }
    },

    "py-6-4": {
      id: "py-6-4",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-4 函式的說明文件",
      enTitle: "Function Docstrings",
      difficulty: "基礎",
      estTime: "10 分鐘",
      objectives: [
        "學會撰寫符合 PEP 257 規範的函式說明文件（Docstring）",
        "了解如何透過 __doc__ 屬性與 help() 檢視函式文件",
        "區分一般井字號註解（#）與說明文件（\"\"\"...\"\"\"）的差異"
      ],
      syntax: `def func(x):
    """簡述函式功能。

    Args:
        x (int): 輸入數值。
    Returns:
        int: 計算結果。
    """
    return x * 2`,
      description: `在大型專案或團隊協作中，寫出清楚的函式說明文件（Docstring）能讓其他開發者與 IDE 自動提示快速理解函式用途、參數型態與傳回值。

1. **Docstring 位置**：必須是函式主體的**第一行敘述**，以三個雙引號 \`"""..."""\` 包圍。
2. **與 \`#\` 註解的差異**：\`#\` 註解在程式執行時期會被忽略；Docstring 則會被保存在函式物件的 \`__doc__\` 屬性中，可供 \`help()\` 與文件產生工具讀取。
3. **常見風格**：實務上常採用 Google Style 或 NumPy Style，清楚列出功能摘要、參數（Args）與傳回值（Returns）。`,
      codeSnippet: `import inspect

def calc_area(width, height):
    """計算矩形面積。

    Args:
        width (float): 矩形寬度。
        height (float): 矩形高度。

    Returns:
        float: 矩形面積。
    """
    return width * height

print("面積:", calc_area(5, 8))
print("--- 說明文件 ---")
print(inspect.getdoc(calc_area))`,
      expectedOutput: `面積: 40
--- 說明文件 ---
計算矩形面積。

Args:
    width (float): 矩形寬度。
    height (float): 矩形高度。

Returns:
    float: 矩形面積。`,
      lineExplanations: [
        { line: '"""計算矩形面積。...', desc: "緊接在 def 下一行的三引號字串會被 Python 辨識為該函式的 Docstring。" },
        { line: "inspect.getdoc(calc_area)", desc: "讀取函式物件的 __doc__ 屬性並自動清除多餘縮排，在不同 Python 版本輸出一致。" },
        { line: "return width * height", desc: "回傳矩形寬度乘以高度的計算結果。" }
      ],
      commonMistakes: [
        {
          error: "將三引號說明寫在 def 上方，導致 func.__doc__ 為 None",
          why: "Python 只會把函式主體內部的「第一行字串常值」註冊為 __doc__，寫在 def 外面不會綁定到函式。",
          fix: "務必將 \"\"\"...\"\"\" 縮排放在 def 敘述的下一行。"
        }
      ],
      basicPractice: {
        question: "建立函式 double(x) 並為它撰寫單行 Docstring「將輸入數值乘以 2 並傳回。」，最後印出 double.__doc__。",
        hint: "在 def double(x): 下一行縮排寫入三引號字串。",
        solution: `def double(x):
    """將輸入數值乘以 2 並傳回。"""
    return x * 2

print(double.__doc__)`
      },
      advancedChallenge: {
        question: "建立一個函式 format_price(amount, currency='TWD')，撰寫包含 Args 與 Returns 的多行 Docstring，並只印出 Docstring 的第一行摘要。",
        hint: "使用 format_price.__doc__.splitlines()[0] 取得第一行。",
        solution: `def format_price(amount, currency="TWD"):
    """將金額格式化為含幣別的字串。

    Args:
        amount (int): 金額。
        currency (str): 幣別代碼。
    Returns:
        str: 格式化後的價格字串。
    """
    return f"{currency} {amount:,}"

print(format_price(1500))
print(format_price.__doc__.splitlines()[0])`
      }
    },

    "py-6-5": {
      id: "py-6-5",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-5 函式視為物件",
      enTitle: "Functions as First-Class Objects",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "理解 Python 中函式屬於一級物件（First-Class Object）的概念",
        "學會將函式指派給變數、存入串列或字典中動態呼叫",
        "學會將函式當作引數傳遞給高階函式（Higher-Order Function）"
      ],
      syntax: `alias = my_func
ops = {"add": add_func}
result = apply_op(my_func, 10, 5)`,
      description: `在 Python 中，一切皆物件，函式也不例外！函式是**一級物件（First-Class Object）**，代表它可以像整數或字串一樣被操作：

1. **指派給變數**：\`fn = add\`（不加括號），之後就能用 \`fn(3, 5)\` 呼叫。
2. **存進資料結構**：可以把多個函式放進串列或字典，實作「函式分派表（Dispatch Table）」，取代冗長的 \`if-elif\` 判斷。
3. **作為引數傳遞**：把函式傳入另一個函式（稱為高階函式），例如內建的 \`sorted(data, key=...)\` 或自訂的運算套用器。`,
      codeSnippet: `def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

def apply_operation(func, x, y):
    print(f"執行函式: {func.__name__}")
    return func(x, y)

# 1. 將函式存入字典（分派表）
operations = {"+": add, "*": multiply}

# 2. 動態取出函式並作為引數傳遞
print("結果1:", apply_operation(operations["+"], 6, 4))
print("結果2:", apply_operation(operations["*"], 6, 4))`,
      expectedOutput: `執行函式: add
結果1: 10
執行函式: multiply
結果2: 24`,
      lineExplanations: [
        { line: "def apply_operation(func, x, y):", desc: "接收一個函式物件 func 與兩個數值，並在內部呼叫 func(x, y)。" },
        { line: "func.__name__", desc: "每個函式物件都擁有 __name__ 屬性，記錄其原始函式名稱。" },
        { line: 'operations = {"+": add, "*": multiply}', desc: "字典的值直接存放函式物件（不加括號），建立運算符號到函式的對應表。" }
      ],
      commonMistakes: [
        {
          error: "傳遞函式時誤加小括號，例如 apply_operation(add(), 6, 4)",
          why: "加上小括號會立刻執行 add()，而不是把 add 函式本身傳進去。",
          fix: "傳遞函式物件時不要加小括號，寫成 apply_operation(add, 6, 4)。"
        }
      ],
      basicPractice: {
        question: "定義函式 shout(text) 回傳大寫文字，將它指派給變數 loud，再用 loud('hello') 印出結果。",
        hint: "使用 loud = shout（不加括號）。",
        solution: `def shout(text):
    return text.upper()

loud = shout
print(loud("hello"))`
      },
      advancedChallenge: {
        question: "建立一個高階函式 transform_list(items, func)，將串列中每個元素套用 func 後回傳新串列，並用自訂函式 triple(x) 測試 [1, 2, 3, 4]。",
        hint: "在 transform_list 中使用 [func(item) for item in items]。",
        solution: `def triple(x):
    return x * 3

def transform_list(items, func):
    return [func(item) for item in items]

print(transform_list([1, 2, 3, 4], triple))`
      }
    },

    "py-6-6": {
      id: "py-6-6",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-6 函式lambda",
      enTitle: "Lambda Anonymous Functions",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "理解 lambda 匿名函式的語法結構與限制（僅限單一運算式）",
        "學會將 lambda 搭配 sorted()、map()、filter() 進行資料處理",
        "判斷何時適合使用 lambda，何時應改用正式 def 函式"
      ],
      syntax: `lambda 參數1, 參數2: 運算式
sorted(items, key=lambda item: item[1])`,
      description: `\`lambda\` 用來建立簡短、單行的**匿名函式（Anonymous Function）**，不需要寫 \`def\` 與 \`return\`，會自動傳回冒號後方運算式的結果。

1. **核心語法**：\`lambda 參數: 單一運算式\`。因為只能有一個運算式，不能包含多行敘述或指派陳述句。
2. **最佳使用時機**：作為一次性回呼函式傳給 \`sorted(..., key=...)\`、\`map()\` 或 \`filter()\`。
3. **可讀性原則**：如果邏輯較複雜或會被多處重複使用，請優先使用 \`def\` 定義具名函式。`,
      codeSnippet: `products = [
    ("鍵盤", 1200),
    ("滑鼠", 650),
    ("螢幕", 5400),
    ("耳機", 1800)
]

# 依價格由低到高排序
by_price = sorted(products, key=lambda item: item[1])
print("依價格排序:", by_price)

# 篩選價格超過 1000 元的商品
expensive = list(filter(lambda item: item[1] > 1000, products))
print("千元以上:", [name for name, _ in expensive])

# 將所有數字平方
nums = [2, 4, 6]
squared = list(map(lambda x: x ** 2, nums))
print("平方結果:", squared)`,
      expectedOutput: `依價格排序: [('滑鼠', 650), ('鍵盤', 1200), ('耳機', 1800), ('螢幕', 5400)]
千元以上: ['鍵盤', '螢幕', '耳機']
平方結果: [4, 16, 36]`,
      lineExplanations: [
        { line: "sorted(products, key=lambda item: item[1])", desc: "透過 lambda 指定以每個元組的第 2 個元素（價格）作為排序依據。" },
        { line: "filter(lambda item: item[1] > 1000, products)", desc: "保留符合條件（價格大於 1000）的項目，並用 list() 轉為串列。" },
        { line: "map(lambda x: x ** 2, nums)", desc: "對串列中每個元素套用平方運算。" }
      ],
      commonMistakes: [
        {
          error: "在 lambda 裡面寫 return，例如 lambda x: return x + 1",
          why: "lambda 本身就會自動回傳運算式結果，加入 return 會觸發 SyntaxError。",
          fix: "移除 return 關鍵字，直接寫成 lambda x: x + 1。"
        }
      ],
      basicPractice: {
        question: "使用 sorted() 與 lambda，將串列 ['apple', 'kiwi', 'banana', 'fig'] 依照字串長度由短到長排序並印出。",
        hint: "設定 key=lambda s: len(s)。",
        solution: `words = ["apple", "kiwi", "banana", "fig"]
print(sorted(words, key=lambda s: len(s)))`
      },
      advancedChallenge: {
        question: "使用 filter() 與 lambda 從 [12, 7, 19, 24, 30, 5] 中選出所有 3 的倍數並轉成串列印出。",
        hint: "條件為 x % 3 == 0。",
        solution: `nums = [12, 7, 19, 24, 30, 5]
result = list(filter(lambda x: x % 3 == 0, nums))
print(result)`
      }
    },

    "py-6-7": {
      id: "py-6-7",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-7 產生器(generator)",
      enTitle: "Generators & yield",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解產生器（Generator）的惰性求值（Lazy Evaluation）與節省記憶體優勢",
        "掌握使用 yield 關鍵字撰寫產生器函式與 next() 逐步取值",
        "學會使用產生器運算式（Generator Expression）取代大型串列"
      ],
      syntax: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

gen_expr = (x * x for x in range(5))`,
      description: `當資料量非常龐大時，若一次建立整個串列會消耗大量記憶體。**產生器（Generator）**透過「需要時才產出下一筆」的惰性求值（Lazy Evaluation）機制解決這個問題。

1. **yield 關鍵字**：函式只要包含 \`yield\`，呼叫它就不會立刻執行主體，而是回傳一個產生器物件。每次呼叫 \`next()\` 或用 \`for\` 迴圈迭代時，程式會執行到 \`yield\` 並**暫停**（保留所有區域變數狀態）。
2. **單次迭代特性**：產生器走訪完畢後就會耗盡，無法倒帶重頭再讀。
3. **產生器運算式**：把串列推導式的中括號 \`[]\` 換成小括號 \`()\`，即可建立輕量級產生器。`,
      codeSnippet: `def countdown(start):
    while start > 0:
        yield start
        start -= 1

gen = countdown(3)
print("第一步:", next(gen))
print("剩餘項目:", list(gen))

# 產生器運算式：計算 1~5 的平方總和（不建立完整串列）
total = sum(x ** 2 for x in range(1, 6))
print("1~5 平方總和:", total)`,
      expectedOutput: `第一步: 3
剩餘項目: [2, 1]
1~5 平方總和: 55`,
      lineExplanations: [
        { line: "yield start", desc: "產出目前的 start 數值並暫停函式執行，等待下一次取值時再從下一行繼續。" },
        { line: "next(gen)", desc: "手動推進產生器一次，取得第一個產出值 3。" },
        { line: "list(gen)", desc: "消耗產生器剩餘的所有值（2 與 1）並收集成串列。" },
        { line: "sum(x ** 2 for x in range(1, 6))", desc: "直接把產生器運算式傳給 sum()，邊產生邊加總，幾乎不佔額外記憶體。" }
      ],
      commonMistakes: [
        {
          error: "StopIteration（過度呼叫 next()）",
          why: "產生器已經沒有下一個元素時，再次呼叫 next() 會拋出 StopIteration 例外。",
          fix: "多數情況請改用 for 迴圈迭代，或在 next(gen, 預設值) 中提供結束預設值。"
        },
        {
          error: "對同一個產生器執行兩次 for 迴圈，第二次完全沒有輸出",
          why: "產生器屬於一次性迭代器，走訪完即耗盡。",
          fix: "若需多次走訪，請重新呼叫產生器函式建立新物件，或先轉存為 list。"
        }
      ],
      basicPractice: {
        question: "撰寫產生器函式 even_numbers(limit)，依序 yield 從 0 到 limit（含）之間的所有偶數，並用 for 迴圈印出 limit=6 的結果。",
        hint: "使用 range(0, limit + 1, 2) 搭配 yield。",
        solution: `def even_numbers(limit):
    for n in range(0, limit + 1, 2):
        yield n

for num in even_numbers(6):
    print(num)`
      },
      advancedChallenge: {
        question: "撰寫費氏數列產生器 fib_gen(count)，依序產出前 count 個費氏數（0, 1, 1, 2, 3, 5...），並印出 list(fib_gen(7))。",
        hint: "維護變數 a, b = 0, 1，每次 yield a 後更新 a, b = b, a + b。",
        solution: `def fib_gen(count):
    a, b = 0, 1
    for _ in range(count):
        yield a
        a, b = b, a + b

print(list(fib_gen(7)))`
      }
    },

    "py-6-8": {
      id: "py-6-8",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-8 內部函式",
      enTitle: "Nested (Inner) Functions",
      difficulty: "中階",
      estTime: "12 分鐘",
      objectives: [
        "理解在函式內部定義輔助函式（Inner Function）的語法與作用域",
        "掌握 LEGB 變數搜尋規則（Local、Enclosing、Global、Built-in）",
        "學會用內部函式封裝僅供外層函式使用的輔助邏輯"
      ],
      syntax: `def outer(data):
    def helper(x):
        return x.strip().lower()
    return [helper(item) for item in data]`,
      description: `Python 允許在一個函式內部再定義另一個函式，稱為**內部函式（Inner Function / Nested Function）**。

1. **資訊隱藏與封裝**：如果某段輔助邏輯只在特定函式裡用到，將它定義為內部函式可避免汙染全域命名空間。
2. **LEGB 作用域規則**：內部函式可以讀取外層函式（Enclosing）的變數，但外層無法直接存取內部函式的區域變數。
3. **為閉包與裝飾器鋪路**：理解內部函式的結構，是學習下一單元 Closure（閉包）與 Decorator（裝飾器）的關鍵基礎。`,
      codeSnippet: `def clean_tags(raw_tags, prefix="#"):
    def normalize(tag):
        cleaned = tag.strip().lower()
        return f"{prefix}{cleaned}"

    return [normalize(t) for t in raw_tags if t.strip()]

tags = ["  Python ", "  ", " WebDev", "AI "]
print(clean_tags(tags))
print(clean_tags(tags, prefix="@"))`,
      expectedOutput: `['#python', '#webdev', '#ai']
['@python', '@webdev', '@ai']`,
      lineExplanations: [
        { line: "def normalize(tag):", desc: "定義在 clean_tags 內部的輔助函式，外部程式無法直接呼叫它。" },
        { line: 'return f"{prefix}{cleaned}"', desc: "內部函式可以直接讀取外層函式的參數 prefix（Enclosing 作用域）。" },
        { line: "if t.strip()", desc: "先過濾掉純空白字串，再將有效標籤送進 normalize() 處理。" }
      ],
      commonMistakes: [
        {
          error: "NameError: name 'normalize' is not defined",
          why: "嘗試在 outer 函式外部直接呼叫內部函式。",
          fix: "內部函式僅在外層函式作用域內有效；若需外部呼叫，請將其移至頂層定義或由外層函式 return 傳出。"
        }
      ],
      basicPractice: {
        question: "建立外層函式 format_greeting(name)，內含輔助函式 decorate(text) 在文字前後加上 '=== ' 與 ' ==='，並回傳裝飾後的問候語。",
        hint: "在 format_greeting 內部呼叫 decorate(f'Hello, {name}')。",
        solution: `def format_greeting(name):
    def decorate(text):
        return f"=== {text} ==="
    return decorate(f"Hello, {name}")

print(format_greeting("Alice"))`
      },
      advancedChallenge: {
        question: "建立函式 calc_stats(nums)，內部定義 avg(data) 計算平均值，最後回傳字典 {'count': 數量, 'avg': 平均值}，測試 [10, 20, 30, 40]。",
        hint: "在內部函式計算 sum(data) / len(data)。",
        solution: `def calc_stats(nums):
    def avg(data):
        return sum(data) / len(data)
    return {"count": len(nums), "avg": avg(nums)}

print(calc_stats([10, 20, 30, 40]))`
      }
    },

    "py-6-9": {
      id: "py-6-9",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-9 closure 函式",
      enTitle: "Closures & nonlocal",
      difficulty: "進階",
      estTime: "18 分鐘",
      objectives: [
        "理解閉包（Closure）的三個構成條件與狀態保存原理",
        "學會使用閉包建立「函式工廠」（Function Factory）",
        "掌握使用 nonlocal 關鍵字在內部函式修改外層變數"
      ],
      syntax: `def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply`,
      description: `**閉包（Closure）**是指「內部函式記住了它誕生時外層函式的變數環境」，即使外層函式已經執行結束，那些變數依然會被安全保存下來供內部函式使用。

構成閉包的三個條件：
1. 必須存在巢狀函式（外層函式包著內部函式）。
2. 內部函式參照了外層函式的區域變數（自由變數）。
3. 外層函式將內部函式物件作為傳回值回傳（注意不加括號）。

若內部函式要**重新指派**外層變數（例如計數器累加），必須宣告 \`nonlocal 變數名\`，否則 Python 會將它視為新的區域變數而觸發 \`UnboundLocalError\`。`,
      codeSnippet: `def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

def make_counter(start=0):
    count = start
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

double = make_multiplier(2)
triple = make_multiplier(3)
print("double(7) =", double(7))
print("triple(7) =", triple(7))

counter = make_counter(10)
print("計數:", counter(), counter(), counter())`,
      expectedOutput: `double(7) = 14
triple(7) = 21
計數: 11 12 13`,
      lineExplanations: [
        { line: "return multiply", desc: "回傳內部函式物件本身，同時把 factor 的值封裝進閉包環境。" },
        { line: "double = make_multiplier(2)", desc: "建立一個專屬乘以 2 的函式，彼此與 triple 擁有獨立的狀態。" },
        { line: "nonlocal count", desc: "宣告要修改外層函式的 count 變數，而非建立新的區域變數。" },
        { line: "counter(), counter(), counter()", desc: "每次呼叫都會延續上一次保存的 count 數值，依序回傳 11、12、13。" }
      ],
      commonMistakes: [
        {
          error: "UnboundLocalError: cannot access local variable 'count' where it is not associated with a value",
          why: "在內部函式直接寫 count += 1 卻沒有加上 nonlocal count。",
          fix: "在修改外層變數之前，加上一行 `nonlocal count`。"
        }
      ],
      basicPractice: {
        question: "建立閉包函式 make_adder(n)，回傳一個能將輸入加上 n 的函式，並建立 add_5 = make_adder(5) 測試 add_5(12)。",
        hint: "在內部函式 return x + n，外層回傳內部函式名稱。",
        solution: `def make_adder(n):
    def adder(x):
        return x + n
    return adder

add_5 = make_adder(5)
print(add_5(12))`
      },
      advancedChallenge: {
        question: "建立一個存款帳戶閉包 make_wallet(initial=0)，回傳 deposit(amount) 函式，每次呼叫會累加餘額並回傳最新餘額。初始 100，依序存入 50 與 30。",
        hint: "使用 nonlocal balance 來累加餘額。",
        solution: `def make_wallet(initial=0):
    balance = initial
    def deposit(amount):
        nonlocal balance
        balance += amount
        return balance
    return deposit

wallet = make_wallet(100)
print(wallet(50))
print(wallet(30))`
      }
    },

    "py-6-10": {
      id: "py-6-10",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-10 Decorator(裝飾器)",
      enTitle: "Decorators",
      difficulty: "進階",
      estTime: "20 分鐘",
      objectives: [
        "理解裝飾器（Decorator）如何利用閉包在不修改原函式下擴充功能",
        "掌握 @decorator 語法糖與 *args, **kwargs 通用包裝寫法",
        "學會使用 functools.wraps 保留被裝飾函式的名稱與說明文件"
      ],
      syntax: `from functools import wraps

def my_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        # 執行前附加邏輯
        result = func(*args, **kwargs)
        # 執行後附加邏輯
        return result
    return wrapper`,
      description: `**裝飾器（Decorator）**是建立在「函式為物件」與「閉包」之上的進階語法，常用於日誌記錄（Logging）、權限驗證、快取與執行時間量測。

1. **語法糖本質**：在函式上方寫 \`@log_call\`，完全等同於在定義後執行 \`add = log_call(add)\`。
2. **通用參數轉發**：內部包裝函式 \`wrapper\` 通常使用 \`*args, **kwargs\`，以便相容任意參數簽章的目標函式。
3. **保留元資料**：務必在 \`wrapper\` 上方加上 \`@wraps(func)\`，否則原函式的 \`__name__\` 與 \`__doc__\` 會被 \`wrapper\` 蓋掉。`,
      codeSnippet: `from functools import wraps

def log_call(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"[LOG] 呼叫 {func.__name__}，參數: {args}")
        result = func(*args, **kwargs)
        print(f"[LOG] {func.__name__} 傳回: {result}")
        return result
    return wrapper

@log_call
def multiply(a, b):
    """計算兩數乘積。"""
    return a * b

ans = multiply(6, 7)
print("最終答案:", ans)
print("保留的函式名稱:", multiply.__name__)`,
      expectedOutput: `[LOG] 呼叫 multiply，參數: (6, 7)
[LOG] multiply 傳回: 42
最終答案: 42
保留的函式名稱: multiply`,
      lineExplanations: [
        { line: "@wraps(func)", desc: "將原函式 func 的 __name__ 與 __doc__ 等屬性複製到 wrapper 上。" },
        { line: "def wrapper(*args, **kwargs):", desc: "接收任意位置與關鍵字引數，再原封不動轉交給原函式 func。" },
        { line: "return result", desc: "將原函式的傳回值交回給外部呼叫端，避免遺失計算結果。" },
        { line: "@log_call", desc: "套用裝飾器，讓 multiply 每次被呼叫時自動印出前後日誌。" }
      ],
      commonMistakes: [
        {
          error: "忘記在 wrapper 裡寫 return result，導致被裝飾的函式永遠回傳 None",
          why: "只執行了 func(*args, **kwargs) 卻沒有將結果傳回。",
          fix: "務必用變數接住 func(...) 的結果，並在 wrapper 結尾 return result。"
        }
      ],
      basicPractice: {
        question: "撰寫裝飾器 announce(func)，在執行原函式前印出「開始執行」，執行後印出「執行完畢」，並套用在 say_hi() 上。",
        hint: "在 wrapper 中依序印出訊息並呼叫 func(*args, **kwargs)。",
        solution: `from functools import wraps

def announce(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("開始執行")
        result = func(*args, **kwargs)
        print("執行完畢")
        return result
    return wrapper

@announce
def say_hi():
    print("Hi!")

say_hi()`
      },
      advancedChallenge: {
        question: "撰寫裝飾器 uppercase_result(func)，將原函式回傳的字串自動轉成大寫後再傳回，並套用在 greet(name) 上測試 greet('python')。",
        hint: "在 wrapper 中回傳 func(*args, **kwargs).upper()。",
        solution: `from functools import wraps

def uppercase_result(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@uppercase_result
def greet(name):
    return f"hello, {name}"

print(greet("python"))`
      }
    },

    "py-6-11": {
      id: "py-6-11",
      stageId: 106,
      categoryId: "python-complete",
      title: "6-11 遞迴",
      enTitle: "Recursion",
      difficulty: "進階",
      estTime: "18 分鐘",
      objectives: [
        "理解遞迴（Recursion）由「終止條件」與「遞迴步驟」組成的核心結構",
        "學會以遞迴實作階乘（Factorial）與巢狀資料加總等問題",
        "認識遞迴深度上限（RecursionError）與記憶化快取（lru_cache）優化"
      ],
      syntax: `def factorial(n):
    if n <= 1:          # 終止條件 (Base Case)
        return 1
    return n * factorial(n - 1)  # 遞迴步驟`,
      description: `**遞迴（Recursion）**是指「函式在內部呼叫自己」，將大問題不斷拆解成結構相同但規模更小的子問題。

寫好遞迴必須具備兩個要件：
1. **終止條件（Base Case）**：最簡單、不需再遞迴就能直接回傳答案的情況，避免無限呼叫。
2. **遞迴步驟（Recursive Step）**：呼叫自己，且傳入的引數必須**逐步逼近終止條件**。

此外，Python 預設限制最大遞迴深度約為 1000 層；對於會重複計算子問題的遞迴（例如費氏數列），可以搭配標準函式庫 \`functools.lru_cache\` 進行記憶化優化。`,
      codeSnippet: `from functools import lru_cache

def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

@lru_cache(maxsize=None)
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print("5! =", factorial(5))
print("費氏數列前 8 項:", [fibonacci(i) for i in range(8)])`,
      expectedOutput: `5! = 120
費氏數列前 8 項: [0, 1, 1, 2, 3, 5, 8, 13]`,
      lineExplanations: [
        { line: "if n <= 1: return 1", desc: "階乘的終止條件：0! 與 1! 皆為 1，停止繼續往下呼叫。" },
        { line: "return n * factorial(n - 1)", desc: "將 n! 拆解為 n 乘以 (n-1)!，每次呼叫 n 都減 1 逼近終止條件。" },
        { line: "@lru_cache(maxsize=None)", desc: "快取已計算過的 fibonacci(n) 結果，將指數級時間複雜度降為線性。" }
      ],
      commonMistakes: [
        {
          error: "RecursionError: maximum recursion depth exceeded",
          why: "忘記寫終止條件，或者遞迴參數沒有朝終止條件收斂（例如誤寫 factorial(n + 1)）。",
          fix: "確認有明確的 Base Case，並檢查每次遞迴呼叫都確實縮小問題規模。"
        }
      ],
      basicPractice: {
        question: "使用遞迴撰寫函式 sum_to(n)，計算 1 + 2 + ... + n 的總和，並印出 sum_to(10)。",
        hint: "終止條件為 n <= 1 時回傳 n；否則回傳 n + sum_to(n - 1)。",
        solution: `def sum_to(n):
    if n <= 1:
        return n
    return n + sum_to(n - 1)

print(sum_to(10))`
      },
      advancedChallenge: {
        question: "撰寫遞迴函式 flatten_sum(data)，計算任意深度巢狀串列（例如 [1, [2, [3, 4]], 5]）中所有整數的總和。",
        hint: "走訪每個元素，若 isinstance(item, list) 就遞迴呼叫 flatten_sum(item)，否則直接累加。",
        solution: `def flatten_sum(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += flatten_sum(item)
        else:
            total += item
    return total

print(flatten_sum([1, [2, [3, 4]], 5]))`
      }
    },

    // =========================================================================
    // CH7 模組、套件與獨立程式
    // =========================================================================
    "py-7-1": {
      id: "py-7-1",
      stageId: 107,
      categoryId: "python-complete",
      title: "7-1 模組",
      enTitle: "Modules & Importing",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "理解模組（Module）就是一個 .py 檔案，用來組織與重複使用程式碼",
        "掌握 import、from ... import ... 與 import ... as ... 三種匯入寫法",
        "學會運用 Python 標準函式庫模組（如 math、statistics、datetime）"
      ],
      syntax: `import math
from statistics import mean, median
import datetime as dt`,
      description: `在 Python 中，任何一個 \`.py\` 檔案都是一個**模組（Module）**。Python 內建豐富的「標準函式庫（Standard Library）」，我們只需透過 \`import\` 即可直接取用經過充分測試的功能。

1. **\`import 模組名\`**：匯入整個模組，呼叫時須加上前綴（如 \`math.sqrt(16)\`），最不容易發生命名衝突。
2. **\`from 模組名 import 名稱\`**：只匯入特定函式或常數，可直接呼叫（如 \`mean(scores)\`）。
3. **\`import 模組名 as 別名\`**：為較長的模組名稱取簡短別名（例如 \`import datetime as dt\`），讓程式碼更俐落。
4. **避免 \`from 模組 import *\`**：這會把模組內所有名稱傾倒進目前命名空間，容易覆蓋既有變數且難以追蹤來源。`,
      codeSnippet: `import math
from statistics import mean, median
import datetime as dt

# 1. 使用 math 模組計算圓面積與平方根
radius = 5
area = math.pi * math.pow(radius, 2)
print(f"半徑 {radius} 的圓面積: {area:.2f}")
print("sqrt(81) =", math.sqrt(81))

# 2. 使用 statistics 模組計算平均值與中位數
scores = [78, 85, 92, 88, 70]
print(f"平均: {mean(scores)}, 中位數: {median(scores)}")

# 3. 使用 datetime 模組建立日期
launch_day = dt.date(2026, 9, 1)
print("專案啟動日:", launch_day.isoformat())`,
      expectedOutput: `半徑 5 的圓面積: 78.54
sqrt(81) = 9.0
平均: 82.6, 中位數: 85
專案啟動日: 2026-09-01`,
      lineExplanations: [
        { line: "import math", desc: "匯入內建數學模組，透過 math.pi 與 math.sqrt 存取常數與函式。" },
        { line: "from statistics import mean, median", desc: "只匯入統計模組中的 mean 與 median 兩個函式，呼叫時免寫模組前綴。" },
        { line: "import datetime as dt", desc: "將 datetime 模組取別名為 dt，簡化後續呼叫。" },
        { line: "launch_day.isoformat()", desc: "將日期物件格式化為標準 ISO 8601 字串（YYYY-MM-DD）。" }
      ],
      commonMistakes: [
        {
          error: "把自己的程式檔命名為 math.py 或 random.py，導致 AttributeError",
          why: "Python 會優先搜尋目前資料夾，結果匯入到你自己的檔案而非標準函式庫。",
          fix: "自訂 .py 檔名切勿與內建模組（如 math、json、csv、random、os）撞名。"
        },
        {
          error: "ModuleNotFoundError: No module named '...'",
          why: "模組名稱拼錯，或該第三方套件尚未透過 pip 安裝在目前的 Python 環境。",
          fix: "檢查模組拼字，或使用 pip install 安裝套件並確認虛擬環境正確。"
        }
      ],
      basicPractice: {
        question: "匯入 math 模組，計算並印出 3.2 的無條件進位（math.ceil）與無條件捨去（math.floor）。",
        hint: "分別呼叫 math.ceil(3.2) 與 math.floor(3.2)。",
        solution: `import math

print("ceil:", math.ceil(3.2))
print("floor:", math.floor(3.2))`
      },
      advancedChallenge: {
        question: "從 math 模組匯入 gcd 與 lcm，計算 24 與 36 的最大公因數與最小公倍數並印出。",
        hint: "使用 from math import gcd, lcm。",
        solution: `from math import gcd, lcm

print("最大公因數:", gcd(24, 36))
print("最小公倍數:", lcm(24, 36))`
      }
    },

    "py-7-2": {
      id: "py-7-2",
      stageId: 107,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "7-2 套件",
      enTitle: "Packages & __init__.py",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解套件（Package）是如何用資料夾與 __init__.py 組織多個模組",
        "學會規劃清楚的專案套件目錄結構與子模組匯入路徑",
        "區分絕對匯入（Absolute Import）與相對匯入（Relative Import）的適用時機"
      ],
      syntax: `# 目錄結構範例：
# my_toolkit/
# ├── __init__.py
# ├── math_ops.py
# └── text_ops.py

from my_toolkit import math_ops
from my_toolkit.text_ops import slugify`,
      description: `當專案規模變大、單一模組不足以容納所有功能時，可以把相關模組放進同一個資料夾中，構成**套件（Package）**。

1. **\`__init__.py\` 的作用**：標記該資料夾為標準套件，並在套件被首次匯入時自動執行初始化邏輯，也常用來決定對外公開的介面（\`__all__\`）。
2. **絕對匯入（建議）**：從專案根目錄寫出完整路徑，例如 \`from my_toolkit.math_ops import add\`，清楚明確。
3. **相對匯入**：在套件內部模組之間可使用點號表示相對位置（如 \`from .math_ops import add\`），但該檔案須以模組方式執行，不可直接當主程式執行。

> 💡 本單元示範多檔案套件結構，建議於本機資料夾建立對應檔案後執行驗證。`,
      codeSnippet: `# ==========================================
# 專案目錄結構：
# shop_pkg/
# ├── __init__.py
# ├── pricing.py
# └── formatting.py
# main.py
# ==========================================

# --- 檔案 1: shop_pkg/pricing.py ---
def apply_tax(amount, rate=0.05):
    return round(amount * (1 + rate), 2)

# --- 檔案 2: shop_pkg/formatting.py ---
def format_twd(amount):
    return f"NT$ {amount:,.2f}"

# --- 檔案 3: shop_pkg/__init__.py ---
# 實務上會在 __init__.py 中寫：
# from .pricing import apply_tax
# from .formatting import format_twd
# __all__ = ["apply_tax", "format_twd"]

# --- 檔案 4: main.py（示範執行邏輯）---
# 實務上寫：from shop_pkg import apply_tax, format_twd
price_with_tax = apply_tax(1000)
print("含稅金額:", format_twd(price_with_tax))`,
      expectedOutput: `[本機套件執行結果]
含稅金額: NT$ 1,050.00`,
      lineExplanations: [
        { line: "shop_pkg/__init__.py", desc: "套件初始化檔案，可將常用函式提升到套件頂層匯出，簡化外部呼叫路徑。" },
        { line: "from .pricing import apply_tax", desc: "使用單點 . 進行套件內相對匯入，代表從同一層套件載入 pricing 模組。" },
        { line: '__all__ = ["apply_tax", "format_twd"]', desc: "明確定義套件對外公開的符號清單。" },
        { line: "from shop_pkg import apply_tax, format_twd", desc: "在專案主程式 main.py 中直接從套件頂層匯入所需功能。" }
      ],
      commonMistakes: [
        {
          error: "ImportError: attempted relative import with no known parent package",
          why: "直接用 `python shop_pkg/pricing.py` 執行含有相對匯入（from .xxx）的子模組。",
          fix: "請回到專案根目錄，改用模組模式執行：`python -m shop_pkg.pricing`。"
        }
      ],
      basicPractice: {
        question: "規劃一個名為 converters 的套件，包含 length.py（km_to_miles）與 weight.py（kg_to_lb），寫出 __init__.py 匯出兩個函式的寫法。",
        hint: "在 __init__.py 中使用相對匯入 from .length import km_to_miles。",
        solution: `# converters/__init__.py
from .length import km_to_miles
from .weight import kg_to_lb

__all__ = ["km_to_miles", "kg_to_lb"]`
      },
      advancedChallenge: {
        question: "若套件結構為 app/utils/logger.py，請寫出在 app/main.py 中使用絕對匯入取得 setup_logger 函式，以及從終端機執行 app/main.py 的標準指令。",
        hint: "使用 from app.utils.logger import setup_logger 與 python -m app.main。",
        solution: `# app/main.py
from app.utils.logger import setup_logger

logger = setup_logger()
# 終端機於根目錄執行：python -m app.main`
      }
    },

    "py-7-3": {
      id: "py-7-3",
      stageId: 107,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "7-3 腳本程式",
      enTitle: "Standalone Scripts & CLI Arguments",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解 __name__ == '__main__' 進入點保護機制的作用",
        "學會使用 sys.argv 與標準模組 argparse 解析命令列引數",
        "能夠撰寫既可獨立執行又可被其他程式匯入的雙用 Python 腳本"
      ],
      syntax: `import argparse

def main():
    parser = argparse.ArgumentParser(description="工具說明")
    parser.add_argument("name", help="使用者名稱")
    args = parser.parse_args()
    print(f"Hello, {args.name}")

if __name__ == "__main__":
    main()`,
      description: `在實務開發與自動化任務中，我們常會把 Python 寫成可直接從終端機執行的**獨立腳本程式（Script / CLI Tool）**。

1. **\`if __name__ == "__main__":\`**：當檔案被直接執行時，\`__name__\` 的值為 \`"__main__"\`；若被其他檔案 \`import\`，\`__name__\` 則是模組名稱。加上這層判斷可避免被匯入時意外執行主流程。
2. **\`sys.argv\`**：最簡單的命令列參數串列，\`sys.argv[0]\` 是腳本檔名，其後為使用者傳入的字串引數。
3. **\`argparse\` 模組**：官方推薦的命令列解析器，能自動處理參數型別轉換、預設值、旗標（如 \`--repeat\`）並自動產生 \`--help\` 說明文件。`,
      codeSnippet: `import argparse
import sys

def build_greeting(name, repeat=1, upper=False):
    msg = f"哈囉，{name}！"
    if upper:
        msg = msg.upper()
    return [msg for _ in range(repeat)]

def main(argv=None):
    parser = argparse.ArgumentParser(description="命令列問候工具範例")
    parser.add_argument("name", help="要問候的對象名稱")
    parser.add_argument("-r", "--repeat", type=int, default=1, help="重複次數")
    parser.add_argument("--upper", action="store_true", help="是否轉為大寫")

    args = parser.parse_args(argv)
    for line in build_greeting(args.name, args.repeat, args.upper):
        print(line)

if __name__ == "__main__":
    # 本機執行範例：python greet_cli.py Dean --repeat 2 --upper
    print("sys.argv 原始參數:", sys.argv)
    main()`,
      expectedOutput: `[本機終端機執行：python greet_cli.py Dean --repeat 2 --upper]
sys.argv 原始參數: ['greet_cli.py', 'Dean', '--repeat', '2', '--upper']
哈囉，DEAN！
哈囉，DEAN！`,
      lineExplanations: [
        { line: "argparse.ArgumentParser(...)", desc: "建立命令列參數解析器，並自動支援 -h / --help 查詢用法。" },
        { line: 'parser.add_argument("-r", "--repeat", type=int, default=1)', desc: "定義選用參數，自動將命令列字串轉型為整數，未提供時預設為 1。" },
        { line: 'action="store_true"', desc: "建立布林旗標參數，有加上 --upper 時為 True，未加時為 False。" },
        { line: 'if __name__ == "__main__":', desc: "確保只有直接執行此腳本時才呼叫 main()，被其他程式 import 時不會觸發。" }
      ],
      commonMistakes: [
        {
          error: "使用 sys.argv[1] 取得數字後直接做加減，觸發 TypeError",
          why: "sys.argv 內所有元素都是字串（str），不會自動轉成整數。",
          fix: "手動使用 int(sys.argv[1]) 轉型，或改用 argparse 並設定 type=int。"
        }
      ],
      basicPractice: {
        question: "寫一個腳本 calc_double.py，使用 argparse 接收一個整數位置參數 num，印出它的兩倍，並加上 __main__ 保護。",
        hint: "使用 parser.add_argument('num', type=int)。",
        solution: `import argparse

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("num", type=int)
    args = parser.parse_args()
    print(args.num * 2)

if __name__ == "__main__":
    main()`
      },
      advancedChallenge: {
        question: "擴充腳本接收兩個數字參數 a、b 與一個選用參數 --op（可選 add 或 mul，預設 add），依指定運算印出結果。",
        hint: "在 add_argument 中使用 choices=['add', 'mul'] 與 default='add'。",
        solution: `import argparse

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("a", type=float)
    parser.add_argument("b", type=float)
    parser.add_argument("--op", choices=["add", "mul"], default="add")
    args = parser.parse_args()
    result = args.a + args.b if args.op == "add" else args.a * args.b
    print(result)

if __name__ == "__main__":
    main()`
      }
    },

    // =========================================================================
    // CH8 類別與例外
    // =========================================================================
    "py-8-1": {
      id: "py-8-1",
      stageId: 108,
      categoryId: "python-complete",
      title: "8-1 類別",
      enTitle: "Classes & Object-Oriented Programming",
      difficulty: "中階",
      estTime: "20 分鐘",
      objectives: [
        "理解類別（Class）與實例物件（Instance）的藍圖與實體關係",
        "掌握建構式 __init__、self 參數、實例方法與特殊方法 __str__",
        "學會使用繼承（Inheritance）與 super() 重複利用父類別程式碼"
      ],
      syntax: `class Device:
    def __init__(self, name):
        self.name = name

    def status(self):
        return f"{self.name}: 就緒"

class Sensor(Device):
    def __init__(self, name, unit):
        super().__init__(name)
        self.unit = unit`,
      description: `**類別（Class）**是物件導向程式設計（OOP）的核心，能把「資料（屬性）」與「操作資料的行為（方法）」封裝在同一個藍圖中。

1. **\`__init__\` 建構式**：建立新物件時自動執行，用來初始化該實例的屬性。
2. **\`self\` 參數**：類別內所有實例方法的第一個參數固定命名為 \`self\`，代表「目前正在操作的那個物件本身」。
3. **繼承（Inheritance）與 \`super()\`**：子類別可以繼承父類別的屬性與方法，並透過 \`super().__init__(...)\` 呼叫父類別初始化，再擴充或覆寫（Override）專屬行為。`,
      codeSnippet: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def __str__(self):
        return f"帳戶({self.owner}): 餘額 {self.balance} 元"

class SavingsAccount(BankAccount):
    def __init__(self, owner, balance=0, rate=0.02):
        super().__init__(owner, balance)
        self.rate = rate

    def add_interest(self):
        interest = round(self.balance * self.rate)
        self.balance += interest
        return interest

acc = SavingsAccount("小美", 10000, rate=0.03)
acc.deposit(2000)
earned = acc.add_interest()
print("本次利息:", earned)
print(acc)`,
      expectedOutput: `本次利息: 360
帳戶(小美): 餘額 12360 元`,
      lineExplanations: [
        { line: "def __init__(self, owner, balance=0):", desc: "初始化帳戶持有人與餘額，綁定到實例屬性 self.owner 與 self.balance。" },
        { line: "def __str__(self):", desc: "定義物件被 print() 印出時的可讀文字格式。" },
        { line: "class SavingsAccount(BankAccount):", desc: "建立儲蓄帳戶子類別，繼承 BankAccount 的 deposit 與 __str__ 方法。" },
        { line: "super().__init__(owner, balance)", desc: "呼叫父類別的 __init__ 完成共用屬性初始化，再新增利率屬性 self.rate。" }
      ],
      commonMistakes: [
        {
          error: "TypeError: deposit() takes 1 positional argument but 2 were given",
          why: "定義類別方法時忘記在參數列第一個位置寫上 self。",
          fix: "所有實例方法的第一個參數都必須寫 self，例如 `def deposit(self, amount):`。"
        },
        {
          error: "在類別頂層直接寫 items = [] 當作實例屬性",
          why: "寫在 class 下方的是「類別屬性」，會被所有實例共用，修改一個會影響全部物件。",
          fix: "每個物件獨立擁有的串列或字典，應在 `__init__` 裡用 `self.items = []` 建立。"
        }
      ],
      basicPractice: {
        question: "建立一個 Rectangle 類別，建構式接收 width 與 height，並提供 area() 方法傳回面積，建立寬 6、高 4 的實例並印出面積。",
        hint: "在 area(self) 中回傳 self.width * self.height。",
        solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

rect = Rectangle(6, 4)
print(rect.area())`
      },
      advancedChallenge: {
        question: "建立父類別 Animal（含 name 與 speak()）與子類別 Dog（覆寫 speak() 回傳 '{name} 汪汪叫'），建立名為 '小白' 的 Dog 並印出 speak() 結果。",
        hint: "在 Dog 中定義同名方法 def speak(self): 覆寫父類別行為。",
        solution: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} 發出聲音"

class Dog(Animal):
    def speak(self):
        return f"{self.name} 汪汪叫"

dog = Dog("小白")
print(dog.speak())`
      }
    },

    "py-8-2": {
      id: "py-8-2",
      stageId: 108,
      categoryId: "python-complete",
      title: "8-2 例外(exception)",
      enTitle: "Exception Handling",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解例外處理 try / except / else / finally 的完整執行流程",
        "學會精準捕捉特定例外型別（如 ValueError、ZeroDivisionError）而非籠統全抓",
        "學會使用 raise 主動拋出例外與建立自訂例外類別"
      ],
      syntax: `try:
    result = 10 / x
except ZeroDivisionError as e:
    print("除數不可為 0:", e)
else:
    print("計算成功:", result)
finally:
    print("收尾清理完成")`,
      description: `程式在執行階段常會遇到預期外的狀況（例如除以 0、格式錯誤、檔案不存在）。若未處理，程式就會直接崩潰終止。Python 透過**例外處理機制**讓程式能優雅地應對錯誤：

1. **\`try\`**：包住可能發生錯誤的程式碼。
2. **\`except 特定例外 as e\`**：當對應例外發生時執行補救邏輯；應指定具體例外型別，避免使用空白 \`except:\` 掩蓋真正的 Bug。
3. **\`else\`**：只有當 \`try\` 區塊**完全沒有發生例外**時才執行。
4. **\`finally\`**：不論有沒有發生例外**一定會執行**，適合釋放資源或記錄收尾。
5. **\`raise\` 與自訂例外**：繼承 \`Exception\` 即可定義具商業語意的錯誤類別。`,
      codeSnippet: `class NegativeAgeError(Exception):
    """年齡不可為負數的自訂例外。"""

def parse_ratio(text):
    try:
        value = int(text)
        ratio = 100 / value
    except ValueError:
        return "錯誤：請輸入有效整數"
    except ZeroDivisionError:
        return "錯誤：除數不可為 0"
    else:
        return f"計算成功：{ratio:.1f}"
    finally:
        print(f"[記錄] 已處理輸入 '{text}'")

print(parse_ratio("4"))
print(parse_ratio("0"))
print(parse_ratio("abc"))

try:
    age = -5
    if age < 0:
        raise NegativeAgeError("年齡不能小於 0")
except NegativeAgeError as err:
    print("捕捉自訂例外:", err)`,
      expectedOutput: `[記錄] 已處理輸入 '4'
計算成功：25.0
[記錄] 已處理輸入 '0'
錯誤：除數不可為 0
[記錄] 已處理輸入 'abc'
錯誤：請輸入有效整數
捕捉自訂例外: 年齡不能小於 0`,
      lineExplanations: [
        { line: "class NegativeAgeError(Exception):", desc: "繼承內建 Exception 類別，建立專屬業務邏輯的自訂例外。" },
        { line: "except ValueError: / except ZeroDivisionError:", desc: "針對不同錯誤原因分別給予清楚的處理訊息。" },
        { line: "else: return ...", desc: "只有在 int(text) 與 100 / value 都成功時才會進入 else 區塊。" },
        { line: "finally: print(...)", desc: "無論成功或失敗，在函式 return 之前一定會先執行 finally 區塊。" }
      ],
      commonMistakes: [
        {
          error: "寫成裸露的 except: pass，把所有錯誤靜默吃掉",
          why: "這會連帶隱藏拼字錯誤（NameError）或邏輯錯誤，讓除錯變得極為困難。",
          fix: "永遠指定明確的例外型別（如 except ValueError:），並至少記錄或回報錯誤訊息。"
        }
      ],
      basicPractice: {
        question: "撰寫函式 safe_int(text, default=0)，嘗試將字串轉為整數；若觸發 ValueError 則傳回 default，並測試 '42' 與 'xyz'。",
        hint: "在 try 區塊中 return int(text)，於 except ValueError 區塊 return default。",
        solution: `def safe_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default

print(safe_int("42"))
print(safe_int("xyz"))`
      },
      advancedChallenge: {
        question: "撰寫函式 withdraw(balance, amount)，若 amount <= 0 拋出 ValueError('提款金額必須大於 0')，若餘額不足拋出 ValueError('餘額不足')，否則回傳新餘額。用 try/except 測試提款 1500（餘額 1000）。",
        hint: "在函式內使用 raise ValueError(...)，外部以 try/except ValueError as e 捕捉印出。",
        solution: `def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("提款金額必須大於 0")
    if amount > balance:
        raise ValueError("餘額不足")
    return balance - amount

try:
    print(withdraw(1000, 1500))
except ValueError as e:
    print("交易失敗:", e)`
      }
    },

    // =========================================================================
    // CH9 進階字串處理
    // =========================================================================
    "py-9-1": {
      id: "py-9-1",
      stageId: 109,
      categoryId: "python-complete",
      title: "9-1 ASCII 編碼",
      enTitle: "ASCII Encoding",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "理解 ASCII 編碼以 0~127 整數對應英文字母、數字與控制字元的原理",
        "熟練使用 ord()（字元轉編碼）與 chr()（編碼轉字元）",
        "學會利用 ASCII 數值特性進行字元偏移（如凱撒加密）與格式檢查"
      ],
      syntax: `code = ord("A")     # 65
char = chr(65)      # 'A'
raw = "Hi".encode("ascii")`,
      description: `電腦底層只認識 0 與 1 的二進位數字，因此需要「字元編碼表」將文字對應到整數。**ASCII（American Standard Code for Information Interchange）**是最經典的 7-bit 編碼標準，共定義 128 個字元（0～127）：

1. **常見區間**：數字 \`'0'~'9'\` 為 48～57；大寫英文 \`'A'~'Z'\` 為 65～90；小寫英文 \`'a'~'z'\` 為 97～122（大小寫相差固定為 32）。
2. **雙向轉換函式**：\`ord(ch)\` 取得單一字元的編碼整數；\`chr(num)\` 將整數還原為字元。
3. **ASCII 限制**：只能表示基本英文、數字與符號，遇到中文或 Emoji 時若強制使用 \`encode("ascii")\` 會拋出 \`UnicodeEncodeError\`。`,
      codeSnippet: `# 1. ord() 與 chr() 雙向轉換
for ch in ["0", "A", "a"]:
    print(f"字元 '{ch}' -> ASCII {ord(ch)}")

print("ASCII 66 對應字元:", chr(66))
print("'a' 與 'A' 的編碼差:", ord("a") - ord("A"))

# 2. 簡易凱撒位移（大寫英文向後位移 3 格）
secret = "PYTHON"
shifted = "".join(chr((ord(c) - ord("A") + 3) % 26 + ord("A")) for c in secret)
print(f"凱撒位移(+3): {secret} -> {shifted}")

# 3. 檢查字串是否全為 ASCII
print("Hello 是純 ASCII?", "Hello".isascii())
print("你好 是純 ASCII?", "你好".isascii())`,
      expectedOutput: `字元 '0' -> ASCII 48
字元 'A' -> ASCII 65
字元 'a' -> ASCII 97
ASCII 66 對應字元: B
'a' 與 'A' 的編碼差: 32
凱撒位移(+3): PYTHON -> SBWKRQ
Hello 是純 ASCII? True
你好 是純 ASCII? False`,
      lineExplanations: [
        { line: "ord(ch)", desc: "將單一字元轉換為對應的整數編碼（例如 'A' -> 65）。" },
        { line: "chr(66)", desc: "將整數 66 轉回字元 'B'。" },
        { line: "chr((ord(c) - ord('A') + 3) % 26 + ord('A'))", desc: "先將 A~Z 正規化為 0~25，加上位移量並取模 26 循環，最後再加回 ord('A')。" },
        { line: '"你好".isascii()', desc: "內建方法快速判斷字串是否全部落在 ASCII（0~127）範圍內。" }
      ],
      commonMistakes: [
        {
          error: "TypeError: ord() expected a character, but string of length 2 found",
          why: "把長度超過 1 的字串直接傳入 ord()。",
          fix: "ord() 一次只能處理單一字元，若要轉換整個字串請搭配迴圈或串列推導式 `[ord(c) for c in text]`。"
        }
      ],
      basicPractice: {
        question: "使用串列推導式與 ord()，印出字串 'ABC' 每個字元的 ASCII 編碼串列。",
        hint: "寫成 [ord(c) for c in 'ABC']。",
        solution: `codes = [ord(c) for c in "ABC"]
print(codes)`
      },
      advancedChallenge: {
        question: "不用內建 .upper()，請利用 ord() 與 chr() 將純小寫英文字串 'hello' 轉成大寫 'HELLO'。",
        hint: "小寫與大寫 ASCII 差值為 32，將每個字元減去 32 再轉回 chr()。",
        solution: `word = "hello"
upper_word = "".join(chr(ord(c) - 32) for c in word)
print(upper_word)`
      }
    },

    "py-9-2": {
      id: "py-9-2",
      stageId: 109,
      categoryId: "python-complete",
      title: "9-2 Unicode 編碼",
      enTitle: "Unicode & UTF-8 Encoding",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "區分 Unicode 碼位（Code Point）與實體編碼方式（UTF-8、UTF-16、Big5）",
        "熟練使用 str.encode() 與 bytes.decode() 進行字串與位元組互轉",
        "理解跨平台亂碼成因與統一採用 UTF-8 編碼的最佳實務"
      ],
      syntax: `raw_bytes = "台灣".encode("utf-8")
text = raw_bytes.decode("utf-8")
hex_code = hex(ord("台"))`,
      description: `為了讓全球所有語言文字（繁體中文、日文、阿拉伯文、Emoji 等）都能統一表示，**Unicode** 為每個字元分配了全球唯一的「碼位（Code Point，例如 \`U+53F0\` 代表「台」）」。

1. **\`str\` vs \`bytes\`**：Python 3 的 \`str\` 內部儲存的是抽象的 Unicode 字元序列；要存檔或透過網路傳輸時，必須透過 \`.encode("utf-8")\` 轉成**位元組（\`bytes\`）**；讀取回來則用 \`.decode("utf-8")\` 還原。
2. **UTF-8 變動長度優勢**：英文 ASCII 仍只佔 1 byte，常見繁體中文字佔 3 bytes，Emoji 佔 4 bytes，兼顧相容性與空間效率。
3. **亂碼的真相**：用 A 編碼（例如 UTF-8）寫入，卻用 B 編碼（例如 Big5 / CP950）解碼，就會出現亂碼或 \`UnicodeDecodeError\`。`,
      codeSnippet: `text = "Python台灣"

# 1. 檢視 Unicode 碼位（U+XXXX）
print("字元數 (len):", len(text))
print("'台' 的 Unicode 碼位:", f"U+{ord('台'):04X}")

# 2. 編碼為 UTF-8 位元組
utf8_bytes = text.encode("utf-8")
print("UTF-8 位元組長度:", len(utf8_bytes))
print("UTF-8 十六進位:", utf8_bytes.hex(" "))

# 3. 從位元組解碼回字串
restored = utf8_bytes.decode("utf-8")
print("解碼還原:", restored)

# 4. 使用 Unicode 跳脫字元表示中文
print("跳脫表示:", "\\u53f0\\u7063")`,
      expectedOutput: `字元數 (len): 8
'台' 的 Unicode 碼位: U+53F0
UTF-8 位元組長度: 12
UTF-8 十六進位: 50 79 74 68 6f 6e e5 8f b0 e7 81 a3
解碼還原: Python台灣
跳脫表示: 台灣`,
      lineExplanations: [
        { line: "f\"U+{ord('台'):04X}\"", desc: "將「台」的碼位整數格式化為至少 4 位的大寫十六進位（U+53F0）。" },
        { line: 'text.encode("utf-8")', desc: "把 6 個英文字元（6 bytes）與 2 個中文字元（各 3 bytes）編碼為 12 bytes。" },
        { line: 'utf8_bytes.hex(" ")', desc: "以空白分隔印出每個位元組的十六進位數值，方便除錯與封包比對。" },
        { line: 'utf8_bytes.decode("utf-8")', desc: "以相同編碼 UTF-8 將位元組無損還原為 Python 字串。" }
      ],
      commonMistakes: [
        {
          error: "UnicodeDecodeError: 'utf-8' codec can't decode byte ...",
          why: "檔案或封包實際上是以 Big5 / CP950 編碼，卻強行用 UTF-8 解碼。",
          fix: "確認資料來源編碼，或使用正確編碼解碼；若容許略過壞字元可加上 errors='replace'。"
        }
      ],
      basicPractice: {
        question: "將字串 '你好' 以 UTF-8 編碼為 bytes，印出其位元組長度，再解碼回字串印出。",
        hint: "使用 .encode('utf-8') 與 .decode('utf-8')。",
        solution: `b = "你好".encode("utf-8")
print("位元組長度:", len(b))
print("還原字串:", b.decode("utf-8"))`
      },
      advancedChallenge: {
        question: "將字串 '台北' 分別以 'utf-8' 與 'utf-16' 編碼，比較並印出兩者佔用的位元組長度差異。",
        hint: "UTF-16 預設會額外加上 2 bytes 的 BOM（Byte Order Mark）。",
        solution: `s = "台北"
b_utf8 = s.encode("utf-8")
b_utf16 = s.encode("utf-16")
print("UTF-8 長度:", len(b_utf8))
print("UTF-16 長度:", len(b_utf16))`
      }
    },

    "py-9-3": {
      id: "py-9-3",
      stageId: 109,
      categoryId: "python-complete",
      title: "9-3 正規表示式(regular expression)",
      enTitle: "Regular Expressions (re)",
      difficulty: "進階",
      estTime: "22 分鐘",
      objectives: [
        "掌握 re 模組核心函式：re.search()、re.findall() 與 re.sub()",
        "學會使用原生字串 r\"...\" 與常見元字元（\\d、\\w、+、*、{m,n}、群組 ()）",
        "能夠實作日誌解析、格式驗證與敏感資訊遮罩"
      ],
      syntax: `import re

m = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", text)
items = re.findall(r"\\d+", text)
masked = re.sub(r"\\d{4}$", "****", phone)`,
      description: `**正規表示式（Regular Expression，簡稱 Regex）**是一種用特殊規則字串來「搜尋、擷取、驗證與替換」文字模式的強大工具。

1. **一律使用原生字串 \`r"..."\`**：避免 Python 先把 \`\\d\`、\`\\s\` 等反斜線當成一般字串跳脫字元處理。
2. **常用符號**：\`\\d\`（數字）、\`\\w\`（字母數字底線）、\`\\s\`（空白）、\`+\`（1 次以上）、\`*\`（0 次以上）、\`{n}\`（剛好 n 次）、\`(...)\`（擷取群組）。
3. **三大核心函式**：
   - \`re.search()\`：找出第一筆符合的結果（傳回 Match 物件或 None）。
   - \`re.findall()\`：找出所有符合的項目並回傳串列。
   - \`re.sub()\`：將符合模式的文字批次替換為指定字串。`,
      codeSnippet: `import re

log = "2026-09-10 [INFO] Device=HMI-01 IP=192.168.0.50 Temp=36.5C; Backup=192.168.0.51"

# 1. search + 群組擷取日期與裝置名稱
m = re.search(r"(\\d{4}-\\d{2}-\\d{2}).*Device=([A-Z]+-\\d+)", log)
if m:
    print("日期:", m.group(1))
    print("裝置:", m.group(2))

# 2. findall 找出所有 IPv4 位址
ips = re.findall(r"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", log)
print("所有 IP:", ips)

# 3. sub 將手機號碼中間四碼遮罩
phone = "聯絡電話: 0912-345-678"
masked = re.sub(r"(09\\d{2})-\\d{3}-(\\d{3})", r"\\1-***-\\2", phone)
print("遮罩結果:", masked)`,
      expectedOutput: `日期: 2026-09-10
裝置: HMI-01
所有 IP: ['192.168.0.50', '192.168.0.51']
遮罩結果: 聯絡電話: 0912-***-678`,
      lineExplanations: [
        { line: 're.search(r"(\\d{4}-\\d{2}-\\d{2}).*Device=([A-Z]+-\\d+)", log)', desc: "利用兩組小括號 () 擷取日期與裝置編號，透過 m.group(1) 與 m.group(2) 取出。" },
        { line: '(?:\\d{1,3}\\.){3}', desc: "使用非擷取群組 (?:...) 重複比對三段「數字加點」，避免 findall 只回傳群組內容。" },
        { line: 're.sub(..., r"\\1-***-\\2", phone)', desc: "在替換字串中用 \\1 與 \\2 參照前兩個擷取群組，只遮蔽中間三碼。" }
      ],
      commonMistakes: [
        {
          error: "直接對 re.search() 結果呼叫 .group()，沒檢查 None 導致 AttributeError",
          why: "當字串中找不到符合項目時，re.search() 會傳回 None。",
          fix: "務必先用 `if m:` 檢查是否有比對成功，再存取 `m.group(...)`。"
        },
        {
          error: "忘記加 r 前綴，導致 \\b 被當成退格字元而非單字邊界",
          why: "一般字串會把 \\b 解析為 ASCII 0x08 退格符。",
          fix: "撰寫正規表示式樣式時，習慣一律加上 r 前綴（如 r\"\\bword\\b\"）。"
        }
      ],
      basicPractice: {
        question: "使用 re.findall() 從字串 '訂單 A102 金額 450 元，運費 60 元' 中擷取所有純數字並印出。",
        hint: "樣式使用 r'\\d+'。",
        solution: `import re

text = "訂單 A102 金額 450 元，運費 60 元"
print(re.findall(r"\\d+", text))`
      },
      advancedChallenge: {
        question: "使用 re.sub() 將字串 'Python   is   very    cool' 中多個連續空白縮減為單一空白並印出。",
        hint: "使用樣式 r'\\s+' 替換為 ' '。",
        solution: `import re

text = "Python   is   very    cool"
print(re.sub(r"\\s+", " ", text))`
      }
    },

    // =========================================================================
    // CH10 資料夾與檔案
    // =========================================================================
    "py-10-1": {
      id: "py-10-1",
      stageId: 110,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "10-1 資料夾與檔案相關模組",
      enTitle: "Folders & File System Modules (pathlib / os)",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "掌握現代標準模組 pathlib.Path 進行跨平台路徑組合與查詢",
        "學會建立資料夾（mkdir）、走訪檔案（glob）與檢查路徑是否存在",
        "認識 os 與 shutil 模組在環境變數與檔案複製搬移中的角色"
      ],
      syntax: `from pathlib import Path

base = Path("workspace") / "logs"
base.mkdir(parents=True, exist_ok=True)
for py_file in base.glob("*.py"):
    print(py_file.name)`,
      description: `在 Python 中處理資料夾與路徑時，現代標準做法是優先使用 **\`pathlib\` 模組**（Python 3.4+ 內建），它用物件導向方式取代繁瑣的字串拼接，並自動相容 Windows（\`\\\`）與 Linux/macOS（\`/\`）路徑分隔符號。

1. **路徑組合**：使用 \`/\` 運算子串接路徑（如 \`Path("data") / "report.txt"\`），安全又直覺。
2. **常用屬性與方法**：\`.name\`（檔名）、\`.stem\`（不含副檔名）、\`.suffix\`（副檔名）、\`.exists()\`（是否存在）、\`.mkdir(parents=True, exist_ok=True)\`（遞迴建立資料夾）。
3. **搭配 \`shutil\`**：需要複製檔案（\`shutil.copy2\`）或整包刪除資料夾（\`shutil.rmtree\`）時，可搭配 \`shutil\` 模組使用。`,
      codeSnippet: `from pathlib import Path
import shutil

# 1. 建立跨平台路徑與資料夾
work_dir = Path("demo_workspace") / "reports"
work_dir.mkdir(parents=True, exist_ok=True)

# 2. 建立示範空檔案並檢視路徑資訊
sample_file = work_dir / "summary_2026.txt"
sample_file.touch()

print("完整路徑:", sample_file.resolve())
print("檔名:", sample_file.name)
print("主檔名:", sample_file.stem, "| 副檔名:", sample_file.suffix)

# 3. 列出資料夾內所有 .txt 檔案
txt_files = [p.name for p in work_dir.glob("*.txt")]
print("找到的 txt 檔案:", txt_files)

# 4. 清理示範資料夾
shutil.rmtree(Path("demo_workspace"))`,
      expectedOutput: `[本機檔案系統執行結果]
完整路徑: <目前工作目錄>/demo_workspace/reports/summary_2026.txt
檔名: summary_2026.txt
主檔名: summary_2026 | 副檔名: .txt
找到的 txt 檔案: ['summary_2026.txt']`,
      lineExplanations: [
        { line: 'Path("demo_workspace") / "reports"', desc: "使用 / 運算子安全串接子目錄，在 Windows 與 Linux 皆能正確運作。" },
        { line: "work_dir.mkdir(parents=True, exist_ok=True)", desc: "自動建立所有缺少的父目錄；若資料夾已存在也不會報錯。" },
        { line: 'work_dir.glob("*.txt")', desc: "依萬用字元篩選資料夾內所有符合副檔名的檔案。" },
        { line: 'shutil.rmtree(Path("demo_workspace"))', desc: "遞迴刪除整個非空資料夾（執行時務必確認路徑正確）。" }
      ],
      commonMistakes: [
        {
          error: "FileExistsError: Cannot create a file when that file already exists",
          why: "呼叫 mkdir() 時未加上 exist_ok=True，當資料夾已存在就會拋出例外。",
          fix: "習慣加上 `mkdir(parents=True, exist_ok=True)`。"
        }
      ],
      basicPractice: {
        question: "使用 pathlib 列出目前目錄（Path.cwd()）下所有副檔名為 .py 的檔案名稱。",
        hint: "使用 Path.cwd().glob('*.py') 並印出每個項目的 .name。",
        solution: `from pathlib import Path

for p in Path.cwd().glob("*.py"):
    print(p.name)`
      },
      advancedChallenge: {
        question: "撰寫一段程式，使用 Path('backup') 建立備份資料夾，並用 rglob('*.txt') 遞迴找出目前目錄下所有子目錄的 .txt 檔案個數。",
        hint: "使用 list(Path.cwd().rglob('*.txt')) 計算長度。",
        solution: `from pathlib import Path

Path("backup").mkdir(exist_ok=True)
all_txt = list(Path.cwd().rglob("*.txt"))
print("共有 txt 檔案數:", len(all_txt))`
      }
    },

    "py-10-2": {
      id: "py-10-2",
      stageId: 110,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "10-2 存取文字檔",
      enTitle: "Reading & Writing Text Files",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "掌握使用 with open(..., encoding='utf-8') 安全開關檔案的慣用法",
        "區分讀取模式 'r'、覆寫模式 'w' 與附加模式 'a' 的行為差異",
        "學會逐行讀取大型文字檔以節省記憶體"
      ],
      syntax: `with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("第一行\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`,
      description: `存取文字檔是日常資料處理最頻繁的操作。撰寫檔案讀寫程式碼時，請務必遵守兩個黃金準則：

1. **永遠使用 \`with\` 上下文管理器**：離開 \`with\` 縮排區塊後，Python 會自動關閉檔案並刷新緩衝區，即使中途發生例外也不會造成檔案鎖定或資源外洩。
2. **明確指定 \`encoding="utf-8"\`**：Windows 預設編碼常為 CP950（Big5），若不指定 \`encoding="utf-8"\`，讀寫繁體中文檔案時極易發生跨平台亂碼或 \`UnicodeDecodeError\`。
3. **常用模式**：\`"r"\`（唯讀）、\`"w"\`（新建或清空覆寫）、\`"a"\`（在檔尾附加內容）。`,
      codeSnippet: `from pathlib import Path

file_path = Path("sample_notes.txt")

# 1. 寫入文字檔（"w" 模式會覆蓋舊內容）
lines = ["Python 檔案存取教學", "一律指定 UTF-8 編碼", "使用 with 自動關檔"]
with open(file_path, "w", encoding="utf-8") as f:
    for line in lines:
        f.write(line + "\\n")

# 2. 附加新的一行（"a" 模式保留原內容）
with open(file_path, "a", encoding="utf-8") as f:
    f.write("附加：完成測試！\\n")

# 3. 逐行讀取文字檔
with open(file_path, "r", encoding="utf-8") as f:
    for idx, line in enumerate(f, start=1):
        print(f"第 {idx} 行: {line.strip()}")`,
      expectedOutput: `[本機檔案讀寫執行結果]
第 1 行: Python 檔案存取教學
第 2 行: 一律指定 UTF-8 編碼
第 3 行: 使用 with 自動關檔
第 4 行: 附加：完成測試！`,
      lineExplanations: [
        { line: 'with open(file_path, "w", encoding="utf-8") as f:', desc: "以 UTF-8 編碼開啟寫入模式，離開 with 區塊自動關閉檔案。" },
        { line: 'f.write(line + "\\n")', desc: "write() 不會自動換行，必須明確加上 \\n。" },
        { line: 'open(file_path, "a", encoding="utf-8")', desc: "使用附加模式 'a' 在既有檔案尾端新增資料而不清空原內容。" },
        { line: "for idx, line in enumerate(f, start=1):", desc: "直接迭代檔案物件可逐行讀取，不會一次把超大檔案全部載入記憶體。" }
      ],
      commonMistakes: [
        {
          error: "在 Windows 讀取 UTF-8 中文檔時出現 UnicodeDecodeError: 'cp950' codec can't decode",
          why: "open() 未指定 encoding 參數，Windows 預設改用系統編碼 cp950 讀取。",
          fix: "所有文字檔讀寫都明確加上 `encoding=\"utf-8\"`。"
        }
      ],
      basicPractice: {
        question: "使用 with open 將 ['蘋果', '香蕉', '芒果'] 寫入 fruits.txt（每項一行），再讀取印出全部內容。",
        hint: "寫入用 'w' 模式，讀取用 'r' 模式與 f.read()。",
        solution: `fruits = ["蘋果", "香蕉", "芒果"]
with open("fruits.txt", "w", encoding="utf-8") as f:
    f.write("\\n".join(fruits) + "\\n")

with open("fruits.txt", "r", encoding="utf-8") as f:
    print(f.read())`
      },
      advancedChallenge: {
        question: "讀取一個日誌檔 app.log，只篩選出包含 '[ERROR]' 的行，並寫入新的錯誤報告檔 errors_only.log。",
        hint: "同時用兩個 with open 或先讀入再寫出，判斷 `if '[ERROR]' in line:`。",
        solution: `with open("app.log", "r", encoding="utf-8") as src, open("errors_only.log", "w", encoding="utf-8") as dst:
    for line in src:
        if "[ERROR]" in line:
            dst.write(line)`
      }
    },

    "py-10-3": {
      id: "py-10-3",
      stageId: 110,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "10-3 存取csv 檔",
      enTitle: "Reading & Writing CSV Files",
      difficulty: "中階",
      estTime: "18 分鐘",
      objectives: [
        "理解為何不該用 split(',') 土法解析 CSV，而應使用標準 csv 模組",
        "熟練使用 csv.DictWriter 與 csv.DictReader 以欄位名稱讀寫表格資料",
        "掌握 newline='' 與 utf-8-sig（給 Excel 正常顯示中文）的實務設定"
      ],
      syntax: `import csv

with open("data.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerow({"name": "小明", "score": 95})`,
      description: `**CSV（Comma-Separated Values）**是最通用的純文字表格格式，廣泛用於資料交換、感測器記錄與 Excel 報表。

1. **為什麼要用 \`csv\` 模組**：當欄位內容本身包含逗號或換行（例如 \`"台北市, 大安區"\`）時，直接用 \`split(",")\` 會切錯欄；內建 \`csv\` 模組能自動處理引號跳脫。
2. **務必加上 \`newline=""\`**：在 Windows 上開啟 CSV 檔案時，若未傳入 \`newline=""\`，\`csv.writer\` 寫出的檔案會多出額外空行。
3. **推薦 \`DictReader\` / \`DictWriter\`**：直接以標題列欄位名稱（字典鍵值）存取資料，程式碼比索引 \`row[0]\` 更易讀且不怕欄位順序變動。`,
      codeSnippet: `import csv

csv_path = "devices.csv"
records = [
    {"id": "HMI-01", "location": "產線 A, 一樓", "temp": 36.2},
    {"id": "HMI-02", "location": "產線 B, 二樓", "temp": 38.5},
]

# 1. 使用 DictWriter 寫入 CSV（加上 newline="" 避免 Windows 空行）
with open(csv_path, "w", encoding="utf-8", newline="") as f:
    fieldnames = ["id", "location", "temp"]
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(records)

# 2. 使用 DictReader 讀取並計算平均溫度
temps = []
with open(csv_path, "r", encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    for row in reader:
        print(f"{row['id']} @ {row['location']} -> {row['temp']}°C")
        temps.append(float(row["temp"]))

print(f"平均溫度: {sum(temps) / len(temps):.2f}°C")`,
      expectedOutput: `[本機 CSV 讀寫執行結果]
HMI-01 @ 產線 A, 一樓 -> 36.2°C
HMI-02 @ 產線 B, 二樓 -> 38.5°C
平均溫度: 37.35°C`,
      lineExplanations: [
        { line: 'open(csv_path, "w", encoding="utf-8", newline="")', desc: "官方文件強制建議搭配 newline=\"\"，讓 csv 模組自行掌控換行符號。" },
        { line: "writer.writeheader()", desc: "將 fieldnames 寫成 CSV 第一行的標題列。" },
        { line: "csv.DictReader(f)", desc: "自動將第一行視為欄位名稱，後續每一列都轉成字典物件。" },
        { line: 'float(row["temp"])', desc: "CSV 讀出的所有欄位值皆為字串，進行數值運算前必須手動轉型。" }
      ],
      commonMistakes: [
        {
          error: "Windows 上寫出的 CSV 每一筆資料之間多了一行空白列",
          why: "忘記在 open() 中設定 newline=\"\"，導致 \\r\\n 被重複轉換成 \\r\\r\\n。",
          fix: "讀寫 CSV 時一律在 open() 加上 `newline=\"\"`。"
        },
        {
          error: "用 Microsoft Excel 直接點開 UTF-8 CSV 出現中文亂碼",
          why: "Excel 預設需要 BOM 標記才能自動辨識 UTF-8。",
          fix: "若檔案要提供給 Excel 直接開啟，寫入時改用 `encoding=\"utf-8-sig\"`。"
        }
      ],
      basicPractice: {
        question: "使用 csv.writer 將二維串列 [['品項', '價格'], ['咖啡', 120], ['紅茶', 60]] 寫入 menu.csv。",
        hint: "建立 writer = csv.writer(f) 並呼叫 writer.writerows(rows)。",
        solution: `import csv

rows = [["品項", "價格"], ["咖啡", 120], ["紅茶", 60]]
with open("menu.csv", "w", encoding="utf-8-sig", newline="") as f:
    writer = csv.writer(f)
    writer.writerows(rows)`
      },
      advancedChallenge: {
        question: "使用 csv.DictReader 讀取 students.csv（欄位 name, score），篩選出 score >= 80 的學生姓名並印出。",
        hint: "記得先用 int(row['score']) 將分數轉成整數再比較。",
        solution: `import csv

with open("students.csv", "r", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        if int(row["score"]) >= 80:
            print(row["name"])`
      }
    },

    "py-10-4": {
      id: "py-10-4",
      stageId: 110,
      categoryId: "python-complete",
      runMode: "local-env",
      title: "10-4 存取二進位檔",
      enTitle: "Reading & Writing Binary Files",
      difficulty: "進階",
      estTime: "18 分鐘",
      objectives: [
        "理解二進位模式 'rb' / 'wb' 與文字模式的差異（不可指定 encoding）",
        "學會使用 struct 模組封裝與解析固定格式的二進位標頭（如韌體或封包）",
        "學會分塊讀取（Chunked Reading）大型二進位檔案並計算檔案特徵值"
      ],
      syntax: `import struct

header = struct.pack(">4sHH", b"FMW1", 2, 1024)
with open("firmware.bin", "wb") as f:
    f.write(header)`,
      description: `圖片、壓縮檔（ZIP/GZIP）、音訊或嵌入式設備的**韌體檔案（\`.bin\` / \`.fmw\`）**都不是純文字，必須以**二進位模式（Binary Mode）**直接存取原始位元組（\`bytes\`）。

1. **模式字元 \`b\`**：使用 \`"rb"\`（讀取二進位）或 \`"wb"\`（寫入二進位），注意**不可**傳入 \`encoding\` 參數，否則會拋出 \`ValueError\`。
2. **\`struct\` 模組解析標頭**：可用格式字串精準打包與解包位元組序（\`>\` Big-Endian、\`<\` Little-Endian）與數值型別（\`H\` 2-byte 無號整數、\`I\` 4-byte 無號整數）。
3. **魔術位元組（Magic Bytes）與分塊讀取**：常見檔案開頭都有識別簽章（如 GZIP 為 \`1f 8b\`）；讀取大檔時建議每次固定讀取 \`4096\` 或 \`65536\` bytes。`,
      codeSnippet: `import struct

bin_path = "demo_packet.bin"

# 1. 封裝二進位標頭：Magic(4B) + 版本號(uint16) + 酬載長度(uint32)，採 Big-Endian (>)
payload = b"\\x01\\x03\\x00\\x00\\x00\\x02"
header = struct.pack(">4sHI", b"NVKN", 207, len(payload))

with open(bin_path, "wb") as f:
    f.write(header + payload)

# 2. 讀取並解包驗證二進位內容
with open(bin_path, "rb") as f:
    raw_header = f.read(10)  # 4 + 2 + 4 = 10 bytes
    magic, version, length = struct.unpack(">4sHI", raw_header)
    body = f.read(length)

print("Magic 標頭:", magic)
print("版本編號:", version, "| 酬載長度:", length)
print("酬載 Hex:", body.hex(" "))`,
      expectedOutput: `[本機二進位檔案執行結果]
Magic 標頭: b'NVKN'
版本編號: 207 | 酬載長度: 6
酬載 Hex: 01 03 00 00 00 02`,
      lineExplanations: [
        { line: 'struct.pack(">4sHI", b"NVKN", 207, len(payload))', desc: "依 Big-Endian 位元組序打包 4 位元組字串、2 位元組無號短整數與 4 位元組無號整數。" },
        { line: 'open(bin_path, "wb")', desc: "以二進位寫入模式開檔，直接輸出原始 bytes 資料而不做任何換行或編碼轉換。" },
        { line: "f.read(10)", desc: "精準讀取檔案開頭 10 個位元組的標頭區段。" },
        { line: 'body.hex(" ")', desc: "將二進位酬載轉成易讀的十六進位格式，方便與十六進位編輯器對照。" }
      ],
      commonMistakes: [
        {
          error: "ValueError: binary mode doesn't take an encoding argument",
          why: "在 'rb' 或 'wb' 模式下同時傳入了 encoding='utf-8'。",
          fix: "二進位模式直接操作位元組，請移除 encoding 參數。"
        },
        {
          error: "TypeError: a bytes-like object is required, not 'str'",
          why: "在 'wb' 模式下直接寫入一般字串而非 bytes。",
          fix: "使用 b\"...\" 位元組常值，或先呼叫 .encode('utf-8') 轉換。"
        }
      ],
      basicPractice: {
        question: "開啟一個二進位檔案 sample.bin（'rb'），讀取前 4 個位元組並以十六進位字串印出（用於檢查檔案 Magic Bytes）。",
        hint: "使用 f.read(4).hex(' ')。",
        solution: `with open("sample.bin", "rb") as f:
    magic = f.read(4)
    print("前 4 位元組:", magic.hex(" "))`
      },
      advancedChallenge: {
        question: "撰寫一段分塊複製二進位檔案的程式，每次讀取 4096 bytes 從 source.bin 寫入 copy.bin，避免一次載入整個大檔。",
        hint: "使用 while chunk := src.read(4096): 迴圈逐塊寫出。",
        solution: `with open("source.bin", "rb") as src, open("copy.bin", "wb") as dst:
    while chunk := src.read(4096):
        dst.write(chunk)`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.PYTHON_CURRICULUM_PART2 = PYTHON_CURRICULUM_PART2;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PYTHON_CURRICULUM_PART2;
}
