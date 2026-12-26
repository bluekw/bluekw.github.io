/**
 * Python 初學到進階 (Python Beginner to Advanced)
 * 互動練習題庫 (Interactive Quiz Database)
 *
 * 涵蓋 8 大主題類別、60 道精選題目，包含 7 大題型：
 * 1. single: 單選題
 * 2. multiple: 多選題
 * 3. fill: 填空題
 * 4. reading: 程式碼閱讀題
 * 5. prediction: 執行結果預測題
 * 6. debugging: 程式除錯題
 * 7. coding: 程式碼撰寫/重組題
 */

const QUIZ_CATEGORIES = [
  {
    id: "strings",
    title: "字串處理",
    icon: "🔤",
    description: "索引切片、不可變性、方法操作、f-string、UTF-8 編碼與正規表示式"
  },
  {
    id: "basics_containers",
    title: "基礎語法與容器",
    icon: "📦",
    description: "CH1~CH3 資料型別、變數、運算子、tuple、list、dict 與 set"
  },
  {
    id: "flow_loops",
    title: "選擇與迴圈生成式",
    icon: "🔁",
    description: "CH4~CH5 條件分支、for/while、break/continue/else 與生成式"
  },
  {
    id: "functions_oop",
    title: "函式、類別與例外",
    icon: "🧩",
    description: "CH6~CH8 *args/**kwargs、lambda、yield、裝飾器、遞迴、OOP 與例外"
  },
  {
    id: "files_stdlib",
    title: "檔案與標準函式庫",
    icon: "📁",
    description: "CH10~CH11 pathlib、文字/CSV/二進位檔、datetime 與 collections"
  },
  {
    id: "web_db",
    title: "網頁資料與資料庫",
    icon: "🌐",
    description: "CH12~CH13 requests、JSON/XML、BeautifulSoup、SQLite 與 MySQL"
  },
  {
    id: "data_analysis",
    title: "第三方模組與分析",
    icon: "📊",
    description: "CH14~CH15 pip/venv、Pillow、NumPy、jieba 斷詞與 YouBike 圖表分析"
  },
  {
    id: "pyside6",
    title: "PySide6 桌面介面",
    icon: "🖥️",
    description: "Qt 視窗架構、佈局管理、訊號與槽、輸入元件與標準對話框"
  },
  {
    id: "leetcode_algo",
    title: "LeetCode 演算法實戰",
    icon: "🧠",
    description: "雜湊表、雙指標、滑動視窗、堆疊佇列、二分搜尋、動態規劃與時間複雜度"
  },
  {
    id: "testing_projects",
    title: "測試與實作專案 (PCC3e)",
    icon: "🚀",
    description: "pytest 自動化測試、Pygame 遊戲迴圈、資料視覺化與 Django Web 專案"
  }
];

