/**
 * Python LeetCode 刷題課程資料庫（基礎 12 題 + 進階 10 題，共 22 題）
 * 涵蓋：陣列/雜湊表、堆疊、雙指針、滑動視窗、二分搜尋、鏈結串列、DP、Binary Tree、BFS/DFS、Heap、Backtracking
 * 所有範例皆為純 Python 3 標準庫實作，可直接於瀏覽器 Pyodide 沙盒執行驗證。
 */

const LEETCODE_CURRICULUM = {
  stages: [
    {
      id: 301,
      categoryId: "leetcode",
      shortLabel: "基礎一",
      badgeClass: "stage-1",
      title: "基礎篇一：雜湊表、堆疊、雙指針與滑動視窗",
      enTitle: "Basics I: Hash Map, Stack, Two Pointers & Sliding Window",
      description: "從最經典的 Two Sum 與 Valid Parentheses 出發，掌握 dict/Counter 查找、堆疊配對、雙指針與滑動視窗 O(n) 解題套路。",
      lessonIds: ["lc-1", "lc-242", "lc-49", "lc-20", "lc-125", "lc-3"]
    },
    {
      id: 302,
      categoryId: "leetcode",
      shortLabel: "基礎二",
      badgeClass: "stage-2",
      title: "基礎篇二：二分搜尋、鏈結串列與動態規劃",
      enTitle: "Basics II: Binary Search, Linked List & DP",
      description: "掌握 O(log n) 二分搜尋邊界、鏈結串列虛擬頭節點與雙指針反轉，以及 Kadane 與費氏 DP 狀態轉移。",
      lessonIds: ["lc-704", "lc-206", "lc-21", "lc-121", "lc-70", "lc-53"]
    },
    {
      id: 303,
      categoryId: "leetcode",
      shortLabel: "進階一",
      badgeClass: "stage-3",
      title: "進階篇一：Binary Tree 二元樹、BFS 與 DFS",
      enTitle: "Advanced I: Binary Tree, BFS & DFS",
      description: "學會以遞迴 DFS 求解樹深與翻轉二元樹，並結合 collections.deque 完成層序遍歷與網格島嶼／區域填色搜尋。",
      lessonIds: ["lc-104", "lc-226", "lc-102", "lc-200", "lc-733"]
    },
    {
      id: 304,
      categoryId: "leetcode",
      shortLabel: "進階二",
      badgeClass: "stage-4",
      title: "進階篇二：Heap 堆積與 Backtracking 回溯法",
      enTitle: "Advanced II: Heap / Priority Queue & Backtracking",
      description: "精通 heapq 解決 Top K 頻率與第 K 大元素，並掌握回溯法三部曲（選擇 → 遞迴 → 撤銷）與排序剪枝技巧。",
      lessonIds: ["lc-215", "lc-347", "lc-78", "lc-46", "lc-39"]
    }
  ],

  lessons: {
    // =========================================================================
    // 基礎篇一（6 題）
    // =========================================================================
    "lc-1": {
      id: "lc-1",
      stageId: 301,
      categoryId: "leetcode",
      title: "#1 Two Sum（兩數之和）",
      enTitle: "Easy | Hash Map O(n)",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "將暴力雙層迴圈 O(n²) 優化為單次遍歷雜湊表 O(n)",
        "熟練使用 enumerate() 同時取得索引與數值",
        "建立「先查補數、再存入當前值」的避免重複使用技巧"
      ],
      syntax: `seen = {}
for i, num in enumerate(nums):
    if target - num in seen:
        return [seen[target - num], i]
    seen[num] = i`,
      description: `給定整數陣列 \`nums\` 與目標值 \`target\`，找出陣列中和為目標值的兩個數，並回傳其索引。

- **核心思路**：用字典 \`seen\` 記錄「數值 -> 索引」。走訪每個 \`num\` 時，只要 \`target - num\` 已出現過，就立刻找到答案。
- **複雜度**：時間 \`O(n)\`、空間 \`O(n)\`。`,
      codeSnippet: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))
print(two_sum([3, 2, 4], 6))`,
      expectedOutput: `[0, 1]