const QUIZ_DATA = [
  // =============================================================
  // 類別一：字串處理 (strings) — 18 題
  // =============================================================
  {
    id: "q1-1",
    category: "strings",
    topicRef: "#/course/1-4",
    stageId: 1,
    type: "single",
    title: "字串不可變性觀念",
    difficulty: "基礎",
    prompt: "在 Python 中執行以下程式碼，會發生什麼結果？",
    code: `s = "python"
s[0] = "P"`,
    options: [
      "s 變為 \"Python\"",
      "拋出 TypeError 例外，因為字串為不可變物件",
      "拋出 IndexError 例外",
      "s 變為 [\"P\", \"y\", \"t\", \"h\", \"o\", \"n\"]"
    ],
    answer: 1,
    explanation: "Python 的字串是不可變物件（Immutable），不支援透過索引直接賦值修改字元。嘗試直接修改會引發 TypeError: 'str' object does not support item assignment。",
    commonMistakeAnalysis: "初學者常將 Python 字串誤認為可變清單（List）。若要修改字串，應使用切片組合新字串，如 `s = 'P' + s[1:]`。"
  },
  {
    id: "q1-2",
    category: "strings",
    topicRef: "#/course/1-2",
    stageId: 1,
    type: "prediction",
    title: "負索引與長度預測",
    difficulty: "入門",
    prompt: "請問以下程式碼的執行輸出為何？",
    code: `msg = "AI時代"
print(len(msg), msg[-1])`,
    options: [
      "4 代",
      "6 代",
      "4 時",
      "8 代"
    ],
    answer: 0,
    explanation: "Python 3 中 len() 計算的是 Unicode 字元個數，「AI時代」由 2 個英文與 2 個中文組成，len 為 4。負向索引 -1 指向最末尾的字元，即「代」。",
    commonMistakeAnalysis: "容易誤將位元組數（如 UTF-8 8 位元組）混淆為字元長度，在 Python 3 中 len('中') 恆為 1。"
  },
  {
    id: "q1-3",
    category: "strings",
    topicRef: "#/course/1-3",
    stageId: 1,
    type: "reading",
    title: "切片語法 [start:stop:step]",
    difficulty: "基礎",
    prompt: "閱讀以下切片程式碼，請問 output 的值為何？",
    code: `alphabet = "ABCDEFGHIJ"
output = alphabet[1:6:2]`,
    options: [
      "\"BDF\"",
      "\"ACE\"",
      "\"BCDEF\"",
      "\"BDFH\""
    ],
    answer: 0,
    explanation: "切片範圍為索引 1 到 5（stop=6 不包含），對應字元為 'B', 'C', 'D', 'E', 'F'。步距 step=2，因此每 2 個取一個，依序取出索引 1('B')、3('D')、5('F')，組合為 'BDF'。",
    commonMistakeAnalysis: "常忘記 stop 邊界是「不包含」（右開區間），或誤算索引 1 對應的字元。"
  },
  {
    id: "q1-4",
    category: "strings",
    topicRef: "#/course/1-3",
    stageId: 1,
    type: "fill",
    title: "字串倒序翻轉填空",
    difficulty: "入門",
    prompt: "若要利用切片將字串 `word` 進行前後反轉倒序，請在切片中填入適當的語法（例如 [::-1] 中的三個字元）：",
    code: `word = "Python"
reversed_word = word[ ___ ]`,
    answer: "::-1",
    explanation: "當省略 start 與 stop 並將 step 設為 -1 時（即 `[::-1]`），Python 會由後往前逐一取出字元，達成字串倒序反轉。",
    commonMistakeAnalysis: "容易漏打冒號寫成 `[-1]`，那樣只會取出最後一個字元；切片必須有兩個冒號表示省略前後邊界。"
  },
  {
    id: "q1-5",
    category: "strings",
    topicRef: "#/course/1-1",
    stageId: 1,
    type: "debugging",
    title: "原生字串除錯",
    difficulty: "基礎",
    prompt: "以下路徑字串因為跳脫字元導致顯示錯誤（\\t 被當成 Tab 縮排，\\n 被當成換行），請選出最佳修正方式：",
    code: `path = "C:\\tools\\new_data\\file.txt"`,
    options: [
      "在引號前加上 r，改為原生字串：r\"C:\\tools\\new_data\\file.txt\"",
      "將引號改為單引號：'C:\\tools\\new_data\\file.txt'",
      "將所有單引號改為三引號：\"\"\"C:\\tools\\new_data\\file.txt\"\"\"",
      "使用 path.replace('\\t', 't')"
    ],
    answer: 0,
    explanation: "在字串前加上字母 `r`（Raw String）會指示 Python 不將反斜線解析為跳脫字元，是處理 Windows 檔案路徑與正規表示式的業界最佳實務。",
    commonMistakeAnalysis: "單引號或三引號依然會解析跳脫字元 \\t 與 \\n，只有加上 `r` 前綴才能徹底停用轉譯。"
  },
  {
    id: "q2-1",
    category: "strings",
    topicRef: "#/course/2-3",
    stageId: 2,
    type: "multiple",
    title: "字串大小寫轉換方法辨析",
    difficulty: "基礎",
    prompt: "關於字串的大小寫轉換方法，哪些敘述是正確的？（請選出所有正確選項）",
    code: `s = "hello WORLD"`,
    options: [
      "s.capitalize() 的結果為 'Hello world'",
      "s.title() 會將每個單字首字母轉大寫，結果為 'Hello World'",
      "s.upper() 會直接原地修改變數 s 的內部值",
      "s.swapcase() 的結果為 'HELLO world'"
    ],
    answer: [0, 1, 3],
    explanation: "選項 A 正確（只有首字大寫，其餘皆轉小寫）；選項 B 正確（每個單字首字母大寫）；選項 D 正確（大小寫互換）；選項 C 錯誤，字串不可變，所有方法皆回傳全新字串，不會修改原字串。",
    commonMistakeAnalysis: "常有學員誤以為呼叫 `s.upper()` 後變數 s 本身就會變成大寫，忽略了字串不可變性與指派的重要性。"
  },
  {
    id: "q2-2",
    category: "strings",
    topicRef: "#/course/2-2",
    stageId: 2,
    type: "prediction",
    title: "strip() 自訂字元行為預測",
    difficulty: "中階",
    prompt: "請問以下程式碼執行的輸出為何？",
    code: `text = "xx..Hello World..yy"
print(text.strip("xy."))`,
    options: [
      "\"Hello World\"",
      "\"..Hello World..\"",
      "\"xx..Hello World\"",
      "拋出 ValueError"
    ],
    answer: 0,
    explanation: "strip(\"xy.\") 傳入的是「待移除字元集」。Python 會從字串左右兩端向內剝除，只要字元是 'x', 'y' 或 '.' 就會持續移除，直到遇到第一個不是該集合的字元 'H' 與 'd' 為止，因此留下 'Hello World'。",
    commonMistakeAnalysis: "誤以為 strip 傳入的是固定連續單詞，其實是將所有字元當作可移除的候選集合。"
  },
  {
    id: "q2-3",
    category: "strings",
    topicRef: "#/course/2-1",
    stageId: 2,
    type: "debugging",
    title: "型態相加錯誤除錯",
    difficulty: "入門",
    prompt: "以下程式碼執行時引發 `TypeError: can only concatenate str (not 'int') to str`，哪一種修改方式最符合 Pythonic 寫法？",
    code: `count = 10
msg = "數量：" + count`,
    options: [
      "改用 f-string：msg = f\"數量：{count}\"",
      "改為 msg = \"數量：\" + [count]",
      "改為 msg = count + \"數量：\"",
      "改為 msg = \"數量：\" * count"
    ],
    answer: 0,
    explanation: "Python 不支援字串與整數直接用 + 相加。使用現代 f-string `f\"數量：{count}\"` 最具備可讀性且效能優異，也可使用 `str(count)` 轉型後相加。",
    commonMistakeAnalysis: "其他程式語言（如 JavaScript 或 Java）支援自動轉型相加，但 Python 是強型態語言，不允許隱式型態強制轉換。"
  },
  {
    id: "q3-1",
    category: "strings",
    topicRef: "#/course/3-1",
    stageId: 3,
    type: "single",
    title: "find() 與 index() 的核心差異",
    difficulty: "中階",
    prompt: "當在字串中搜尋一個「不存在」的子字串時，find() 與 index() 的行為差異是什麼？",
    code: `s = "Python"
# s.find("Java")
# s.index("Java")`,
    options: [
      "find() 回傳 -1，index() 拋出 ValueError 例外",
      "find() 拋出 KeyError，index() 回傳 0",
      "兩者皆回傳 None",
      "find() 拋出 IndexError，index() 回傳 -1"
    ],
    answer: 0,
    explanation: "這是 Python 經典設計：find() 找不到時傳回 -1（安全回傳值）；而 index() 找不到時拋出 ValueError（強制例外處理）。",
    commonMistakeAnalysis: "很多初學者直接使用 index() 卻未包裹 try-except，導致在無預期的使用者輸入下程式崩潰。"
  },
  {
    id: "q3-2",
    category: "strings",
    topicRef: "#/course/3-3",
    stageId: 3,
    type: "prediction",
    title: "partition() 三元組回傳預測",
    difficulty: "中階",
    prompt: "請問以下程式碼輸出的 tuple 內容為何？",
    code: `entry = "user_name=alice"
result = entry.partition("=")`,
    options: [
      "('user_name', '=', 'alice')",
      "['user_name', 'alice']",
      "('user_name', 'alice')",
      "('alice', '=', 'user_name')"
    ],
    answer: 0,
    explanation: "partition(sep) 永遠回傳長度為 3 的 tuple：(分隔符前, 分隔符本身, 分隔符後)。因此結果為 ('user_name', '=', 'alice')。",
    commonMistakeAnalysis: "容易將 partition() 與 split() 混淆。split('=', 1) 回傳的是兩元素的 list `['user_name', 'alice']`，不保留分隔符。"
  },
  {
    id: "q3-3",
    category: "strings",
    topicRef: "#/course/3-2",
    stageId: 3,
    type: "single",
    title: "startswith 多條件檢查",
    difficulty: "中階",
    prompt: "若要同時檢查網址是否以 'http://' 或 'https://' 開頭，正確的傳入型態為何？",
    code: `url = "https://www.python.org"
# 正確寫法：`,
    options: [
      "url.startswith((\"http://\", \"https://\"))  # 元組 Tuple",
      "url.startswith([\"http://\", \"https://\"])  # 清單 List",
      "url.startswith(\"http://\", \"https://\")    # 兩個引數",
      "url.startswith({\"http://\", \"https://\"})  # 集合 Set"
    ],
    answer: 0,
    explanation: "startswith() 與 endswith() 支援多條件檢查，但 Python 嚴格限制多條件必須包裝在元組（Tuple，圓括號）中傳入，傳入 List 會引發 TypeError。",
    commonMistakeAnalysis: "最常見錯誤是隨手使用中括號 List，引發 TypeError: tuple for startswith must only contain str, not list。"
  },
  {
    id: "q3-4",
    category: "strings",
    topicRef: "#/course/3-4",
    stageId: 3,
    type: "coding",
    title: "使用 join 組合字串",
    difficulty: "中階",
    prompt: "請選出能將清單 `tags = ['ai', 'python', 'nlp']` 串接為 `'ai#python#nlp'` 的正確程式碼：",
    code: `tags = ['ai', 'python', 'nlp']`,
    options: [
      "'#'.join(tags)",
      "tags.join('#')",
      "join('#', tags)",
      "'#'.concat(tags)"
    ],
    answer: 0,
    explanation: "Python 的 join 方法是由「分隔符號字串」來呼叫，語法為 `\"分隔符\".join(可迭代對象)`，因此 `'#'.join(tags)` 是唯一正確寫法。",
    commonMistakeAnalysis: "受其他語言影響，初學者常直覺寫成 `tags.join('#')`，但 Python 的 List 並沒有 join 方法。"
  },
  {
    id: "q4-1",
    category: "strings",
    topicRef: "#/course/4-1",
    stageId: 4,
    type: "prediction",
    title: "f-string 格式化數值預測",
    difficulty: "中階",
    prompt: "請問以下程式碼的輸出結果為何？",
    code: `rate = 0.856
code = 7
print(f"{rate:.1%} - {code:0>3}")`,
    options: [
      "85.6% - 007",
      "85.6% - 700",
      "0.9% - 007",
      "86% - 07"
    ],
    answer: 0,
    explanation: "{rate:.1%} 會自動將數值乘以 100 並保留 1 位小數加上百分比符號（85.6%）；{code:0>3} 表示寬度 3，靠右對齊且以 0 填充，輸出 007。",
    commonMistakeAnalysis: "混淆了對齊符號：`>` 是靠右對齊（向右指），`<` 是靠左對齊。"
  },
  {
    id: "q4-2",
    category: "strings",
    topicRef: "#/course/4-3",
    stageId: 4,
    type: "reading",
    title: "splitlines() 相容性解析",
    difficulty: "中階",
    prompt: "以下文字混合了 Linux(\\n) 與 Windows(\\r\\n) 換行，呼叫 splitlines() 後產生的清單長度為何？",
    code: `data = "第一行\\r\\n第二行\\n第三行"
result = data.splitlines()`,
    options: [
      "3",
      "4",
      "2",
      "拋出 ValueError"
    ],
    answer: 0,
    explanation: "splitlines() 具備強大跨平台相容性，能正確識別 \\r\\n、\\n 與 \\r，將此字串分割為恰好 3 行，且自動去除尾端換行字元。",
    commonMistakeAnalysis: "若用手動 `data.split('\\n')`，第一行結尾會殘留 '\\r'，導致後續比對出錯。"
  },
  {
    id: "q4-3",
    category: "strings",
    topicRef: "#/course/4-2",
    stageId: 4,
    type: "debugging",
    title: "字串轉整數異常處理",
    difficulty: "基礎",
    prompt: "以下程式碼執行時會因為輸入帶有小數點而崩潰：`int('19.9') -> ValueError`。請問應如何正確將其轉為整數 19？",
    code: `raw_val = "19.9"
# 錯誤寫法：int(raw_val)`,
    options: [
      "先轉 float 再轉 int：int(float(raw_val))",
      "直接使用 int(raw_val, 10)",
      "使用 raw_val.to_int()",
      "使用 str(int(raw_val))"
    ],
    answer: 0,
    explanation: "int() 函式要求字串必須是純整數格式；若字串帶有小數點，必須先以 float() 解析為浮點數，再傳入 int() 進行無條件捨去取整。",
    commonMistakeAnalysis: "初學者常以為 int('19.9') 會自動四捨五入或截斷，但在 Python 中會直接引發 ValueError。"
  },
  {
    id: "q5-1",
    category: "strings",
    topicRef: "#/course/5-2",
    stageId: 5,
    type: "single",
    title: "字串索引 vs UTF-8 位元組位置",
    difficulty: "進階",
    prompt: "給定繁體中文字串 `s = \"程式\"`，以下哪一項敘述是正確的？",
    code: `s = "程式"`,
    options: [
      "s 的長度 len(s) 為 2，而其 UTF-8 位元組 len(s.encode('utf-8')) 為 6",
      "s[1] 代表第二個 UTF-8 位元組",
      "字串索引 s[0] 只能取出半個中文字",
      "Python 3 字串在記憶體中永遠以 ASCII 編碼儲存"
    ],
    answer: 0,
    explanation: "Python 3 字串是 Unicode 字元序列，len(s) 為 2；在 UTF-8 編碼中常用漢字每個佔 3 位元組，因此 2 個中文字佔 6 位元組。字串索引是基於字元（Unicode Code Point），絕非位元組位置！",
    commonMistakeAnalysis: "不可將字串索引操作與底層二進位位元組切片混為一談，字串索引永遠能取得完整中文字元。"
  },
  {
    id: "q5-2",
    category: "strings",
    topicRef: "#/course/5-3",
    stageId: 5,
    type: "prediction",
    title: "re.sub 正則替換預測",
    difficulty: "進階",
    prompt: "請問以下正規表示式執行後輸出為何？",
    code: `import re
text = "蘋果100元，香蕉50元"
cleaned = re.sub(r"\\d+", "X", text)
print(cleaned)`,
    options: [
      "蘋果X元，香蕉X元",
      "蘋果XXX元，香蕉XX元",
      "蘋果100元，香蕉50元",
      "蘋果X元"
    ],
    answer: 0,
    explanation: "\\d 代表數字，+ 代表一個或多個連續符合。因此 '100' 與 '50' 分別被整塊替換為單一 'X'，輸出「蘋果X元，香蕉X元」。",
    commonMistakeAnalysis: "若 pattern 寫為 `\\d`（沒有加號），則每個數字會被個別換成 X，變成「蘋果XXX元，香蕉XX元」。加號 + 具備貪婪合併連續字元的效果。"
  },
  {
    id: "q5-3",
    category: "strings",
    topicRef: "#/course/5-4",
    stageId: 5,
    type: "single",
    title: "字串串接效能考量",
    difficulty: "進階",
    prompt: "在迴圈中需要將 10 萬個字串片段組合成一個大字串，哪一種做法的時間複雜度最低且效能最佳？",
    code: `# 選項 A: s = ""; for x in items: s += x
# 選項 B: "".join(items)`,
    options: [
      "使用 \"\".join(items)，時間複雜度為 O(N)",
      "使用 += 運算子在迴圈中逐一累加，時間複雜度為 O(1)",
      "使用 s = s.replace('', x)",
      "兩者在 Python 3 中效能完全沒有差異"
    ],
    answer: 0,
    explanation: "因為字串不可變，迴圈中使用 += 會反覆配置新記憶體並複製舊字串，導致 O(N^2) 的可怕代價；而 join() 能預先計算總長度並進行單次記憶體配置，達到線性 O(N) 效能。",
    commonMistakeAnalysis: "少量資料時 += 看不出差異，但在大量日誌處理或爬蟲資料整合時，+= 會造成程式嚴重卡死。"
  },

  // =============================================================
  // 類別二：基礎語法與容器 (basics_containers, CH1~CH3) — 6 題
  // =============================================================
  {
    id: "qb-1",
    category: "basics_containers",
    topicRef: "#/toc/2-3",
    chapterLabel: "CH2",
    type: "prediction",
    title: "除法 /、整數商 // 與餘數 % 預測",
    difficulty: "入門",
    prompt: "請問以下 Python 算術運算的輸出結果為何？",
    code: `print(17 // 5, 17 % 5, 10 / 2)`,
    options: [
      "3 2 5.0",
      "3 2 5",
      "3.4 2 5.0",
      "2 3 5.0"
    ],
    answer: 0,
    explanation: "17 // 5 取整數商得 3；17 % 5 取餘數得 2；在 Python 3 中單斜線 `/` 永遠執行浮點數除法，因此 `10 / 2` 的結果是 `5.0`（float）而非 `5`。",
    commonMistakeAnalysis: "初學者常誤以為整除時 `10 / 2` 會回傳整數 `5`，其實 Python 3 的 `/` 一定回傳 float。"
  },
  {
    id: "qb-2",
    category: "basics_containers",
    topicRef: "#/toc/3-1",
    chapterLabel: "CH3",
    type: "debugging",
    title: "建立單一元素 tuple 的陷阱",
    difficulty: "基礎",
    prompt: "以下程式想建立只含一個元素 `42` 的 tuple，但 `type(t)` 卻顯示 `int`，該如何修正？",
    code: `t = (42)
print(type(t))  # <class 'int'>`,
    options: [
      "加上尾隨逗號：t = (42,)",
      "改用雙層括號：t = ((42))",
      "改用中括號：t = [42]",
      "改用大括號：t = {42}"
    ],
    answer: 0,
    explanation: "在 Python 中 `(42)` 的圓括號只會被視為數學運算優先級括號；必須加上逗號 `(42,)` 才會建立單一元素的 tuple。",
    commonMistakeAnalysis: "中括號 `[42]` 是 list、大括號 `{42}` 是 set；tuple 的關鍵識別語法其實是「逗號」。"
  },
  {
    id: "qb-3",
    category: "basics_containers",
    topicRef: "#/toc/3-2",
    chapterLabel: "CH3",
    type: "reading",
    title: "list.sort() 與 sorted() 差異閱讀",
    difficulty: "基礎",
    prompt: "閱讀以下程式碼，請問執行後的輸出結果為何？",
    code: `nums = [3, 1, 2]
res = nums.sort()
print(res, nums)`,
    options: [
      "None [1, 2, 3]",
      "[1, 2, 3] [1, 2, 3]",
      "[1, 2, 3] [3, 1, 2]",
      "拋出 TypeError"
    ],
    answer: 0,
    explanation: "list.sort() 會「原地修改」串列內容並回傳 None；若希望保留原串列並取得排好序的新串列，應使用內建函式 `sorted(nums)`。",
    commonMistakeAnalysis: "非常常見的踩坑點：寫成 `nums = nums.sort()` 會讓 `nums` 變成 `None`！"
  },
  {
    id: "qb-4",
    category: "basics_containers",
    topicRef: "#/toc/3-3",
    chapterLabel: "CH3",
    type: "coding",
    title: "安全讀取字典鍵值避免 KeyError",
    difficulty: "基礎",
    prompt: "已知字典 `user = {'name': 'Alice'}`，欲讀取鍵 `'role'` 且在不存在時回傳預設值 `'guest'`，應使用哪行程式碼？",
    code: `user = {'name': 'Alice'}`,
    options: [
      "user.get('role', 'guest')",
      "user['role', 'guest']",
      "user.find('role', 'guest')",
      "user.fetch('role', default='guest')"
    ],
    answer: 0,
    explanation: "`dict.get(key, default)` 在鍵存在時回傳對應值，不存在時安全回傳 `default`（省略則回傳 None），不會引發 KeyError。",
    commonMistakeAnalysis: "直接使用 `user['role']` 存取不存在的鍵會立刻拋出 `KeyError` 導致程式中斷。"
  },
  {
    id: "qb-5",
    category: "basics_containers",
    topicRef: "#/toc/3-4",
    chapterLabel: "CH3",
    type: "fill",
    title: "建立空集合的正確語法",
    difficulty: "入門",
    prompt: "因為 `{}` 代表空字典（dict），若要在 Python 中建立一個「空集合（set）」，請填入正確的內建函式呼叫（含括號）：",
    code: `empty_set = ____`,
    answer: "set()",
    explanation: "在 Python 語法中 `{}` 已被保留給空字典 dict，因此建立空集合必須明確呼叫 `set()`。",
    commonMistakeAnalysis: "許多初學者寫成 `s = {}` 後再呼叫 `s.add(1)`，會引發 `AttributeError: 'dict' object has no attribute 'add'`。"
  },
  {
    id: "qb-6",
    category: "basics_containers",
    topicRef: "#/toc/3-4",
    chapterLabel: "CH3",
    type: "multiple",
    title: "四大資料容器特性比較",
    difficulty: "中階",
    prompt: "關於 tuple、list、dict、set 四大內建容器的特性，下列哪些敘述正確？（多選）",
    code: `# 比較 tuple / list / dict / set`,
    options: [
      "tuple 為不可變序列，可作為 dict 的鍵（當內部元素皆不可變時）",
      "set 內的元素不會重複，且支援交集 (&) 與聯集 (|) 運算",
      "list 可以作為 dict 的鍵（Key）",
      "dict.items() 可同時走訪每個鍵與對應的值"
    ],
    answer: [0, 1, 3],
    explanation: "選項 0、1、3 皆正確。list 是可變物件（unhashable），因此無法作為 dict 的鍵或 set 的元素，會拋出 `TypeError: unhashable type: 'list'`。",
    commonMistakeAnalysis: "字典的鍵必須是可雜湊（hashable）的不可變物件，如 str、int、tuple。"
  },

  // =============================================================
  // 類別三：選擇與迴圈生成式 (flow_loops, CH4~CH5) — 6 題
  // =============================================================
  {
    id: "qf-1",
    category: "flow_loops",
    topicRef: "#/toc/4-3",
    chapterLabel: "CH4",
    type: "reading",
    title: "if / elif 條件順序判斷",
    difficulty: "入門",
    prompt: "閱讀以下多向選擇結構，當 `score = 92` 時，最終會印出什麼？",
    code: `score = 92
if score >= 60:
    print("及格")
elif score >= 90:
    print("優秀")
else:
    print("不及格")`,
    options: [
      "及格",
      "優秀",
      "同時印出「及格」與「優秀」",
      "不及格"
    ],
    answer: 0,
    explanation: "if / elif 由上往下依序判斷，命中第一個成立的條件（`92 >= 60`）後即執行該區塊並跳離整個選擇結構，不會再檢查後面的 `elif score >= 90`。",
    commonMistakeAnalysis: "撰寫區間級距判斷時，應將較嚴格的條件（如 `score >= 90`）放在最上方。"
  },
  {
    id: "qf-2",
    category: "flow_loops",
    topicRef: "#/toc/4-5",
    chapterLabel: "CH4",
    type: "prediction",
    title: "運算子 in 搭配字典的行為",
    difficulty: "基礎",
    prompt: "請問以下程式碼的輸出結果為何？",
    code: `data = {"name": "Python", "level": 3}
print("Python" in data, "name" in data)`,
    options: [
      "False True",
      "True True",
      "True False",
      "False False"
    ],
    answer: 0,
    explanation: "對字典使用 `in` 運算子時，Python 預設檢查的是「鍵（Key）」而非「值（Value）」。`'name'` 是鍵故為 True，`'Python'` 是值故為 False（若要檢查值需寫 `'Python' in data.values()`）。",
    commonMistakeAnalysis: "初學者常誤以為 `in` 會同時搜尋字典的鍵與值，其實只查鍵（時間複雜度 O(1)）。"
  },
  {
    id: "qf-3",
    category: "flow_loops",
    topicRef: "#/toc/5-4",
    chapterLabel: "CH5",
    type: "prediction",
    title: "for ... else 與 break 的連動機制",
    difficulty: "中階",
    prompt: "請問以下兩段迴圈分別會印出什麼？",
    code: `for x in [1, 2, 3]:
    if x == 2:
        break
else:
    print("A")

for y in [1, 2, 3]:
    if y == 9:
        break
else:
    print("B")`,
    options: [
      "只印出 B",
      "只印出 A",
      "同時印出 A 與 B",
      "什麼都不印"
    ],
    answer: 0,
    explanation: "迴圈搭配的 `else` 只有在迴圈「正常跑完、沒有被 break 中斷」時才會執行。第一段在 x==2 時觸發 break，故不印 A；第二段完整跑完未觸發 break，故印出 B。",
    commonMistakeAnalysis: "容易把迴圈的 `else` 誤解為「迴圈沒執行才進 else」，其實它代表「沒有中途 break（no-break）」。"
  },
  {
    id: "qf-4",
    category: "flow_loops",
    topicRef: "#/toc/5-5",
    chapterLabel: "CH5",
    type: "coding",
    title: "使用 enumerate 同時取得編號與元素",
    difficulty: "基礎",
    prompt: "欲從編號 1 開始逐行印出清單 `items = ['A', 'B']` 為 `1: A`、`2: B`，下列哪種寫法最符合 Pythonic 風格？",
    code: `items = ['A', 'B']`,
    options: [
      "for i, val in enumerate(items, start=1): print(f'{i}: {val}')",
      "for i, val in items.enumerate(1): print(f'{i}: {val}')",
      "for val, i in range(items): print(f'{i}: {val}')",
      "for i in zip(items): print(f'{i}: {items[i]}')"
    ],
    answer: 0,
    explanation: "`enumerate(iterable, start=1)` 是內建函式，會依序產出 `(索引, 元素)` 元組，無須手動維護 `i += 1`。",
    commonMistakeAnalysis: "注意 `enumerate()` 回傳順序永遠是 `(index, value)`，且是獨立內建函式而非 list 的方法。"
  },
  {
    id: "qf-5",
    category: "flow_loops",
    topicRef: "#/toc/5-6",
    chapterLabel: "CH5",
    type: "prediction",
    title: "串列生成式（List Comprehension）結果預測",
    difficulty: "基礎",
    prompt: "請問以下串列生成式產生的結果為何？",
    code: `nums = [x * 2 for x in range(1, 6) if x % 2 == 1]
print(nums)`,
    options: [
      "[2, 6, 10]",
      "[2, 4, 6, 8, 10]",
      "[1, 3, 5]",
      "[4, 8]"
    ],
    answer: 0,
    explanation: "`range(1, 6)` 為 1, 2, 3, 4, 5；經 `if x % 2 == 1` 過濾留下奇數 1, 3, 5；再乘以 2 得到 `[2, 6, 10]`。",
    commonMistakeAnalysis: "記得 `range(1, 6)` 不包含結尾的 6，且先過濾 `if` 再套用前方的 `x * 2`。"
  },
  {
    id: "qf-6",
    category: "flow_loops",
    topicRef: "#/toc/5-6",
    chapterLabel: "CH5",
    type: "single",
    title: "串列生成式 vs 產生器運算式記憶體差異",
    difficulty: "進階",
    prompt: "要加總 1 到 1,000 萬的平方數，寫成 `sum(x*x for x in range(10_000_000))` 相比 `sum([x*x for x in range(10_000_000)])` 的主要優勢是什麼？",
    code: `total = sum(x * x for x in range(10_000_000))`,
    options: [
      "產生器運算式逐一產出數值，不需一次在記憶體建立 1,000 萬個元素的串列",
      "產生器運算式可以直接用索引 total[0] 隨機存取每個平方值",
      "串列生成式無法傳入 sum() 函式",
      "產生器運算式會自動啟用多核心 GPU 加速"
    ],
    answer: 0,
    explanation: "產生器運算式（Generator Expression）採惰性求值（Lazy Evaluation），每次只計算並交出下一個值，空間複雜度為 O(1)，大幅節省記憶體。",
    commonMistakeAnalysis: "產生器只能單向迭代一次且不支援索引切片；若只需一次掃描加總，產生器是最佳選擇。"
  },

  // =============================================================
  // 類別四：函式、類別與例外 (functions_oop, CH6~CH8) — 7 題
  // =============================================================
  {
    id: "qo-1",
    category: "functions_oop",
    topicRef: "#/toc/6-3",
    chapterLabel: "CH6",
    type: "debugging",
    title: "可變預設參數的經典陷阱",
    difficulty: "進階",
    prompt: "以下函式每次不傳參數呼叫 `add_item()` 時，竟然會不斷累積前一次的項目！請問原因與正確改法為何？",
    code: `def add_item(item, box=[]):
    box.append(item)
    return box

print(add_item("A"))  # ['A']
print(add_item("B"))  # ['A', 'B'] !?`,
    options: [
      "預設參數在函式定義時只建立一次；應改為 box=None，在函式內再設 box = []",
      "append() 會自動把所有變數變成全域變數",
      "必須在函式開頭加上 global box",
      "改用 box=() 即可直接呼叫 box.append(item)"
    ],
    answer: 0,
    explanation: "Python 的預設參數值在 `def` 執行當下即評估並綁定於函式物件，若使用可變物件（如 `[]` 或 `{}`）會導致多次呼叫共用同一個物件。標準解法為 `def add_item(item, box=None): if box is None: box = []`。",
    commonMistakeAnalysis: "這是 Python 面試與實務中最著名的陷阱之一：永遠不要用可變容器作為函式預設參數。"
  },
  {
    id: "qo-2",
    category: "functions_oop",
    topicRef: "#/toc/6-6",
    chapterLabel: "CH6",
    type: "coding",
    title: "lambda 搭配 sorted 依指定欄位排序",
    difficulty: "中階",
    prompt: "欲將 `items = [('甲', 30), ('乙', 10), ('丙', 20)]` 依第二個數字欄位由小到大排序，正確的寫法為何？",
    code: `items = [('甲', 30), ('乙', 10), ('丙', 20)]`,
    options: [
      "sorted(items, key=lambda x: x[1])",
      "sorted(items, sort_by=lambda x: x[1])",
      "sorted(items, key=x[1])",
      "items.sorted(lambda x: x[1])"
    ],
    answer: 0,
    explanation: "`sorted()` 透過 `key` 參數接收一個單參數函式，用來從每個元素抽出排序依據；`lambda x: x[1]` 代表以每個元組索引 1 的數值進行排序。",
    commonMistakeAnalysis: "參數名稱是 `key`（不是 `sort_by`），且 `key` 必須是一個可呼叫的函式物件。"
  },
  {
    id: "qo-3",
    category: "functions_oop",
    topicRef: "#/toc/6-7",
    chapterLabel: "CH6",
    type: "fill",
    title: "產生器函式關鍵字填空",
    difficulty: "基礎",
    prompt: "在函式內部使用哪一個關鍵字，可將該函式變成產生器函式（Generator Function），每次暫停並回傳一個值？",
    code: `def count_up(n):
    for i in range(1, n + 1):
        ____ i`,
    answer: "yield",
    explanation: "只要函式主體包含 `yield` 關鍵字，呼叫它時就會回傳 generator 物件，每次呼叫 `next()` 或透過 `for` 迴圈取用時執行至下一個 `yield` 暫停。",
    commonMistakeAnalysis: "`return` 會直接終止整個函式；`yield` 則是暫停函式並保留區域變數狀態。"
  },
  {
    id: "qo-4",
    category: "functions_oop",
    topicRef: "#/toc/6-10",
    chapterLabel: "CH6",
    type: "single",
    title: "裝飾器與 @functools.wraps 的用途",
    difficulty: "進階",
    prompt: "撰寫自訂裝飾器（Decorator）時，為什麼推薦在內部 `wrapper` 函式上方加上 `@functools.wraps(func)`？",
    code: `from functools import wraps

def my_decorator(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper`,
    options: [
      "保留原函式的 __name__、__doc__ 等中繼資料，避免全被覆蓋成 'wrapper'",
      "沒有加上 @wraps 的裝飾器會直接引發 SyntaxError",
      "自動將函式結果快取在記憶體中",
      "讓裝飾器支援多執行緒同步鎖定"
    ],
    answer: 0,
    explanation: "若不使用 `@wraps(func)`，被裝飾後的函式名稱 `f.__name__` 會變成 `'wrapper'`，且原有的說明文件 `__doc__` 也會遺失，影響除錯與文件產生。",
    commonMistakeAnalysis: "初學者常忽略 `@wraps`，導致寫日誌或查看 `help()` 時看到的全是 `wrapper`。"
  },
  {
    id: "qo-5",
    category: "functions_oop",
    topicRef: "#/toc/7-3",
    chapterLabel: "CH7",
    type: "single",
    title: "if __name__ == '__main__': 的作用",
    difficulty: "基礎",
    prompt: "在模組檔案 `utils.py` 中加上 `if __name__ == '__main__':` 區塊的目的是什麼？",
    code: `def helper():
    return "OK"

if __name__ == "__main__":
    print("直接執行測試:", helper())`,
    options: [
      "只有在直接執行 utils.py 時才執行該區塊；被其他程式 import 時不會執行",
      "讓其他程式無法 import utils.py 中的函式",
      "Python 強制每個 .py 檔都必須包含此語句才能執行",
      "加速模組載入速度 10 倍"
    ],
    answer: 0,
    explanation: "直接執行腳本時 `__name__` 為 `'__main__'`；被別的模組 `import utils` 時 `__name__` 為 `'utils'`，因此該條件可安全隔離測試或主程式入口。",
    commonMistakeAnalysis: "忘記加上入口保護會導致別人 `import` 你的工具模組時，意外跑出一堆測試印出或副作用。"
  },
  {
    id: "qo-6",
    category: "functions_oop",
    topicRef: "#/toc/8-1",
    chapterLabel: "CH8",
    type: "debugging",
    title: "類別方法遺漏 self 參數除錯",
    difficulty: "基礎",
    prompt: "執行以下程式時拋出 `TypeError: Dog.bark() takes 0 positional arguments but 1 was given`，原因為何？",
    code: `class Dog:
    def bark():
        print("汪汪！")

d = Dog()
d.bark()`,
    options: [
      "實體方法定義時缺少第一個參數 self，應改為 def bark(self):",
      "呼叫時應該寫成 d.bark(d)",
      "類別名稱 Dog 必須改成小寫 dog",
      "必須在 class Dog 後加上括號 class Dog():"
    ],
    answer: 0,
    explanation: "透過實體呼叫方法 `d.bark()` 時，Python 會自動將實體 `d` 作為第一個引數傳入，因此實體方法定義的第一個參數必須接收該實體（慣例命名為 `self`）。",
    commonMistakeAnalysis: "看到「takes 0 positional arguments but 1 was given」卻明明沒傳參數時，八成就是忘記寫 `self`！"
  },
  {
    id: "qo-7",
    category: "functions_oop",
    topicRef: "#/toc/8-2",
    chapterLabel: "CH8",
    type: "prediction",
    title: "try / except / else / finally 執行順序",
    difficulty: "中階",
    prompt: "請問以下例外處理程式碼的輸出順序為何？",
    code: `try:
    x = int("123")
except ValueError:
    print("E")
else:
    print("S")
finally:
    print("F")`,
    options: [
      "依序印出 S 與 F",
      "依序印出 E 與 F",
      "只印出 S",
      "依序印出 S、E、F"
    ],
    answer: 0,
    explanation: "`int('123')` 成功沒有引發例外，因此跳過 `except`，執行 `else` 印出 `S`；而 `finally` 無論成功或發生例外都必定執行，最後印出 `F`。",
    commonMistakeAnalysis: "記住 `else` 是「try 沒出錯時執行」，`finally` 是「不管有沒有錯都一定執行」。"
  },

  // =============================================================
  // 類別五：檔案與標準函式庫 (files_stdlib, CH10~CH11) — 5 題
  // =============================================================
  {
    id: "qs-1",
    category: "files_stdlib",
    topicRef: "#/toc/10-2",
    chapterLabel: "CH10",
    type: "multiple",
    title: "存取繁體中文文字檔的最佳實務",
    difficulty: "基礎",
    prompt: "在 Windows 與跨平台環境中讀寫含繁體中文的文字檔，下列哪些做法正確？（多選）",
    code: `with open("notes.txt", "r", encoding="utf-8") as f:
    content = f.read()`,
    options: [
      "使用 with 敘述可在離開區塊時自動關閉檔案，即使途中發生例外也安全",
      "明確指定 encoding='utf-8' 可避免 Windows 預設 cp950 造成的 UnicodeDecodeError",
      "使用二進位模式 'rb' 時必須同時指定 encoding='utf-8'",
      "模式 'w' 開啟已存在的檔案時會清空原有內容重新寫入"
    ],
    answer: [0, 1, 3],
    explanation: "選項 0、1、3 皆正確。二進位模式（`'rb'`/`'wb'`）直接處理原始位元組，不可傳入 `encoding` 參數，否則會拋出 `ValueError: binary mode doesn't take an encoding argument`。",
    commonMistakeAnalysis: "若想在原檔尾端追加而不覆蓋舊資料，應使用 `'a'`（append）模式而非 `'w'`。"
  },
  {
    id: "qs-2",
    category: "files_stdlib",
    topicRef: "#/toc/10-1",
    chapterLabel: "CH10",
    type: "prediction",
    title: "pathlib.Path 路徑屬性解析",
    difficulty: "基礎",
    prompt: "閱讀以下 `pathlib` 程式碼，請問輸出結果為何？",
    code: `from pathlib import Path
p = Path("data") / "report_2026.csv"
print(p.stem, p.suffix)`,
    options: [
      "report_2026 .csv",
      "report_2026.csv csv",
      "data .csv",
      "report_2026 csv"
    ],
    answer: 0,
    explanation: "`p.stem` 取得不含副檔名的主檔名（`report_2026`）；`p.suffix` 取得包含點號的副檔名（`.csv`）；完整檔名則是 `p.name`。",
    commonMistakeAnalysis: "常忘記 `p.suffix` 開頭包含 `.`（例如 `.csv` 而非 `csv`）。"
  },
  {
    id: "qs-3",
    category: "files_stdlib",
    topicRef: "#/toc/10-3",
    chapterLabel: "CH10",
    type: "single",
    title: "csv.reader 與 csv.DictReader 差異",
    difficulty: "基礎",
    prompt: "使用標準庫 `csv.DictReader` 讀取有標題列的 CSV 檔案時，迴圈中每一列 `row` 的資料型態為何？",
    code: `import csv
# 標題列：姓名,城市,分數
# 資料列：小明,台北,90`,
    options: [
      "字典（dict），可用 row['姓名'] 直接依欄位名稱取值",
      "串列（list），只能用索引 row[0] 取值",
      "字串（str），需自行呼叫 split(',')",
      "集合（set），欄位順序隨機"
    ],
    answer: 0,
    explanation: "`csv.DictReader` 會自動將第一列當成鍵名，讓後續每列成為對應的 dict（如 `{'姓名': '小明', '城市': '台北', '分數': '90'}`），程式可讀性遠高於索引取值。",
    commonMistakeAnalysis: "注意從 CSV 讀出的數值欄位預設仍是字串（`'90'`），需要運算時記得用 `int()` 或 `float()` 轉型。"
  },
  {
    id: "qs-4",
    category: "files_stdlib",
    topicRef: "#/toc/11-3",
    chapterLabel: "CH11",
    type: "single",
    title: "datetime 的 strftime 與 strptime 辨析",
    difficulty: "中階",
    prompt: "若想把日期字串 `'2026-12-26'` 解析成 Python `datetime` 物件，應該使用哪一個方法？",
    code: `from datetime import datetime
date_str = "2026-12-26"`,
    options: [
      "datetime.strptime(date_str, '%Y-%m-%d')",
      "datetime.strftime(date_str, '%Y-%m-%d')",
      "datetime.parse(date_str)",
      "datetime.format(date_str, '%Y-%m-%d')"
    ],
    answer: 0,
    explanation: "記憶口訣：`strptime` 的 `p` 代表 **parse**（字串解析成日期物件）；`strftime` 的 `f` 代表 **format**（日期物件格式化成字串）。",
    commonMistakeAnalysis: "兩個方法名稱僅差一個字母（p vs f），用 p=parse、f=format 就能永不搞混。"
  },
  {
    id: "qs-5",
    category: "files_stdlib",
    topicRef: "#/toc/11-4",
    chapterLabel: "CH11",
    type: "prediction",
    title: "collections.Counter 頻率統計預測",
    difficulty: "中階",
    prompt: "請問以下程式碼的輸出結果為何？",
    code: `from collections import Counter
c = Counter("banana")
print(c.most_common(2))`,
    options: [
      "[('a', 3), ('n', 2)]",
      "{'a': 3, 'n': 2}",
      "['a', 'n']",
      "[('b', 1), ('a', 3)]"
    ],
    answer: 0,
    explanation: "`Counter` 自動統計各元素出現次數（a:3, n:2, b:1），呼叫 `most_common(2)` 會依次數由高到低回傳前兩名的 `(元素, 次數)` 元組串列。",
    commonMistakeAnalysis: "容易誤以為 `most_common(2)` 回傳字典，其實它回傳有序的 list of tuples。"
  },

  // =============================================================
  // 類別六：網頁資料與資料庫 (web_db, CH12~CH13) — 6 題
  // =============================================================
  {
    id: "qw-1",
    category: "web_db",
    topicRef: "#/toc/12-1",
    chapterLabel: "CH12",
    type: "single",
    title: "requests 發送網路請求的好習慣",
    difficulty: "基礎",
    prompt: "使用第三方套件 `requests.get(url)` 擷取網頁資料時，為什麼實務上強烈建議加上 `timeout` 參數？",
    code: `import requests
resp = requests.get("https://example.com", timeout=10)`,
    options: [
      "避免遠端伺服器無回應時程式無限期卡住等待",
      "沒有 timeout 參數時 requests 會拒絕發送連線",
      "可以讓網路下載速度變快兩倍",
      "用來自動重試 10 次連線"
    ],
    answer: 0,
    explanation: "`requests` 預設沒有逾時上限（timeout=None），一旦目標主機沒有回應，程式可能永遠掛死。設定 `timeout=10` 可確保超過 10 秒即拋出 `requests.Timeout` 例外以便處理。",
    commonMistakeAnalysis: "搭配 `resp.raise_for_status()` 也能在收到 404/500 等失敗 HTTP 狀態碼時立即察覺錯誤。"
  },
  {
    id: "qw-2",
    category: "web_db",
    topicRef: "#/toc/12-2",
    chapterLabel: "CH12",
    type: "coding",
    title: "輸出保留繁體中文的 JSON 字串",
    difficulty: "基礎",
    prompt: "呼叫 `json.dumps({'city': '台北'})` 預設會將中文轉為 `\\u53f0\\u5317`。要讓輸出保留可讀的繁體中文，應加上哪個參數？",
    code: `import json
data = {"city": "台北"}`,
    options: [
      "json.dumps(data, ensure_ascii=False)",
      "json.dumps(data, unicode=True)",
      "json.dumps(data, encoding='big5')",
      "json.dumps(data, raw_chinese=True)"
    ],
    answer: 0,
    explanation: "`json.dumps()` 的 `ensure_ascii` 預設為 `True`，會把所有非 ASCII 字元轉成 `\\uXXXX`。設為 `ensure_ascii=False` 即可直接輸出原本的繁體中文字元。",
    commonMistakeAnalysis: "記得 `json.loads()` 是字串轉 Python 物件（s 代表 string），`json.load()` 才是讀取檔案物件。"
  },
  {
    id: "qw-3",
    category: "web_db",
    topicRef: "#/toc/12-4",
    chapterLabel: "CH12",
    type: "reading",
    title: "BeautifulSoup CSS 選擇器解析",
    difficulty: "中階",
    prompt: "在以下 HTML 中，若使用 `soup.select('ul.menu li')`，會回傳什麼結果？",
    code: `html = '<ul class="menu"><li>首頁</li><li>課程</li></ul>'
soup = BeautifulSoup(html, 'html.parser')
res = soup.select('ul.menu li')`,
    options: [
      "包含兩個 <li> Tag 物件的串列（list）",
      "只回傳第一個 <li> 的純文字 '首頁'",
      "回傳整個 <ul> 的 HTML 字串",
      "拋出 AttributeError"
    ],
    answer: 0,
    explanation: "`soup.select()` 永遠回傳符合 CSS 選擇器的所有 Tag 物件串列（list）；若只需第一個符合項目則改用 `soup.select_one()`，並以 `.get_text(strip=True)` 取出純文字。",
    commonMistakeAnalysis: "切勿對 `soup.select()` 回傳的 list 直接呼叫 `.text`，需先取元素或以迴圈逐一取得。"
  },
  {
    id: "qw-4",
    category: "web_db",
    topicRef: "#/toc/13-3",
    chapterLabel: "CH13",
    type: "debugging",
    title: "SQLite 防範 SQL Injection 安全查詢",
    difficulty: "進階",
    prompt: "以下直接以 f-string 拼接 SQL 的寫法存在嚴重的 SQL Injection 資安漏洞，正確的安全寫法為何？",
    code: `# 危險寫法（切勿使用）：
# cur.execute(f"SELECT * FROM users WHERE name = '{user_input}'")`,
    options: [
      "使用參數化佔位符：cur.execute('SELECT * FROM users WHERE name = ?', (user_input,))",
      "改用雙引號拼接：cur.execute(f'SELECT * FROM users WHERE name = \"{user_input}\"')",
      "先呼叫 user_input.lower() 即可完全防範",
      "把 SELECT 改成小寫 select 即可"
    ],
    answer: 0,
    explanation: "使用參數化查詢（sqlite3 使用 `?` 佔位符並將參數包成 tuple 傳入），資料庫驅動會自動把輸入視為純資料值而非 SQL 指令，從根本阻絕 SQL Injection 攻擊。",
    commonMistakeAnalysis: "單一參數傳入 tuple 時別忘記加逗號 `(user_input,)`！"
  },
  {
    id: "qw-5",
    category: "web_db",
    topicRef: "#/toc/13-2",
    chapterLabel: "CH13",
    type: "fill",
    title: "SQL 條件篩選關鍵字填空",
    difficulty: "入門",
    prompt: "在標準 SQL 查詢語句中，用來指定篩選條件（例如分數大於等於 80）的關鍵字為何？（請輸入大寫英文）",
    code: `SELECT name, score FROM students ____ score >= 80 ORDER BY score DESC;`,
    answer: "WHERE",
    explanation: "`WHERE` 子句用於在查詢、更新或刪除時過濾符合條件的資料列；`ORDER BY ... DESC` 則將結果由大到小排序。",
    commonMistakeAnalysis: "執行 `UPDATE` 或 `DELETE` 時若遺漏 `WHERE`，將會影響整張資料表的所有資料！"
  },
  {
    id: "qw-6",
    category: "web_db",
    topicRef: "#/toc/13-5",
    chapterLabel: "CH13",
    type: "single",
    title: "SQLAlchemy + PyMySQL 連線字串格式",
    difficulty: "中階",
    prompt: "使用 SQLAlchemy 透過 PyMySQL 驅動程式連接 MySQL 資料庫，並確保完整支援繁體中文與 Emoji，下列哪個連線設定最正確？",
    code: `from sqlalchemy import create_engine`,
    options: [
      "mysql+pymysql://user:pass@127.0.0.1:3306/db_name?charset=utf8mb4",
      "sqlite+pymysql://127.0.0.1/db_name",
      "http://user:pass@127.0.0.1:3306/db_name",
      "mysql://user:pass@127.0.0.1:80/db_name?charset=ascii"
    ],
    answer: 0,
    explanation: "SQLAlchemy 語法為 `方言+驅動://帳號:密碼@主機:埠號/資料庫?charset=utf8mb4`。MySQL 預設埠號為 3306，且應使用 `utf8mb4` 以完整支援 4 位元組 Unicode（繁體罕用字與 Emoji）。",
    commonMistakeAnalysis: "正式專案中切勿將真實資料庫密碼寫死在程式碼並上傳 GitHub，務必改用環境變數讀取。"
  },

  // =============================================================
  // 類別七：第三方模組與分析 (data_analysis, CH14~CH15) — 5 題
  // =============================================================
  {
    id: "qd-1",
    category: "data_analysis",
    topicRef: "#/toc/14-1",
    chapterLabel: "CH14",
    type: "single",
    title: "虛擬環境 venv 與套件管理觀念",
    difficulty: "基礎",
    prompt: "在開發不同 Python 專案時，為什麼建議為每個專案建立獨立的虛擬環境（`python -m venv .venv`）？",
    code: `python -m venv .venv
# 啟動後再 pip install 專案所需套件`,
    options: [
      "隔離各專案的第三方套件版本，避免不同專案因相依版本衝突而互相破壞",
      "虛擬環境可以讓 Python 程式碼變成 C++ 執行檔",
      "沒有虛擬環境就無法使用 Python 標準函式庫",
      "虛擬環境會自動把程式碼備份到 GitHub"
    ],
    answer: 0,
    explanation: "例如專案 A 需要套件 1.x，專案 B 需要套件 2.x，使用獨立的 `venv` 加上 `requirements.txt` 可以確保各專案環境乾淨且可重現。",
    commonMistakeAnalysis: "記得將 `.venv/` 加入 `.gitignore`，不要把龐大的虛擬環境資料夾提交進 Git 倉庫。"
  },
  {
    id: "qd-2",
    category: "data_analysis",
    topicRef: "#/toc/14-3",
    chapterLabel: "CH14",
    type: "prediction",
    title: "NumPy 陣列向量化運算 vs Python 串列",
    difficulty: "中階",
    prompt: "比較 Python 原生 list 與 NumPy array 乘以 2 的行為差異，下列輸出何者正確？",
    code: `import numpy as np
py_list = [1, 2, 3]
np_arr = np.array([1, 2, 3])
print(py_list * 2)
print(np_arr * 2)`,
    options: [
      "[1, 2, 3, 1, 2, 3] 與 [2 4 6]",
      "[2, 4, 6] 與 [2 4 6]",
      "[1, 2, 3, 1, 2, 3] 與 [1 2 3 1 2 3]",
      "兩者都會拋出 TypeError"
    ],
    answer: 0,
    explanation: "Python 原生串列 `* 2` 代表「重複串列兩次」得 `[1, 2, 3, 1, 2, 3]`；而 NumPy ndarray 支援元素級向量化運算，`* 2` 會將每個元素乘以 2 得 `[2 4 6]`。",
    commonMistakeAnalysis: "剛接觸資料科學時最常混淆 list 與 ndarray 的 `+`、`*` 行為。"
  },
  {
    id: "qd-3",
    category: "data_analysis",
    topicRef: "#/toc/14-4",
    chapterLabel: "CH14",
    type: "single",
    title: "中文斷詞套件 jieba 的必要性",
    difficulty: "基礎",
    prompt: "處理繁體中文文章詞頻分析時，為何不能只靠 `text.split()`，而常需使用 `jieba` 等斷詞套件？",
    code: `import jieba
words = list(jieba.cut("台北YouBike微笑單車很方便"))`,
    options: [
      "中文句子詞彙之間沒有空白分隔，split() 無法切出有意義的詞語",
      "Python 的 split() 不支援 UTF-8 中文字串",
      "jieba 會自動把中文翻譯成英文",
      "split() 只能處理長度小於 100 的字串"
    ],
    answer: 0,
    explanation: "英文單字以空格分隔，但中文詞彙連續排列；`jieba` 透過詞典與統計模型將句子切分為「台北」、「YouBike」、「微笑單車」等有意義詞彙。",
    commonMistakeAnalysis: "分析特定領域專有名詞時，可用 `jieba.add_word('自訂詞')` 避免專有名詞被錯誤拆開。"
  },
  {
    id: "qd-4",
    category: "data_analysis",
    topicRef: "#/toc/15-1",
    chapterLabel: "CH15",
    type: "reading",
    title: "YouBike 資料篩選與排序分析",
    difficulty: "中階",
    prompt: "閱讀以下 YouBike 站點分析程式，請問會印出哪一個站名？",
    code: `stations = [
    {"sna": "YouBike2.0_市府站", "sarea": "信義區", "bikes": 18},
    {"sna": "YouBike2.0_臺大站", "sarea": "大安區", "bikes": 30},
    {"sna": "YouBike2.0_台北101", "sarea": "信義區", "bikes": 22}
]
xinyi = [s for s in stations if s["sarea"] == "信義區"]
best = max(xinyi, key=lambda s: s["bikes"])
print(best["sna"].replace("YouBike2.0_", ""))`,
    options: [
      "台北101",
      "臺大站",
      "市府站",
      "YouBike2.0_台北101"
    ],
    answer: 0,
    explanation: "先篩選出信義區兩站（市府站 18 輛、台北101 22 輛），再以 `max(..., key=...)` 找出可用車輛最多者為台北101，最後用 `replace()` 移除前綴 `YouBike2.0_`。",
    commonMistakeAnalysis: "臺大站雖有 30 輛但位於大安區，在第一步條件篩選已被排除。"
  },
  {
    id: "qd-5",
    category: "data_analysis",
    topicRef: "#/toc/15-3",
    chapterLabel: "CH15",
    type: "debugging",
    title: "Matplotlib 圖表中文標題出現方框（豆腐字）除錯",
    difficulty: "基礎",
    prompt: "使用 Matplotlib 繪製 YouBike 長條圖時，中文標題與座標軸標籤全部變成空白方框（□□□），正確的修正方式為何？",
    code: `import matplotlib.pyplot as plt
plt.title("YouBike 可用車輛數統計")`,
    options: [
      "設定支援繁體中文的字型：plt.rcParams['font.sans-serif'] = ['Microsoft JhengHei']",
      "把標題字串轉成 bytes：plt.title('YouBike'.encode('utf-8'))",
      "改用 plt.plot() 取代 plt.bar()",
      "在檔名加上 .utf8.png"
    ],
    answer: 0,
    explanation: "Matplotlib 預設英文字型（DejaVu Sans）不含中文字形，在 Windows 上設定微軟正黑體 `Microsoft JhengHei`（並設 `axes.unicode_minus = False` 避免負號異常）即可正常顯示中文。",
    commonMistakeAnalysis: "macOS 則常設定 `Arial Unicode MS` 或 `PingFang TC`，Linux 常用 `Noto Sans CJK TC`。"
  },

  // =============================================================
  // 類別八：PySide6 桌面介面 (pyside6) — 7 題
  // =============================================================
  {
    id: "q7-1",
    category: "pyside6",
    topicRef: "#/course/7-1",
    stageId: 7,
    type: "single",
    title: "PySide6 事件迴圈核心觀念",
    difficulty: "入門",
    prompt: "在 PySide6 程式中，若建立視窗並呼叫 window.show() 後，忘記執行 app.exec()，會發生什麼現象？",
    code: `app = QApplication(sys.argv)
window = MainWindow()
window.show()
# 缺少 app.exec()`,
    options: [
      "視窗會持續顯示直到使用者手動關閉",
      "程式立刻結束，視窗一閃即逝甚至來不及顯示",
      "Python 會拋出 SyntaxError 語法錯誤",
      "視窗會顯示但無法縮放大小"
    ],
    answer: 1,
    explanation: "app.exec() 會啟動 Qt 的事件迴圈（Event Loop），讓程式持續等待滑鼠點擊、鍵盤與系統重繪事件。沒有進入事件迴圈時，Python 執行完最後一行就會立即終止。",
    commonMistakeAnalysis: "初學者常把 window.show() 誤當成阻塞呼叫，其實 show() 只會排程顯示視窗，真正維持程式執行的是 app.exec()。"
  },
  {
    id: "q7-2",
    category: "pyside6",
    topicRef: "#/course/7-3",
    stageId: 7,
    type: "debugging",
    title: "QMainWindow 佈局設定除錯",
    difficulty: "基礎",
    prompt: "以下繼承自 QMainWindow 的視窗在執行時無法正常套用 QVBoxLayout，請問正確的修正方式為何？",
    code: `class MyWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        layout = QVBoxLayout()
        layout.addWidget(QLabel("Hello"))
        self.setLayout(layout)`,
    options: [
      "先建立一個 QWidget 容器設定 layout，再呼叫 self.setCentralWidget(container)",
      "把 QVBoxLayout 改成 QHBoxLayout 即可直接套用",
      "在 self.setLayout(layout) 之前呼叫 self.show()",
      "移除 super().__init__() 即可解決"
    ],
    answer: 0,
    explanation: "QMainWindow 本身已有內建的專屬主視窗佈局（管理選單列、工具列、狀態列與中央區域），不能直接呼叫 setLayout()，必須透過中央元件（Central Widget）來承載自訂佈局。",
    commonMistakeAnalysis: "從 QWidget 範例改寫成 QMainWindow 時，最容易忘記多加一層 central QWidget 容器。"
  },
  {
    id: "q8-1",
    category: "pyside6",
    topicRef: "#/course/8-1",
    stageId: 8,
    type: "debugging",
    title: "訊號與槽（Signals & Slots）常見陷阱",
    difficulty: "基礎",
    prompt: "以下按鈕事件綁定程式碼在視窗啟動時就立刻執行了 on_click，而且點擊按鈕時發生錯誤，請問問題出在哪裡？",
    code: `btn = QPushButton("開始執行")
btn.clicked.connect(self.on_click())`,
    options: [
      "QPushButton 沒有 clicked 訊號，應改為 pressed",
      "self.on_click() 多加了括號，導致立即呼叫並把 None 傳入 connect()",
      "connect() 只能接收 lambda，不能接收類別方法",
      "必須先呼叫 btn.show() 才能 connect()"
    ],
    answer: 1,
    explanation: "connect() 需要的是函式（槽）的參考本身，寫成 self.on_click() 會立刻執行函式並將傳回值（預設為 None）傳給 connect()，正確寫法應為 btn.clicked.connect(self.on_click)。",
    commonMistakeAnalysis: "如果需要傳遞參數給槽函式，也不可直接加括號呼叫，應改用 lambda: self.on_click(arg) 包裝。"
  },
  {
    id: "q8-2",
    category: "pyside6",
    topicRef: "#/course/7-2",
    stageId: 8,
    type: "fill",
    title: "讀取 QLineEdit 單行輸入文字",
    difficulty: "入門",
    prompt: "在 PySide6 中，若要從 QLineEdit 元件 `self.name_input` 取得使用者目前輸入的文字字串，應呼叫哪個方法名稱（含括號，例如 clear()）？",
    code: `user_name = self.name_input.____`,
    answer: "text()",
    explanation: "QLineEdit 使用 text() 方法讀取目前輸入的單行文字；若是多行文字編輯器 QTextEdit，則是使用 toPlainText()。",
    commonMistakeAnalysis: "常與 Tkinter 的 get() 或 QTextEdit 的 toPlainText() 混淆，在 PySide6 的 QLineEdit 中為 text()。"
  },
  {
    id: "q8-3",
    category: "pyside6",
    topicRef: "#/course/8-2",
    stageId: 8,
    type: "multiple",
    title: "PySide6 常用元件與對話框辨析",
    difficulty: "中階",
    prompt: "關於 PySide6 常見元件與對話框的敘述，以下哪些選項是正確的？（多選）",
    code: `# 判斷 PySide6 元件與標準對話框特性`,
    options: [
      "QFileDialog.getOpenFileName() 會回傳包含 (檔案路徑, 篩選器) 的元組",
      "QMessageBox.question() 可用來顯示 Yes / No 確認對話框",
      "QVBoxLayout 會將加入的元件由左到右水平排列",
      "QTextEdit 可透過 toPlainText() 取得多行純文字內容"
    ],
    answer: [0, 1, 3],
    explanation: "選項 0、1、3 皆正確。QVBoxLayout 中的 V 代表 Vertical（垂直），會由上到下排列；水平排列應使用 QHBoxLayout。",
    commonMistakeAnalysis: "容易把 QVBoxLayout（垂直）與 QHBoxLayout（水平）的方向記反，記住 V=Vertical、H=Horizontal 即可。"
  },
  {
    id: "q8-4",
    category: "pyside6",
    topicRef: "#/course/7-3",
    stageId: 7,
    type: "coding",
    title: "QGridLayout 格線座標放置元件",
    difficulty: "基礎",
    prompt: "使用 `QGridLayout` 將按鈕 `btn` 放入「第 2 列、第 1 欄」（索引由 0 起算），並橫跨 2 欄，正確呼叫方式為何？",
    code: `grid = QGridLayout()
btn = QPushButton("送出")`,
    options: [
      "grid.addWidget(btn, 1, 0, 1, 2)",
      "grid.addWidget(btn, 2, 1, 2, 1)",
      "grid.place(btn, row=1, col=0)",
      "grid.append(btn, (1, 0))"
    ],
    answer: 0,
    explanation: "`QGridLayout.addWidget(widget, row, column, rowSpan, columnSpan)` 參數順序為 (元件, 列索引, 欄索引, 跨列數, 跨欄數)，索引由 0 起算，故第 2 列第 1 欄跨 2 欄為 `(btn, 1, 0, 1, 2)`。",
    commonMistakeAnalysis: "注意 Qt 的座標順序是「先列（row）後欄（column）」，且由 0 開始編號。"
  },
  {
    id: "q8-5",
    category: "pyside6",
    topicRef: "#/course/8-1",
    stageId: 8,
    type: "single",
    title: "即時監聽輸入框文字變更訊號",
    difficulty: "基礎",
    prompt: "在 PySide6 製作即時字數統計工具時，想要在使用者每輸入一個字元就立刻觸發更新，應連接 `QLineEdit` 的哪一個訊號？",
    code: `self.search_input = QLineEdit()
# 連接即時輸入訊號`,
    options: [
      "self.search_input.textChanged.connect(self.on_text_changed)",
      "self.search_input.clicked.connect(self.on_text_changed)",
      "self.search_input.onChange.connect(self.on_text_changed)",
      "self.search_input.keyValue.connect(self.on_text_changed)"
    ],
    answer: 0,
    explanation: "`QLineEdit` 提供 `textChanged` 訊號，每當文字內容改變時即會發射並帶入最新的文字字串給槽函式。",
    commonMistakeAnalysis: "若只需要在使用者按下 Enter 鍵時才觸發，則改用 `returnPressed` 訊號。"
  },

  // =============================================================
  // 類別九：LeetCode 演算法實戰 (leetcode_algo) — 7 題
  // =============================================================
  {
    id: "ql-1",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "single",
    title: "Two Sum 使用雜湊表（dict）的複雜度優勢",
    difficulty: "基礎",
    prompt: "解經典題 Two Sum（在陣列中找兩數之和等於 target）時，使用字典記錄「已看過的數值 -> 索引」可將時間複雜度從雙重迴圈的 O(N^2) 降至多少？",
    code: `seen = {}
for i, num in enumerate(nums):
    need = target - num
    if need in seen:
        return [seen[need], i]
    seen[num] = i`,
    options: [
      "O(N)，因為字典查詢與寫入平均時間複雜度皆為 O(1)",
      "O(N log N)，因為字典會自動排序所有鍵",
      "O(1)，與輸入陣列長度無關",
      "O(2^N)，因為需要檢查所有子集合"
    ],
    answer: 0,
    explanation: "只需單次線性掃描陣列（N 次），每次在 `seen` 字典中查詢 `need in seen` 平均僅耗 O(1)，總時間複雜度為 O(N)，空間複雜度為 O(N)。",
    commonMistakeAnalysis: "若改用 `if need in nums:`（在 list 中查詢）仍會退化回 O(N^2)，關鍵在於使用 dict 或 set 的 O(1) 雜湊查詢。"
  },
  {
    id: "ql-2",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "reading",
    title: "有效括號（Valid Parentheses）堆疊解題邏輯",
    difficulty: "基礎",
    prompt: "使用堆疊（Stack）檢查括號字串 `'({[]})'` 是否合法時，若讀完所有字元後發現堆疊 `stack` 不為空（例如輸入 `'(()'`），應回傳什麼？",
    code: `stack = []
pairs = {')': '(', ']': '[', '}': '{'}
# 走訪完畢後：return len(stack) == 0`,
    options: [
      "False，代表仍有未閉合的左括號",
      "True，代表括號至少有成對出現一次",
      "回傳 stack[0] 的字元",
      "拋出 IndexError"
    ],
    answer: 0,
    explanation: "合法括號必須「每一個左括號都依後進先出（LIFO）順序找到對應右括號」，因此走訪結束時堆疊必須剛好清空（`not stack`）才回傳 True。",
    commonMistakeAnalysis: "常見漏判邊界：1. 遇到右括號時堆疊已空（如 `')'`）；2. 走訪結束後堆疊未空（如 `'('`）。"
  },
  {
    id: "ql-3",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "debugging",
    title: "二分搜尋（Binary Search）無窮迴圈除錯",
    difficulty: "中階",
    prompt: "在已排序陣列中執行二分搜尋時，若中間值 `nums[mid] < target`，左邊界 `left` 應如何更新才不會陷入無窮迴圈？",
    code: `left, right = 0, len(nums) - 1
while left <= right:
    mid = (left + right) // 2
    if nums[mid] == target:
        return mid
    elif nums[mid] < target:
        left = mid  # <-- 潛在無窮迴圈！`,
    options: [
      "改為 left = mid + 1（且另一分支為 right = mid - 1）",
      "改為 left = mid - 1",
      "把 while left <= right 改成 while True",
      "把 mid 改成 (left + right) / 2"
    ],
    answer: 0,
    explanation: "因為已經確認 `nums[mid] != target`，`mid` 位置可安全排除；若只寫 `left = mid`，當 `left` 與 `right` 相鄰（如 3 與 4）時 `mid` 永遠等於 3 導致死迴圈。",
    commonMistakeAnalysis: "二分搜尋兩大重點：先確認陣列已排序、且在 `[left, right]` 閉區間搜尋時邊界須收縮為 `mid + 1` 與 `mid - 1`。"
  },
  {
    id: "ql-4",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "prediction",
    title: "雙指標反轉串列預測",
    difficulty: "基礎",
    prompt: "以下原地（In-place）雙指標演算法執行完畢後，`chars` 的內容為何？",
    code: `chars = ["h", "e", "l", "l", "o"]
l, r = 0, len(chars) - 1
while l < r:
    chars[l], chars[r] = chars[r], chars[l]
    l += 1
    r -= 1
print("".join(chars))`,
    options: [
      "olleh",
      "hello",
      "ehllo",
      "ollhe"
    ],
    answer: 0,
    explanation: "左右指標從兩端向中央逼近，依序交換 (0,4) 與 (1,3)，在原地僅使用 O(1) 額外空間即完成字串反轉，輸出 `olleh`。",
    commonMistakeAnalysis: "注意迴圈條件是 `l < r`，若誤寫為 `l <= len(chars)` 會把已經交換好的字元再換回來！"
  },
  {
    id: "ql-5",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "single",
    title: "滑動視窗（Sliding Window）適用情境",
    difficulty: "中階",
    prompt: "面對「找出字串中不含重複字元的最長連續子字串長度」這類連續區間問題，最適合採用的演算法技巧為何？",
    code: `# 範例：s = "abcabcbb" -> 最長無重複子字串為 "abc"，長度 3`,
    options: [
      "滑動視窗（Sliding Window）搭配 set/dict 追蹤視窗內字元，時間複雜度 O(N)",
      "氣泡排序（Bubble Sort）先將字元排序",
      "遞迴列舉所有子序列（O(2^N)）",
      "直接呼叫 s.count() 計算每個字母"
    ],
    answer: 0,
    explanation: "滑動視窗透過左右指標動態擴張與收縮連續區間，每個字元最多被左右指標各拜訪一次，只需 O(N) 即可解出最長無重複子字串。",
    commonMistakeAnalysis: "注意「子字串（Substring）」必須連續，「子序列（Subsequence）」則不需連續；滑動視窗專精於連續區間問題。"
  },
  {
    id: "ql-6",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "fill",
    title: "動態規劃：爬樓梯轉移方程式",
    difficulty: "中階",
    prompt: "經典題「爬樓梯（Climbing Stairs）」每次可爬 1 階或 2 階，到達第 `n` 階的方法數 `dp[n]` 等於前兩階之和，請完成遞推運算式（不含空白）：",
    code: `dp = [0] * (n + 1)
dp[1], dp[2] = 1, 2
for i in range(3, n + 1):
    dp[i] = ____`,
    answer: "dp[i-1]+dp[i-2]",
    explanation: "要到達第 `i` 階，最後一步只可能從第 `i-1` 階跨 1 步，或從第 `i-2` 階跨 2 步而來，因此狀態轉移式為 `dp[i] = dp[i-1] + dp[i-2]`。",
    commonMistakeAnalysis: "若改用純遞迴未加記憶化（`@lru_cache`），時間複雜度會爆炸至 O(2^N)；動態規劃只需 O(N)。"
  },
  {
    id: "ql-7",
    category: "leetcode_algo",
    topicRef: "#/courses?category=leetcode",
    chapterLabel: "LeetCode",
    type: "multiple",
    title: "Python 常見內建操作時間複雜度辨析",
    difficulty: "進階",
    prompt: "在撰寫 LeetCode 高效解法時，關於 Python 容器操作平均時間複雜度的敘述，哪些正確？（多選）",
    code: `# 評估 list / dict / set / deque 操作成本`,
    options: [
      "dict 與 set 的成員查詢 `x in container` 平均為 O(1)",
      "list 尾端新增 `lst.append(x)` 攤銷複雜度為 O(1)",
      "list 前端刪除 `lst.pop(0)` 時間複雜度為 O(1)",
      "collections.deque 的左端取出 `dq.popleft()` 時間複雜度為 O(1)"
    ],
    answer: [0, 1, 3],
    explanation: "選項 0、1、3 皆正確。`list.pop(0)` 必須將後方所有元素向左搬移一格，複雜度是 O(N)；做廣度優先搜尋（BFS）佇列時務必改用 `collections.deque` 與 `popleft()`。",
    commonMistakeAnalysis: "面試與刷題 BFS 時用 `list.pop(0)` 常導致超時（TLE），改用 `deque.popleft()` 即可降至 O(1)。"
  },

  // =============================================================
  // 類別十：測試與實作專案 (testing_projects, PCC3e) — 5 題
  // =============================================================
  {
    id: "qp-1",
    category: "testing_projects",
    topicRef: "#/courses?category=pcc3e",
    chapterLabel: "PCC3e",
    type: "single",
    title: "pytest 自動探索測試函式的命名規則",
    difficulty: "基礎",
    prompt: "使用 `pytest` 框架撰寫單元測試時，測試檔案與測試函式名稱必須遵循什麼前綴慣例，才能被 `pytest` 自動偵測並執行？",
    code: `# 檔案：test_formatter.py
def test_formatted_name():
    assert format_name("ada", "lovelace") == "Ada Lovelace"`,
    options: [
      "檔案與函式名稱皆以 test_ 開頭，並使用 assert 驗證預期結果",
      "函式名稱必須以 run_ 開頭並印出 PASS",
      "所有測試函式必須放在 main.py 內",
      "測試檔案必須命名為 check.py"
    ],
    answer: 0,
    explanation: "`pytest` 會自動掃描 `test_*.py`（或 `*_test.py`）檔案內所有以 `test_` 開頭的函式，並以 Python 原生 `assert` 斷言檢驗輸出是否符合預期。",
    commonMistakeAnalysis: "若把測試函式命名為 `check_name()` 而非 `test_name()`，pytest 執行時會直接略過該函式。"
  },
  {
    id: "qp-2",
    category: "testing_projects",
    topicRef: "#/courses?category=pcc3e",
    chapterLabel: "PCC3e",
    type: "single",
    title: "Pygame 遊戲主迴圈畫面更新機制",
    difficulty: "基礎",
    prompt: "在 Pygame 遊戲（例如外星人入侵專案）的每一幀主迴圈最後，呼叫 `pygame.display.flip()` 的作用是什麼？",
    code: `while True:
    # 1. 處理鍵盤滑鼠事件
    # 2. 更新角色與子彈位置並重繪背景
    pygame.display.flip()`,
    options: [
      "將剛剛繪製好的最新畫面緩衝區更新顯示到螢幕上，產生平滑動畫",
      "將遊戲視窗上下顛倒翻轉 180 度",
      "立刻關閉 Pygame 視窗並結束遊戲",
      "暫停遊戲並儲存高分紀錄"
    ],
    answer: 0,
    explanation: "Pygame 採用雙緩衝繪圖機制：先在背景畫布繪製完所有元件，再透過 `pygame.display.flip()` 一次交換呈現到前景螢幕，避免畫面閃爍。",
    commonMistakeAnalysis: "初學者常被英文單字 `flip` 誤導以為是翻轉圖片，其實是指「翻頁交換前後緩衝區」。"
  },
  {
    id: "qp-3",
    category: "testing_projects",
    topicRef: "#/courses?category=pcc3e",
    chapterLabel: "PCC3e",
    type: "single",
    title: "Django 網頁框架的檔案分工（Models / Views / URLs）",
    difficulty: "中階",
    prompt: "在 Django 網頁應用程式（如 Learning Log 專案）中，用來定義資料庫資料表結構與欄位的檔案是哪一個？",
    code: `# Django App 標準目錄：
# models.py / views.py / urls.py / templates/`,
    options: [
      "models.py（定義資料模型類別並透過 migrate 對應資料表）",
      "urls.py（只負責路由網址對應）",
      "settings.py（只負責專案設定）",
      "static.css（負責頁面樣式）"
    ],
    answer: 0,
    explanation: "Django 採用 MVT（Model-View-Template）架構：`models.py` 定義資料模型、`views.py` 處理業務邏輯、`templates/` 負責 HTML 呈現、`urls.py` 管理網址路由。",
    commonMistakeAnalysis: "修改完 `models.py` 後，記得執行 `makemigrations` 與 `migrate` 才會實際更新資料庫結構。"
  },
  {
    id: "qp-4",
    category: "testing_projects",
    topicRef: "#/courses?category=pcc3e",
    chapterLabel: "PCC3e",
    type: "multiple",
    title: "開發與部署 Python 專案的安全與版本控制規範",
    difficulty: "基礎",
    prompt: "將 Python 專案整理並上傳至 GitHub 時，下列哪些做法符合良好的工程與資安規範？（多選）",
    code: `# 專案設定檔與部署檢核`,
    options: [
      "將 API Key、資料庫密碼放進環境變數或 .env，並將 .env 列入 .gitignore",
      "使用 requirements.txt 記錄專案所需的套件與版本，方便他人重現環境",
      "直接把 .venv/ 與 __pycache__/ 全部 commit 上傳到公開倉庫",
      "在推送部署前執行自動化測試，確保改動沒有破壞既有功能"
    ],
    answer: [0, 1, 3],
    explanation: "選項 0、1、3 皆為標準專業實務。`.venv/` 與 `__pycache__/` 屬於本機建置產物且體積龐大，應寫入 `.gitignore` 避免納入 Git 追蹤。",
    commonMistakeAnalysis: "一旦不小心把機密金鑰推上公開 GitHub 倉庫，即使後續刪除仍會留在歷史紀錄中，必須立即撤銷並更換金鑰！"
  },
  {
    id: "qp-5",
    category: "testing_projects",
    topicRef: "#/courses?category=pcc3e",
    chapterLabel: "PCC3e",
    type: "fill",
    title: "pytest 斷言關鍵字填空",
    difficulty: "入門",
    prompt: "在 Python 單元測試中，用來驗證運算式結果是否為 True（若為 False 則測試失敗）的內建關鍵字為何？",
    code: `def test_add():
    ____ add(2, 3) == 5`,
    answer: "assert",
    explanation: "`assert 條件` 在條件為 False 時會拋出 `AssertionError`，`pytest` 會據此標記該測試失敗並顯示詳細比對值。",
    commonMistakeAnalysis: "注意不要在 `assert` 後加多餘的括號配逗號 `assert(a == b, 'msg')`，那樣會把非空元組永遠判為 True！"
  }
];

window.QUIZ_CATEGORIES = QUIZ_CATEGORIES;
window.QUIZ_DATA = QUIZ_DATA;