[1, 2]`,
      lineExplanations: [
        { line: 'complement = target - num', desc: '計算需要配對的目標補數。' },
        { line: 'if complement in seen:', desc: '字典查找平均時間複雜度為 O(1)。' },
        { line: 'seen[num] = i', desc: '在檢查完後才寫入，避免同一個元素被自己配對兩次。' }
      ],
      commonMistakes: [
        {
          error: "先將所有元素存入字典再查找",
          why: "若遇到 `nums = [3, 3], target = 6` 或 `target = 2 * num`，可能誤選同一索引兩次。",
          fix: "採單次遍歷「先查補數、再寫入字典」。"
        }
      ],
      basicPractice: {
        question: "測試 `two_sum([3, 3], 6)` 並確認輸出為 `[0, 1]`。",
        hint: "直接呼叫 `print(two_sum([3, 3], 6))`。",
        solution: `print(two_sum([3, 3], 6))`
      },
      advancedChallenge: {
        question: "思考：若 `nums` 已排序且要求 `O(1)` 額外空間，應改用什麼演算法？",
        hint: "參考 LeetCode #167 Two Sum II。",
        solution: `# 使用左右雙指針，和小往右移、和大往左移。`
      }
    },

    "lc-242": {
      id: "lc-242",
      stageId: 301,
      categoryId: "leetcode",
      title: "#242 Valid Anagram（有效字母異位詞）",
      enTitle: "Easy | Counter O(n)",
      difficulty: "入門",
      estTime: "8 分鐘",
      objectives: [
        "學會使用標準庫 collections.Counter 快速統計字元頻率",
        "比較 O(n) 雜湊計數與 O(n log n) 排序解法的效能差異"
      ],
      syntax: `from collections import Counter
return Counter(s) == Counter(t)`,
      description: `判斷兩個字串 \`s\` 與 \`t\` 是否由完全相同的字元（含出現次數）重新排列而成。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`（英文字母集合大小固定為 26）。`,
      codeSnippet: `from collections import Counter

def is_anagram(s, t):
    return Counter(s) == Counter(t)

print(is_anagram("anagram", "nagaram"))
print(is_anagram("rat", "car"))`,
      expectedOutput: `True
False`,
      lineExplanations: [
        { line: 'Counter(s) == Counter(t)', desc: '比較兩個字元計數表的所有鍵值是否完全相等。' }
      ],
      commonMistakes: [
        {
          error: "直接用 `set(s) == set(t)` 判斷",
          why: "集合會忽略字元出現次數，誤判 `'aab'` 與 `'abb'` 為 True。",
          fix: "改用 `Counter` 比較精確頻率。"
        }
      ],
      basicPractice: {
        question: "先加入長度檢查 `if len(s) != len(t): return False` 以提早結束。",
        hint: "放在 `Counter` 建立之前。",
        solution: `if len(s) != len(t):
    return False`
      },
      advancedChallenge: {
        question: "不使用 `Counter`，改用單一字典 `freq` 統計加一與減一判斷。",
        hint: "走訪 `s` 加 1、走訪 `t` 減 1，最後檢查所有值皆為 0。",
        solution: `def is_anagram_dict(s, t):
    if len(s) != len(t): return False
    freq = {}
    for ch in s: freq[ch] = freq.get(ch, 0) + 1
    for ch in t: freq[ch] = freq.get(ch, 0) - 1
    return all(v == 0 for v in freq.values())`
      }
    },

    "lc-49": {
      id: "lc-49",
      stageId: 301,
      categoryId: "leetcode",
      title: "#49 Group Anagrams（字母異位詞分組）",
      enTitle: "Medium | Hash Grouping",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "學會設計「正規化雜湊鍵」（排序後字串）進行資料分組",
        "熟練使用 collections.defaultdict(list) 簡化字典初始化"
      ],
      syntax: `groups = defaultdict(list)
for word in strs:
    groups["".join(sorted(word))].append(word)`,
      description: `將字串陣列中所有互為字母異位詞的字串歸類到同一個群組。

- **複雜度**：時間 \`O(n · k log k)\`（\`k\` 為單字平均長度）、空間 \`O(n · k)\`。`,
      codeSnippet: `from collections import defaultdict

def group_anagrams(strs):
    groups = defaultdict(list)
    for word in strs:
        key = "".join(sorted(word))
        groups[key].append(word)
    return list(groups.values())

res = group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
print(sorted(sorted(g) for g in res))`,
      expectedOutput: `[['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]`,
      lineExplanations: [
        { line: 'groups = defaultdict(list)', desc: '存取不存在的鍵時自動建立空串列。' },
        { line: 'key = "".join(sorted(word))', desc: '互為異位詞的單字排序後必定得到相同字串。' }
      ],
      commonMistakes: [
        {
          error: "直接把 `sorted(word)` 當成字典的 key",
          why: "`sorted()` 回傳的是 list，屬於不可雜湊（unhashable）型別，會引發 TypeError。",
          fix: "先以 `''.join(...)` 轉成字串或 `tuple(...)`。"
        }
      ],
      basicPractice: {
        question: "把 `key` 改寫為 `tuple(sorted(word))` 驗證是否同樣可行。",
        hint: "tuple 為不可變物件，可作為字典鍵。",
        solution: `key = tuple(sorted(word))`
      },
      advancedChallenge: {
        question: "思考如何將時間複雜度從 `O(n · k log k)` 優化到 `O(n · k)`？",
        hint: "用長度 26 的字母計數陣列轉 `tuple` 作為鍵。",
        solution: `count = [0] * 26
for ch in word: count[ord(ch) - ord('a')] += 1
key = tuple(count)`
      }
    },

    "lc-20": {
      id: "lc-20",
      stageId: 301,
      categoryId: "leetcode",
      title: "#20 Valid Parentheses（有效括號）",
      enTitle: "Easy | Stack O(n)",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "掌握堆疊（LIFO 後進先出）在括號／標籤配對中的應用",
        "學會用字典映射「右括號 -> 左括號」簡化條件分支"
      ],
      syntax: `pairs = {")": "(", "]": "[", "}": "{"}
stack = []
for ch in s:
    if ch in pairs:
        if not stack or stack.pop() != pairs[ch]:
            return False
    else:
        stack.append(ch)
return len(stack) == 0`,
      description: `檢查由 \`(\`, \`)\`, \`{\`, \`}\`, \`[\`, \`]\` 組成的字串是否正確開閉與巢狀配對。

- **複雜度**：時間 \`O(n)\`、空間 \`O(n)\`。`,
      codeSnippet: `def is_valid_parentheses(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return len(stack) == 0

print(is_valid_parentheses("({[]})"))
print(is_valid_parentheses("(]"))
print(is_valid_parentheses("([)]"))`,
      expectedOutput: `True
False
False`,
      lineExplanations: [
        { line: 'if not stack or stack.pop() != pairs[ch]:', desc: '先檢查堆疊非空，避免右括號先出現時 pop() 引發 IndexError。' },
        { line: 'return len(stack) == 0', desc: '走訪完畢若堆疊仍有剩餘左括號，代表未正確閉合。' }
      ],
      commonMistakes: [
        {
          error: "最後直接 `return True` 而忘記檢查 `stack` 是否為空",
          why: "遇到 `\"(((\"` 會錯誤回傳 True。",
          fix: "最後必須回傳 `not stack` 或 `len(stack) == 0`。"
        }
      ],
      basicPractice: {
        question: "測試空字串 `\"\"` 是否回傳 `True`。",
        hint: "迴圈執行 0 次，`len(stack) == 0` 為 True。",
        solution: `print(is_valid_parentheses(""))`
      },
      advancedChallenge: {
        question: "若字串長度為奇數，可先做什麼快速剪枝？",
        hint: "有效配對一定成雙成對。",
        solution: `if len(s) % 2 == 1:
    return False`
      }
    },

    "lc-125": {
      id: "lc-125",
      stageId: 301,
      categoryId: "leetcode",
      title: "#125 Valid Palindrome（驗證迴文）",
      enTitle: "Easy | Two Pointers O(1) Space",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "熟練左右雙指針由兩端向中央收斂的寫法",
        "使用 str.isalnum() 與 str.lower() 過濾標點與大小寫"
      ],
      syntax: `left, right = 0, len(s) - 1
while left < right:
    while left < right and not s[left].isalnum(): left += 1
    while left < right and not s[right].isalnum(): right -= 1
    if s[left].lower() != s[right].lower(): return False
    left += 1; right -= 1`,
      description: `忽略所有非英數字元與大小寫，判斷字串正讀與反讀是否完全一致。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`。`,
      codeSnippet: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))`,
      expectedOutput: `True
False`,
      lineExplanations: [
        { line: 'while left < right and not s[left].isalnum():', desc: '跳過空白與標點符號，並確保不越界。' },
        { line: 'if s[left].lower() != s[right].lower():', desc: '統一轉小寫比對，不額外建立整條新字串。' }
      ],
      commonMistakes: [
        {
          error: "內層 while 漏寫 `left < right` 保護條件",
          why: "遇到全空白或全標點字串會導致索引越界 IndexError。",
          fix: "內層跳過迴圈同樣加上 `left < right`。"
        }
      ],
      basicPractice: {
        question: "用 Python 切片寫法 `[c.lower() for c in s if c.isalnum()]` 實作另一版。",
        hint: "比較 `filtered == filtered[::-1]`。",
        solution: `filtered = [c.lower() for c in s if c.isalnum()]
print(filtered == filtered[::-1])`
      },
      advancedChallenge: {
        question: "雙指針與切片法在空間複雜度上有何差異？",
        hint: "思考是否配置新字串／串列。",
        solution: `# 雙指針空間 O(1)；切片過濾法需要 O(n) 額外空間。`
      }
    },

    "lc-3": {
      id: "lc-3",
      stageId: 301,
      categoryId: "leetcode",
      title: "#3 Longest Substring Without Repeating Characters",
      enTitle: "Medium | Sliding Window O(n)",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "掌握滑動視窗（Sliding Window）左右邊界單調前進的模板",
        "用字典記錄字元最後出現索引，一次跳轉 left 指標"
      ],
      syntax: `last_index = {}
left = best = 0
for right, ch in enumerate(s):
    if ch in last_index and last_index[ch] >= left:
        left = last_index[ch] + 1
    last_index[ch] = right
    best = max(best, right - left + 1)`,
      description: `給定字串 \`s\`，找出**不包含重複字元**的最長連續子字串長度。

- **關鍵陷阱**：必須檢查 \`last_index[ch] >= left\`，確保 \`left\` **不會往回倒退**。
- **複雜度**：時間 \`O(n)\`、空間 \`O(min(n, m))\`。`,
      codeSnippet: `def length_of_longest_substring(s):
    last_index = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_index and last_index[ch] >= left:
            left = last_index[ch] + 1
        last_index[ch] = right
        best = max(best, right - left + 1)
    return best

print(length_of_longest_substring("abcabcbb"))
print(length_of_longest_substring("pwwkew"))`,
      expectedOutput: `3
3`,
      lineExplanations: [
        { line: 'if ch in last_index and last_index[ch] >= left:', desc: '只有重複字元落在目前視窗內時，才推進左邊界。' },
        { line: 'best = max(best, right - left + 1)', desc: '閉區間 [left, right] 的長度為 right - left + 1。' }
      ],
      commonMistakes: [
        {
          error: "忘記加上 `and last_index[ch] >= left`",
          why: "處理 `'abba'` 時遇到第二個 `'a'`，left 會倒退回索引 1 導致誤算重複的 `'b'`。",
          fix: "務必確認舊索引位於目前視窗內（`>= left`）。"
        }
      ],
      basicPractice: {
        question: "測試 `length_of_longest_substring(\"abba\")` 驗證結果為 2。",
        hint: "直接呼叫並印出。",
        solution: `print(length_of_longest_substring("abba"))`
      },
      advancedChallenge: {
        question: "改寫回傳最長無重複子字串「本身」而非僅回傳長度。",
        hint: "更新 `best` 時同步記錄切片 `s[left:right+1]`。",
        solution: `# 紀錄 best_sub = s[left:right + 1] 並於結尾回傳。`
      }
    },

    // =========================================================================
    // 基礎篇二（6 題）
    // =========================================================================
    "lc-704": {
      id: "lc-704",
      stageId: 302,
      categoryId: "leetcode",
      title: "#704 Binary Search（二分搜尋）",
      enTitle: "Easy | Binary Search O(log n)",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "熟練閉區間 [left, right] 的二分搜尋標準模板",
        "避免邊界差一錯誤與無窮迴圈"
      ],
      syntax: `left, right = 0, len(nums) - 1
while left <= right:
    mid = left + (right - left) // 2
    if nums[mid] == target: return mid
    elif nums[mid] < target: left = mid + 1
    else: right = mid - 1
return -1`,
      description: `在已遞增排序的整數陣列中尋找 \`target\`，找到回傳索引，否則回傳 \`-1\`。

- **複雜度**：時間 \`O(log n)\`、空間 \`O(1)\`。`,
      codeSnippet: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([-1, 0, 3, 5, 9, 12], 9))
print(binary_search([-1, 0, 3, 5, 9, 12], 2))`,
      expectedOutput: `4
-1`,
      lineExplanations: [
        { line: 'while left <= right:', desc: '閉區間定義下，left == right 仍包含一個未檢查元素。' },
        { line: 'mid = left + (right - left) // 2', desc: '整數除法取中點，亦為其他語言防溢位的良好習慣。' }
      ],
      commonMistakes: [
        {
          error: "把 `left = mid + 1` 誤寫成 `left = mid`",
          why: "當區間剩 2 個元素時會陷入無窮迴圈。",
          fix: "確認已檢查的 `mid` 必定被排除在外（`mid + 1` / `mid - 1`）。"
        }
      ],
      basicPractice: {
        question: "使用 Python 標準庫 `bisect.bisect_left` 練習查找插入位置。",
        hint: "`from bisect import bisect_left`。",
        solution: `from bisect import bisect_left
nums = [-1, 0, 3, 5, 9, 12]
print(bisect_left(nums, 9))`
      },
      advancedChallenge: {
        question: "當目標不存在時，若想回傳「應插入的索引位置」（#35 Search Insert Position），應回傳哪個變數？",
        hint: "迴圈結束時 `left` 剛好指向第一個大於 target 的位置。",
        solution: `# return left`
      }
    },

    "lc-206": {
      id: "lc-206",
      stageId: 302,
      categoryId: "leetcode",
      title: "#206 Reverse Linked List（反轉鏈結串列）",
      enTitle: "Easy | Linked List O(n)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "理解單向鏈結串列節點結構（val, next）",
        "熟練三指標（prev, curr, nxt）原地反轉指標方向"
      ],
      syntax: `prev = None
curr = head
while curr:
    nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
return prev`,
      description: `原地反轉一條單向鏈結串列，回傳新的頭節點。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`。`,
      codeSnippet: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

head = ListNode(1, ListNode(2, ListNode(3, ListNode(4))))
print(to_list(reverse_list(head)))`,
      expectedOutput: `[4, 3, 2, 1]`,
      lineExplanations: [
        { line: 'nxt = curr.next', desc: '改寫 curr.next 前必須先暫存下一個節點，否則會斷鏈。' },
        { line: 'curr.next = prev', desc: '將指標反轉指向前一個節點。' }
      ],
      commonMistakes: [
        {
          error: "最後誤回傳 `curr` 而不是 `prev`",
          why: "迴圈結束時 `curr` 已走到 `None`，真正的新頭節點是 `prev`。",
          fix: "回傳 `prev`。"
        }
      ],
      basicPractice: {
        question: "寫一個輔助函式 `build_list(values)` 把 `[1, 2, 3]` 轉為鏈結串列。",
        hint: "建立 `dummy = ListNode()` 逐一接上。",
        solution: `def build_list(values):
    dummy = curr = ListNode()
    for v in values:
        curr.next = ListNode(v)
        curr = curr.next
    return dummy.next`
      },
      advancedChallenge: {
        question: "改用遞迴方式實作 `reverse_list`。",
        hint: "先遞迴反轉 `head.next`，再執行 `head.next.next = head; head.next = None`。",
        solution: `def reverse_rec(head):
    if not head or not head.next: return head
    new_head = reverse_rec(head.next)
    head.next.next = head
    head.next = None
    return new_head`
      }
    },

    "lc-21": {
      id: "lc-21",
      stageId: 302,
      categoryId: "leetcode",
      title: "#21 Merge Two Sorted Lists（合併有序鏈結串列）",
      enTitle: "Easy | Dummy Node O(n + m)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "掌握虛擬頭節點（Dummy Node）消除空串列與首節點特判的技巧",
        "熟練雙串列合併收尾 `tail.next = list1 or list2`"
      ],
      syntax: `dummy = tail = ListNode()
while list1 and list2:
    if list1.val <= list2.val:
        tail.next, list1 = list1, list1.next
    else:
        tail.next, list2 = list2, list2.next
    tail = tail.next
tail.next = list1 or list2
return dummy.next`,
      description: `將兩條遞增排序的鏈結串列合併為一條新的遞增鏈結串列。

- **複雜度**：時間 \`O(n + m)\`、空間 \`O(1)\`。`,
      codeSnippet: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    dummy = tail = ListNode()
    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 if list1 else list2
    return dummy.next

def build(vals):
    d = c = ListNode()
    for v in vals:
        c.next = ListNode(v); c = c.next
    return d.next

def to_list(h):
    out = []
    while h: out.append(h.val); h = h.next
    return out

print(to_list(merge_two_lists(build([1, 2, 4]), build([1, 3, 4]))))`,
      expectedOutput: `[1, 1, 2, 3, 4, 4]`,
      lineExplanations: [
        { line: 'dummy = tail = ListNode()', desc: '建立虛擬頭節點，省去判斷結果頭節點屬於哪一條的繁瑣邏輯。' },
        { line: 'tail.next = list1 if list1 else list2', desc: '其中一條走完後，直接接上另一條剩餘部分即可。' }
      ],
      commonMistakes: [
        {
          error: "回傳 `dummy` 而非 `dummy.next`",
          why: "`dummy.val` 是佔位的 0，並非輸入資料。",
          fix: "一律回傳 `dummy.next`。"
        }
      ],
      basicPractice: {
        question: "測試其中一條為 `None` 的邊界情況。",
        hint: "呼叫 `merge_two_lists(None, build([0]))`。",
        solution: `print(to_list(merge_two_lists(None, build([0]))))`
      },
      advancedChallenge: {
        question: "延伸：若有 k 條已排序鏈結串列要合併（#23），應搭配哪種資料結構？",
        hint: "最小堆積 `heapq`。",
        solution: `# 將每條串列頭節點放入 Min-Heap，時間可達 O(N log k)。`
      }
    },

    "lc-121": {
      id: "lc-121",
      stageId: 302,
      categoryId: "leetcode",
      title: "#121 Best Time to Buy and Sell Stock（買賣股票最佳時機）",
      enTitle: "Easy | Greedy O(n)",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "學會維護歷史最低買入價，一次遍歷求最大差值",
        "熟悉使用 float('inf') 初始化最小值哨兵"
      ],
      syntax: `min_price = float("inf")
best = 0
for p in prices:
    min_price = min(min_price, p)
    best = max(best, p - min_price)`,
      description: `給定每日股價陣列 \`prices\`，只能在某天買入並在未來某天賣出一次，求最大可能利潤。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`。`,
      codeSnippet: `def max_profit(prices):
    min_price = float("inf")
    best_profit = 0
    for price in prices:
        if price < min_price:
            min_price = price
        else:
            best_profit = max(best_profit, int(price - min_price))
    return best_profit

print(max_profit([7, 1, 5, 3, 6, 4]))
print(max_profit([7, 6, 4, 3, 1]))`,
      expectedOutput: `5
0`,
      lineExplanations: [
        { line: 'min_price = float("inf")', desc: '確保第一天的價格必定更新 min_price。' },
        { line: 'best_profit = max(best_profit, int(price - min_price))', desc: '每日計算「若今天賣出」相較歷史低點的利潤。' }
      ],
      commonMistakes: [
        {
          error: "直接用 `max(prices) - min(prices)`",
          why: "可能出現最高價在最低價之前（例如 `[7, 1, 5]`），違反先買後賣規則。",
          fix: "邊走訪邊維護「目前為止的最低價」。"
        }
      ],
      basicPractice: {
        question: "測試空串列 `[]` 回傳 0。",
        hint: "呼叫 `max_profit([])`。",
        solution: `print(max_profit([]))`
      },
      advancedChallenge: {
        question: "若改為可多次買賣（#122 Best Time to Buy and Sell Stock II），該如何計算？",
        hint: "累加所有相鄰上漲差值 `max(0, prices[i] - prices[i-1])`。",
        solution: `sum(max(0, prices[i] - prices[i-1]) for i in range(1, len(prices)))`
      }
    },

    "lc-70": {
      id: "lc-70",
      stageId: 302,
      categoryId: "leetcode",
      title: "#70 Climbing Stairs（爬樓梯）",
      enTitle: "Easy | Dynamic Programming O(1) Space",
      difficulty: "入門",
      estTime: "10 分鐘",
      objectives: [
        "找出 DP 狀態轉移方程式 dp[i] = dp[i-1] + dp[i-2]",
        "使用雙變數滾動將空間複雜度從 O(n) 壓縮至 O(1)"
      ],
      syntax: `prev, curr = 1, 2
for _ in range(3, n + 1):
    prev, curr = curr, prev + curr`,
      description: `每次可以爬 1 或 2 階，問到達第 \`n\` 階共有幾種不同的走法。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`。`,
      codeSnippet: `def climb_stairs(n):
    if n <= 2:
        return max(n, 0)
    prev, curr = 1, 2
    for _ in range(3, n + 1):
        prev, curr = curr, prev + curr
    return curr

print([climb_stairs(i) for i in range(1, 7)])`,
      expectedOutput: `[1, 2, 3, 5, 8, 13]`,
      lineExplanations: [
        { line: 'prev, curr = curr, prev + curr', desc: 'Python 同步多重賦值，不需額外暫存變數 temp。' }
      ],
      commonMistakes: [
        {
          error: "直接寫純遞迴 `return climb(n-1) + climb(n-2)`",
          why: "重複計算大量子問題，時間複雜度為 O(2^n)，n=40 就會逾時。",
          fix: "改用動態規劃迭代或加上 `@functools.lru_cache`。"
        }
      ],
      basicPractice: {
        question: "計算爬到第 10 階的方法數。",
        hint: "呼叫 `climb_stairs(10)`。",
        solution: `print(climb_stairs(10))`
      },
      advancedChallenge: {
        question: "若每次可爬 1、2 或 3 階，狀態轉移式怎麼改？",
        hint: "維護三個狀態變數，新狀態為前三者之和。",
        solution: `a, b, c = 1, 2, 4
# a, b, c = b, c, a + b + c`
      }
    },

    "lc-53": {
      id: "lc-53",
      stageId: 302,
      categoryId: "leetcode",
      title: "#53 Maximum Subarray（最大子陣列和）",
      enTitle: "Medium | Kadane's Algorithm O(n)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "掌握 Kadane 演算法核心決策：重新開始 vs 延續前一段",
        "正確處理全部為負數的陣列邊界"
      ],
      syntax: `cur = best = nums[0]
for x in nums[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)`,
      description: `找出連續子陣列（至少包含一個元素）的最大總和。

- **複雜度**：時間 \`O(n)\`、空間 \`O(1)\`。`,
      codeSnippet: `def max_sub_array(nums):
    current_sum = best_sum = nums[0]
    for num in nums[1:]:
        current_sum = max(num, current_sum + num)
        best_sum = max(best_sum, current_sum)
    return best_sum

print(max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
print(max_sub_array([-5, -2, -8]))`,
      expectedOutput: `6
-2`,
      lineExplanations: [
        { line: 'current_sum = cur = nums[0]', desc: '以首元素初始化，確保全負數陣列仍回傳最大負數而非 0。' },
        { line: 'current_sum = max(num, current_sum + num)', desc: '若累積和已拖累目前元素，直接從 num 重新開始。' }
      ],
      commonMistakes: [
        {
          error: "把 `best_sum` 初始化為 `0`",
          why: "遇到全負數如 `[-5, -2, -8]` 會錯回傳 `0`。",
          fix: "初始化為 `nums[0]`。"
        }
      ],
      basicPractice: {
        question: "測試單元素陣列 `[1]`。",
        hint: "直接呼叫印出。",
        solution: `print(max_sub_array([1]))`
      },
      advancedChallenge: {
        question: "如何同時回傳最大子陣列的起點與終點索引？",
        hint: "當 `num > current_sum + num` 時更新暫存起點。",
        solution: `# 紀錄 temp_start 與 best_range = (start, end)。`
      }
    },

    // =========================================================================
    // 進階篇一：Binary Tree / BFS / DFS（5 題）
    // =========================================================================
    "lc-104": {
      id: "lc-104",
      stageId: 303,
      categoryId: "leetcode",
      title: "#104 Maximum Depth of Binary Tree（二元樹最大深度）",
      enTitle: "Easy | Binary Tree DFS O(n)",
      difficulty: "基礎",
      estTime: "10 分鐘",
      objectives: [
        "建立二元樹遞迴思維：基底條件（None -> 0）與子問題合併",
        "理解 DFS 後序遞迴求樹高"
      ],
      syntax: `def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
      description: `回傳二元樹從根節點到最遠葉節點的最長路徑節點數。

- **複雜度**：時間 \`O(n)\`、空間 \`O(h)\`（\`h\` 為樹高）。`,
      codeSnippet: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(max_depth(root))
print(max_depth(None))`,
      expectedOutput: `3
0`,
      lineExplanations: [
        { line: 'if root is None: return 0', desc: '遞迴終止條件：空子樹深度為 0。' },
        { line: '1 + max(...)', desc: '加上當前層本身，並取左右子樹較深者。' }
      ],
      commonMistakes: [
        {
          error: "忘記處理 `root is None`",
          why: "存取 `None.left` 會引發 AttributeError。",
          fix: "函式第一行一律先判斷空節點。"
        }
      ],
      basicPractice: {
        question: "只有單一節點 `TreeNode(1)` 時深度為何？",
        hint: "`1 + max(0, 0) = 1`。",
        solution: `print(max_depth(TreeNode(1)))`
      },
      advancedChallenge: {
        question: "若改為求「最小深度」（#111），葉節點只有一邊子樹時要注意什麼？",
        hint: "不能直接取 `min(0, right_depth)`，必須先判斷單側為空。",
        solution: `# 若 left 為 None 回傳 1 + min_depth(right)。`
      }
    },

    "lc-226": {
      id: "lc-226",
      stageId: 303,
      categoryId: "leetcode",
      title: "#226 Invert Binary Tree（翻轉二元樹）",
      enTitle: "Easy | Binary Tree DFS O(n)",
      difficulty: "基礎",
      estTime: "10 分鐘",
      objectives: [
        "熟練利用 Python 同步賦值原地交換左右子樹指標"
      ],
      syntax: `if root is None: return None
root.left, root.right = invert_tree(root.right), invert_tree(root.left)
return root`,
      description: `將整棵二元樹的每個節點之左右子樹對調翻轉。

- **複雜度**：時間 \`O(n)\`、空間 \`O(h)\`。`,
      codeSnippet: `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def invert_tree(root):
    if root is None:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root

def level_vals(root):
    q, out = deque([root]), []
    while q:
        n = q.popleft()
        out.append(n.val)
        if n.left: q.append(n.left)
        if n.right: q.append(n.right)
    return out

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(7, TreeNode(6), TreeNode(9)))
print(level_vals(invert_tree(root)))`,
      expectedOutput: `[4, 7, 2, 9, 6, 3, 1]`,
      lineExplanations: [
        { line: 'root.left, root.right = invert_tree(root.right), invert_tree(root.left)', desc: '先計算右側兩次遞迴結果，再同時賦值交換。' }
      ],
      commonMistakes: [
        {
          error: "分兩行賦值而未使用暫存變數",
          why: "第一行覆蓋 `root.left` 後，第二行讀到的已是新值。",
          fix: "使用 Python 單行 tuple 交換。"
        }
      ],
      basicPractice: {
        question: "寫出反轉兩層小樹 `TreeNode(2, TreeNode(1), TreeNode(3))` 並印出結果。",
        hint: "期望輸出 `[2, 3, 1]`。",
        solution: `print(level_vals(invert_tree(TreeNode(2, TreeNode(1), TreeNode(3)))))`
      },
      advancedChallenge: {
        question: "思考如何用 BFS 佇列迭代版取代遞迴，避免極深樹造成堆疊溢位？",
        hint: "每次 `popleft()` 後交換 `node.left, node.right` 並推入非空子節點。",
        solution: `# 迭代版空間為 O(w)（樹的最大寬度）。`
      }
    },

    "lc-102": {
      id: "lc-102",
      stageId: 303,
      categoryId: "leetcode",
      title: "#102 Binary Tree Level Order Traversal（層序遍歷）",
      enTitle: "Medium | BFS + deque O(n)",
      difficulty: "基礎",
      estTime: "15 分鐘",
      objectives: [
        "掌握 BFS 經典模板：外層 while queue、內層 for _ in range(len(queue))",
        "了解 collections.deque.popleft() 為 O(1)，優於 list.pop(0) 的 O(n)"
      ],
      syntax: `queue = deque([root])
while queue:
    level = []
    for _ in range(len(queue)):
        node = queue.popleft()
        level.append(node.val)
        if node.left: queue.append(node.left)
        if node.right: queue.append(node.right)
    result.append(level)`,
      description: `依層由上到下、由左到右回傳二元樹每層節點值組成的二維串列。

- **複雜度**：時間 \`O(n)\`、空間 \`O(n)\`。`,
      codeSnippet: `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        level_vals = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level_vals.append(node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        result.append(level_vals)
    return result

root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print(level_order(root))`,
      expectedOutput: `[[3], [9, 20], [15, 7]]`,
      lineExplanations: [
        { line: 'for _ in range(len(queue)):', desc: '固定本層節點數量快照，避免將剛加入的下一層混入本層。' },
        { line: 'node = queue.popleft()', desc: 'deque 左端彈出為常數時間 O(1)。' }
      ],
      commonMistakes: [
        {
          error: "使用一般串列 `queue.pop(0)` 處理大型樹",
          why: "每次 `pop(0)` 都需搬移後續所有元素，整體退化為 O(n²)。",
          fix: "BFS 一律使用 `collections.deque`。"
        }
      ],
      basicPractice: {
        question: "修改為「每層反轉」或「由底層到頂層」回傳。",
        hint: "最後使用 `result[::-1]`。",
        solution: `print(level_order(root)[::-1])`
      },
      advancedChallenge: {
        question: "延伸：如何取得每層最右邊的節點（#199 Binary Tree Right Side View）？",
        hint: "取每層 `level_vals[-1]` 即可。",
        solution: `right_view = [lv[-1] for lv in level_order(root)]`
      }
    },

    "lc-200": {
      id: "lc-200",
      stageId: 303,
      categoryId: "leetcode",
      title: "#200 Number of Islands（島嶼數量）",
      enTitle: "Medium | Grid DFS O(m·n)",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "熟練二維網格四方向 DFS 遞迴搜尋與邊界保護",
        "了解先複製二維陣列避免破壞呼叫端原始資料"
      ],
      syntax: `def dfs(r, c):
    if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != "1":
        return
    board[r][c] = "0"
    dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)`,
      description: `給定由 \`'1'\`（陸地）與 \`'0'\`（水）組成的二維網格，計算相連島嶼的總數量。

- **複雜度**：時間 \`O(m · n)\`、空間 \`O(m · n)\`。`,
      codeSnippet: `def num_islands(grid):
    if not grid or not grid[0]:
        return 0
    board = [row[:] for row in grid]
    rows, cols = len(board), len(board[0])

    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != "1":
            return
        board[r][c] = "0"
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "1":
                count += 1
                dfs(r, c)
    return count

sample = [
    ["1", "1", "0", "0", "0"],
    ["1", "1", "0", "0", "0"],
    ["0", "0", "1", "0", "0"],
    ["0", "0", "0", "1", "1"],
]
print(num_islands(sample))`,
      expectedOutput: `3`,
      lineExplanations: [
        { line: 'board = [row[:] for row in grid]', desc: '淺複製每一列，沉島標記時不修改外部傳入的 sample。' },
        { line: 'board[r][c] = "0"', desc: '將已拜訪的陸地淹沒為水，防止無窮來回遞迴。' }
      ],
      commonMistakes: [
        {
          error: "直接寫 `board = grid[:]` 複製二維陣列",
          why: "外層切片只複製列參照，內層列仍共用同一份記憶體。",
          fix: "必須用 `[row[:] for row in grid]` 逐列複製。"
        }
      ],
      basicPractice: {
        question: "測試全為 `'0'` 的 2x2 網格回傳 0。",
        hint: "呼叫 `num_islands([['0', '0'], ['0', '0']])`。",
        solution: `print(num_islands([["0", "0"], ["0", "0"]]))`
      },
      advancedChallenge: {
        question: "延伸：如何計算所有島嶼中的「最大面積」（#695）？",
        hint: "讓 `dfs(r, c)` 回傳 `1 + 四方向 dfs 總和`。",
        solution: `# return 1 + dfs(r+1,c) + dfs(r-1,c) + dfs(r,c+1) + dfs(r,c-1)`
      }
    },

    "lc-733": {
      id: "lc-733",
      stageId: 303,
      categoryId: "leetcode",
      title: "#733 Flood Fill（圖像渲染填色）",
      enTitle: "Easy | Grid BFS + deque O(m·n)",
      difficulty: "基礎",
      estTime: "12 分鐘",
      objectives: [
        "熟練二維網格 BFS 擴散寫法（小畫家油漆桶原理）",
        "避免「新舊顏色相同」引發無窮迴圈"
      ],
      syntax: `origin = result[sr][sc]
if origin == color: return result
queue = deque([(sr, sc)])
result[sr][sc] = color`,
      description: `從像素起點 \`(sr, sc)\` 開始，將上下左右相連且顏色相同的區域全部填上新顏色 \`color\`。

- **複雜度**：時間 \`O(m · n)\`、空間 \`O(m · n)\`。`,
      codeSnippet: `from collections import deque

def flood_fill(image, sr, sc, color):
    result = [row[:] for row in image]
    rows, cols = len(result), len(result[0])
    origin_color = result[sr][sc]
    if origin_color == color:
        return result

    queue = deque([(sr, sc)])
    result[sr][sc] = color
    while queue:
        r, c = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and result[nr][nc] == origin_color:
                result[nr][nc] = color
                queue.append((nr, nc))
    return result

print(flood_fill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2))`,
      expectedOutput: `[[2, 2, 2], [2, 2, 0], [2, 0, 1]]`,
      lineExplanations: [
        { line: 'if origin_color == color: return result', desc: '關鍵防呆：目標色與原色相同時無須擴散，否則會重複入隊陷入無窮迴圈。' },
        { line: 'result[nr][nc] = color', desc: '入隊前立即著色，防止同一格被多個鄰居重複加入佇列。' }
      ],
      commonMistakes: [
        {
          error: "忘記判斷 `origin_color == color`",
          why: "BFS 會不斷把已填過的格子重新加入佇列造成超時。",
          fix: "開始前先檢查若相同則立刻回傳。"
        }
      ],
      basicPractice: {
        question: "測試 `flood_fill([[0, 0], [0, 0]], 0, 0, 0)` 確認不卡死並原樣回傳。",
        hint: "可直接呼叫印出。",
        solution: `print(flood_fill([[0, 0], [0, 0]], 0, 0, 0))`
      },
      advancedChallenge: {
        question: "把 BFS 改寫為 DFS 版本比較程式碼長度。",
        hint: "結構與 #200 島嶼數量幾乎相同。",
        solution: `# 以四方向遞迴替換 while queue 即可。`
      }
    },

    // =========================================================================
    // 進階篇二：Heap / Backtracking（5 題）
    // =========================================================================
    "lc-215": {
      id: "lc-215",
      stageId: 304,
      categoryId: "leetcode",
      title: "#215 Kth Largest Element in an Array（陣列中第 K 大元素）",
      enTitle: "Medium | Min-Heap O(n log k)",
      difficulty: "中階",
      estTime: "12 分鐘",
      objectives: [
        "熟練使用 Python heapq 維護大小為 k 的最小堆積（Min-Heap）",
        "了解為何求「第 K 大」要用「最小堆」而非最大堆"
      ],
      syntax: `min_heap = []
for num in nums:
    if len(min_heap) < k:
        heapq.heappush(min_heap, num)
    elif num > min_heap[0]:
        heapq.heapreplace(min_heap, num)
return min_heap[0]`,
      description: `在不做完整排序的前提下，找出未排序陣列中第 \`k\` 大的元素。

- **核心觀念**：維持一個容量為 \`k\` 的**最小堆**，堆頂永遠是目前看過的「前 k 大元素中最小的那個」，走訪結束堆頂即為第 \`k\` 大。
- **複雜度**：時間 \`O(n log k)\`、空間 \`O(k)\`。`,
      codeSnippet: `import heapq

def find_kth_largest(nums, k):
    min_heap = []
    for num in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, num)
        elif num > min_heap[0]:
            heapq.heapreplace(min_heap, num)
    return min_heap[0]

print(find_kth_largest([3, 2, 1, 5, 6, 4], 2))
print(find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4))`,
      expectedOutput: `5
4`,
      lineExplanations: [
        { line: 'heapq.heapreplace(min_heap, num)', desc: '單步完成 pop 最小元素並 push 新元素，比先 pop 再 push 更有效率。' },
        { line: 'return min_heap[0]', desc: 'min_heap[0] 永遠是目前堆積內的最小值。' }
      ],
      commonMistakes: [
        {
          error: "誤以為 `heapq` 預設是最大堆",
          why: "Python 的 `heapq` 只提供最小堆（Min-Heap）。",
          fix: "求前 k 大直接維持 k 大小最小堆，或存入負數 `-x` 模擬最大堆。"
        }
      ],
      basicPractice: {
        question: "用 `heapq.nlargest(2, [3, 2, 1, 5, 6, 4])[-1]` 驗證同樣得到 5。",
        hint: "取回傳串列的最後一項。",
        solution: `print(heapq.nlargest(2, [3, 2, 1, 5, 6, 4])[-1])`
      },
      advancedChallenge: {
        question: "延伸：當資料量極大且持續串流進入（#703），最小堆有什麼優勢？",
        hint: "記憶體只需維持 `O(k)`，無須存下全部歷史資料。",
        solution: `# 每次新數值來臨時只與 min_heap[0] 比較即可。`
      }
    },

    "lc-347": {
      id: "lc-347",
      stageId: 304,
      categoryId: "leetcode",
      title: "#347 Top K Frequent Elements（前 K 個高頻元素）",
      enTitle: "Medium | Counter + heapq O(n log k)",
      difficulty: "中階",
      estTime: "12 分鐘",
      objectives: [
        "結合 collections.Counter 與 heapq.nlargest 解決頻率 Top K 問題"
      ],
      syntax: `freq = Counter(nums)
return heapq.nlargest(k, freq.keys(), key=freq.get)`,
      description: `給定整數陣列 \`nums\` 與整數 \`k\`，回傳出現頻率最高的前 \`k\` 個元素。

- **複雜度**：時間 \`O(n log k)\`、空間 \`O(n)\`。`,
      codeSnippet: `import heapq
from collections import Counter

def top_k_frequent(nums, k):
    freq = Counter(nums)
    return heapq.nlargest(k, freq.keys(), key=freq.get)

print(sorted(top_k_frequent([1, 1, 1, 2, 2, 3], 2)))`,
      expectedOutput: `[1, 2]`,
      lineExplanations: [
        { line: 'freq = Counter(nums)', desc: '一次遍歷完成所有元素的出現次數統計。' },
        { line: 'heapq.nlargest(k, freq.keys(), key=freq.get)', desc: '依據出現次數選出前 k 個鍵，避免對所有鍵做完整排序。' }
      ],
      commonMistakes: [
        {
          error: "忘記傳入 `key=freq.get`",
          why: "預設會依「數字大小」而非「出現頻率」排序。",
          fix: "明確指定 `key=freq.get`。"
        }
      ],
      basicPractice: {
        question: "改用 `Counter(nums).most_common(k)` 實作並取出鍵。",
        hint: "`[val for val, _ in Counter(nums).most_common(k)]`。",
        solution: `print([val for val, _ in Counter([1, 1, 1, 2, 2, 3]).most_common(2)])`
      },
      advancedChallenge: {
        question: "思考如何用 Bucket Sort（桶排序）將時間降到 `O(n)`？",
        hint: "建立長度 `len(nums) + 1` 的桶陣列，索引代表頻率。",
        solution: `# 由高頻桶往低頻桶收集前 k 個元素即可。`
      }
    },

    "lc-78": {
      id: "lc-78",
      stageId: 304,
      categoryId: "leetcode",
      title: "#78 Subsets（子集／冪集）",
      enTitle: "Medium | Backtracking O(n·2^n)",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "熟練回溯法三部曲：加入選擇 → 遞迴探索 → pop() 撤銷選擇",
        "了解為何必須存入副本 path[:] 而非直接 result.append(path)"
      ],
      syntax: `def backtrack(start):
    result.append(path[:])
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1)
        path.pop()`,
      description: `給定不含重複元素的整數陣列 \`nums\`，回傳該陣列所有可能的子集（含空集合）。

- **複雜度**：時間 \`O(n · 2^n)\`、空間 \`O(n)\`。`,
      codeSnippet: `def subsets(nums):
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result

print(subsets([1, 2, 3]))`,
      expectedOutput: `[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]`,
      lineExplanations: [
        { line: 'result.append(path[:])', desc: '必須複製快照，否則後續 path.pop() 會把已存入的結果清空。' },
        { line: 'backtrack(i + 1)', desc: '只往後選取，避免產生 [1, 2] 與 [2, 1] 這類重複子集。' }
      ],
      commonMistakes: [
        {
          error: "寫成 `result.append(path)`",
          why: "所有子集都指向同一個串列物件，結束後會全部變成 `[[] , [] , ...]`。",
          fix: "改用切片副本 `path[:]`。"
        }
      ],
      basicPractice: {
        question: "計算長度 4 的集合共有幾個子集？",
        hint: "`2 ** 4 = 16`。",
        solution: `print(len(subsets([1, 2, 3, 4])))`
      },
      advancedChallenge: {
        question: "思考若 `nums` 含重複元素（#90 Subsets II），該如何去重？",
        hint: "先排序，在同一層跳過 `i > start and nums[i] == nums[i-1]`。",
        solution: `# if i > start and nums[i] == nums[i - 1]: continue`
      }
    },

    "lc-46": {
      id: "lc-46",
      stageId: 304,
      categoryId: "leetcode",
      title: "#46 Permutations（全排列）",
      enTitle: "Medium | Backtracking O(n·n!)",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "學會以 used 布林陣列追蹤排列中已使用過的元素",
        "對比子集（需 start 指標）與排列（從頭掃描 + used）的差別"
      ],
      syntax: `if len(path) == len(nums):
    result.append(path[:])
    return
for i, num in enumerate(nums):
    if used[i]: continue
    used[i] = True; path.append(num)
    backtrack()
    path.pop(); used[i] = False`,
      description: `給定不含重複數字的陣列 \`nums\`，回傳所有可能的全排列順序。

- **複雜度**：時間 \`O(n · n!)\`、空間 \`O(n)\`。`,
      codeSnippet: `def permute(nums):
    result = []
    used = [False] * len(nums)
    path = []

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i, num in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(num)
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result

print(permute([1, 2, 3]))`,
      expectedOutput: `[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]`,
      lineExplanations: [
        { line: 'used = [False] * len(nums)', desc: '用 O(1) 索引查表判斷該元素是否已放入當前排列。' },
        { line: 'path.pop(); used[i] = False', desc: '撤銷選擇時同步還原 used 標記。' }
      ],
      commonMistakes: [
        {
          error: "忘記把 `used[i]` 設回 `False`",
          why: "該元素在後續分支永遠無法被再次選取，導致漏解。",
          fix: "遞迴返回後成對還原 `path.pop()` 與 `used[i] = False`。"
        }
      ],
      basicPractice: {
        question: "用標準庫 `itertools.permutations([1, 2, 3])` 比對結果數量。",
        hint: "轉成 list 後檢查長度為 6。",
        solution: `import itertools
print(len(list(itertools.permutations([1, 2, 3]))))`
      },
      advancedChallenge: {
        question: "思考如何針對含重複元素的輸入（#47）進行去重剪枝？",
        hint: "先排序，若 `i > 0 and nums[i] == nums[i-1] and not used[i-1]` 則跳過。",
        solution: `# 確保重複元素在同層只按固定順序被選取一次。`
      }
    },

    "lc-39": {
      id: "lc-39",
      stageId: 304,
      categoryId: "leetcode",
      title: "#39 Combination Sum（組合總和）",
      enTitle: "Medium | Backtracking + Pruning",
      difficulty: "中階",
      estTime: "15 分鐘",
      objectives: [
        "學會「排序 + break 剪枝」大幅減少無效遞迴搜尋",
        "區分可重複選取自身（傳入 i）與不可重複（傳入 i + 1）"
      ],
      syntax: `nums = sorted(candidates)
def backtrack(start, remaining):
    if remaining == 0:
        result.append(path[:]); return
    for i in range(start, len(nums)):
        if nums[i] > remaining: break
        path.append(nums[i])
        backtrack(i, remaining - nums[i])
        path.pop()`,
      description: `給定無重複正整數陣列 \`candidates\` 與目標值 \`target\`，元素可**無限次重複選取**，找出所有總和等於 \`target\` 的不重複組合。`,
      codeSnippet: `def combination_sum(candidates, target):
    nums = sorted(candidates)
    result = []
    path = []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(nums)):
            val = nums[i]
            if val > remaining:
                break
            path.append(val)
            backtrack(i, remaining - val)
            path.pop()

    backtrack(0, target)
    return result

print(combination_sum([2, 3, 6, 7], 7))
print(combination_sum([2, 3, 5], 8))`,
      expectedOutput: `[[2, 2, 3], [7]]
[[2, 2, 2, 2], [2, 3, 3], [3, 5]]`,
      lineExplanations: [
        { line: 'if val > remaining: break', desc: '因陣列已排序，目前元素已超過剩餘值時，後方元素必定更大，可直接剪枝中斷。' },
        { line: 'backtrack(i, remaining - val)', desc: '傳入 i（而非 i + 1）允許重複選取同一數字，但不回頭選 i 之前的數字以免排列重複。' }
      ],
      commonMistakes: [
        {
          error: "遞迴時誤傳 `backtrack(0, remaining - val)`",
          why: "會同時產生 `[2, 2, 3]`、`[2, 3, 2]`、`[3, 2, 2]` 等重複組合。",
          fix: "傳入 `i` 維持非遞減選取順序。"
        }
      ],
      basicPractice: {
        question: "測試無解輸入 `combination_sum([2], 1)`。",
        hint: "期望輸出 `[]`。",
        solution: `print(combination_sum([2], 1))`
      },
      advancedChallenge: {
        question: "若每個數字只能使用一次（#40 Combination Sum II），應改哪兩處？",
        hint: "遞迴傳入 `i + 1`，並在同層跳過重複數值。",
        solution: `# if i > start and nums[i] == nums[i-1]: continue
# backtrack(i + 1, remaining - val)`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.LEETCODE_CURRICULUM = LEETCODE_CURRICULUM;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LEETCODE_CURRICULUM;
}
