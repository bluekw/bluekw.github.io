/**
 * 《Python 程式設計：從入門到實踐（第 3 版）》課程資料庫 — 下冊（CH12 ～ CH20 + 附錄 A～E）
 * 參考原書 Eric Matthes（第 3 版）第二部分「實作專案」與附錄
 * 包含 3 個階段（stageId: 203 ~ 205）、共 10 個單元。
 */

const PCC3E_PART2 = {
  stages: [
    {
      id: 203,
      categoryId: "pcc3e",
      shortLabel: "專案1遊戲",
      badgeClass: "stage-3",
      title: "專案 1：《外星人入侵》Pygame 2D 遊戲 (CH12–CH14)",
      enTitle: "Project 1: Alien Invasion (Pygame)",
      description: "從零打造經典街機射擊遊戲：涵蓋第 3 版新增 FPS 幀率控制、Sprite 精靈編組、外星艦隊巡航碰撞、Play 按鈕、難度遞增與完整記分板。",
      lessonIds: ["pcc-ch12", "pcc-ch13", "pcc-ch14"]
    },
    {
      id: 204,
      categoryId: "pcc3e",
      shortLabel: "專案2視覺化",
      badgeClass: "stage-4",
      title: "專案 2：資料視覺化與 API 串接 (CH15–CH17)",
      enTitle: "Project 2: Data Visualization & Web APIs",
      description: "使用 Matplotlib 與第 3 版重點 Plotly Express 繪製隨機漫步、擲骰機率分佈、CSV 氣象溫差、GeoJSON 全球地震圖與 GitHub/Hacker News 即時 API 圖表。",
      lessonIds: ["pcc-ch15", "pcc-ch16", "pcc-ch17"]
    },
    {
      id: 205,
      categoryId: "pcc3e",
      shortLabel: "專案3網站",
      badgeClass: "stage-5",
      title: "專案 3：Django Web 開發、雲端部署與附錄 (CH18–CH20 + 附錄)",
      enTitle: "Project 3: Django Web App, Deployment & Appendices",
      description: "從虛擬環境打造《學習筆記》全端網站：ORM 模型、表單安全與越權防護、django-bootstrap5 響應式介面、Platform.sh 上線部署與附錄 A～E 實戰速查。",
      lessonIds: ["pcc-ch18", "pcc-ch19", "pcc-ch20", "pcc-app"]
    }
  ],

  lessons: {
    "pcc-ch12": {
      id: "pcc-ch12",
      stageId: 203,
      categoryId: "pcc3e",
      title: "第 12 章：武裝飛船（Pygame 初始化與射擊）",
      enTitle: "Chapter 12: A Ship That Fires Bullets",
      difficulty: "中階",
      estTime: "30 分鐘",
      runMode: "local-gui",
      objectives: [
        "安裝 Pygame 並規劃多檔案專案（`alien_invasion.py`, `settings.py`, `ship.py`, `bullet.py`）",
        "掌握遊戲主迴圈與第 3 版新增的 `pygame.time.Clock().tick(60)` 幀率控制",
        "利用 `KEYDOWN`/`KEYUP` 旗標、浮點數座標 `self.x` 與邊界檢查實現流暢移動",
        "使用 `Sprite` 與 `Group` 管理子彈並在飛出螢幕後以 `bullets.copy()` 回收記憶體"
      ],
      syntax: `# [Windows CMD / PowerShell] 安裝 Pygame
python -m pip install --user pygame

# 主迴圈標準結構（鎖定 60 FPS）
while True:
    self._check_events()
    self.ship.update()
    self._update_bullets()
    self._update_screen()
    self.clock.tick(60)`,
      description: `本章奠定 2D 遊戲引擎基礎架構：

1. **為什麼要存浮點數 \`self.x\`？**：Pygame 的 \`rect.x\` 只接受整數，直接加上 \`1.5\` 速度會被截斷；先累加至 \`self.x\` 再同步回 \`self.rect.x\` 即可精細調速。
2. **左右移動用兩個獨立 \`if\`**：避免同時按住左右鍵時偏袒某一方向。
3. **子彈記憶體清理**：不可在 \`for\` 迴圈中直接刪除原 \`Group\` 元素，須遍歷 \`self.bullets.copy()\` 並在 \`bullet.rect.bottom <= 0\` 時移除。`,
      codeSnippet: `# bullet.py：繼承 pygame.sprite.Sprite 的子彈類別
import pygame
from pygame.sprite import Sprite

class Bullet(Sprite):
    """管理飛船發射的子彈"""
    def __init__(self, ai_game):
        super().__init__()
        self.screen = ai_game.screen
        self.settings = ai_game.settings
        self.color = self.settings.bullet_color

        # 先在 (0, 0) 建立矩形，再對齊飛船頂部中央
        self.rect = pygame.Rect(0, 0, self.settings.bullet_width, self.settings.bullet_height)
        self.rect.midtop = ai_game.ship.rect.midtop
        self.y = float(self.rect.y)

    def update(self):
        self.y -= self.settings.bullet_speed
        self.rect.y = self.y

    def draw_bullet(self):
        pygame.draw.rect(self.screen, self.color, self.rect)`,
      expectedOutput: `[本機 Pygame 視窗執行結果]
1. 開啟 1200x800 遊戲視窗，底部中央顯示飛船。
2. 按住左／右方向鍵平滑移動且不超出螢幕邊界；按空白鍵發射子彈（上限 3 發），飛出頂端自動清除；按 Q 鍵安全退出。`,
      lineExplanations: [
        { line: 'self.rect.midtop = ai_game.ship.rect.midtop', desc: '利用 Pygame Rect 對齊屬性，讓子彈精準從飛船正上方射出。' },
        { line: 'self.y -= self.settings.bullet_speed', desc: 'Pygame 座標原點在左上角，向上飛行因此 y 值遞減。' }
      ],
      commonMistakes: [
        {
          error: "在主迴圈中忘記呼叫 `self.clock.tick(60)`",
          why: "不同效能電腦的迴圈轉速不同，導致遊戲在高速電腦上飛船快到無法控制。",
          fix: "在 `__init__` 建立 `self.clock = pygame.time.Clock()` 並於迴圈末尾呼叫 `tick(60)`。"
        }
      ],
      basicPractice: {
        question: "在 `_check_keydown_events()` 加入按 `Q` 鍵呼叫 `sys.exit()`，為全螢幕模式預留安全退路。",
        hint: "檢查 `elif event.key == pygame.K_q:`。",
        solution: `elif event.key == pygame.K_q:
    sys.exit()`
      },
      advancedChallenge: {
        question: "思考如何改造成《橫向射擊》（練習 12.6）：飛船放左側、上下移動、子彈向右飛。",
        hint: "改用 `midleft`、`K_UP`/`K_DOWN`、子彈 `self.x += speed` 並檢查 `rect.left >= screen_rect.right`。",
        solution: `# 子彈超出右邊界時清理
for bullet in self.bullets.copy():
    if bullet.rect.left >= self.screen_rect.right:
        self.bullets.remove(bullet)`
      }
    },

    "pcc-ch13": {
      id: "pcc-ch13",
      stageId: 203,
      categoryId: "pcc3e",
      title: "第 13 章：外星人來襲（艦隊與碰撞偵測）",
      enTitle: "Chapter 13: Aliens!",
      difficulty: "中階",
      estTime: "30 分鐘",
      runMode: "local-gui",
      objectives: [
        "運用第 3 版簡化的巢狀 `while` 迴圈動態排版多行外星艦隊",
        "實作艦隊左右巡航、觸邊偵測（`check_edges()`）與全體下移換向（`fleet_direction *= -1`）",
        "區分並運用 `groupcollide()`（多對多）與 `spritecollideany()`（一對多）碰撞偵測",
        "建立 `GameStats` 與 `game_active` 狀態旗標處理飛船被撞、觸底與遊戲結束"
      ],
      syntax: `# 1. 子彈與外星人多對多碰撞（True, True 表示同歸於盡）
collisions = pygame.sprite.groupcollide(self.bullets, self.aliens, True, True)

# 2. 外星人與單一飛船一對多碰撞
if pygame.sprite.spritecollideany(self.ship, self.aliens):
    self._ship_hit()`,
      description: `本章讓遊戲具備完整敵軍挑戰與勝負結束機制：

1. **方向乘法巧思**：用 \`1\`（向右）與 \`-1\`（向左）取代字串判斷，觸邊換向只需一行 \`fleet_direction *= -1\`，且觸邊檢查找到第一個就立刻 \`break\`。
2. **快速測試技巧**：驗證艦隊全滅重生時，可暫時將 \`bullet_width\` 設為 \`300\` 且 \`dokill1=False\`（穿透雷射），測完記得還原。
3. **非活動狀態主迴圈**：\`game_active\` 為 \`False\` 時仍持續監聽退出事件與重繪畫面，只暫停物件更新。`,
      codeSnippet: `# alien_invasion.py 節錄：動態建立多行外星艦隊（第 3 版簡化寫法）
def _create_fleet(self):
    """建立多行外星艦隊，底部預留 3 個外星人高度空間給飛船"""
    alien = Alien(self)
    alien_width, alien_height = alien.rect.size

    current_x, current_y = alien_width, alien_height
    while current_y < (self.settings.screen_height - 3 * alien_height):
        while current_x < (self.settings.screen_width - 2 * alien_width):
            self._create_alien(current_x, current_y)
            current_x += 2 * alien_width
        current_x = alien_width
        current_y += 2 * alien_height`,
      expectedOutput: `[本機 Pygame 視窗執行結果]
1. 螢幕上方自動填滿整齊的多行外星艦隊，左右巡航並在觸碰左右邊緣時下移換向。
2. 子彈擊中外星人會同時消失；全滅後自動清空子彈並生成下一波艦隊。
3. 外星人撞到飛船或觸底時扣除生命並短暫暫停，歸零後停止遊戲。`,
      lineExplanations: [
        { line: 'alien_width, alien_height = alien.rect.size', desc: '一次解包取得圖片寬高，方便計算留白間距。' },
        { line: 'current_x += 2 * alien_width', desc: '每隻外星人水平間隔一個自身寬度。' }
      ],
      commonMistakes: [
        {
          error: "觸邊迴圈漏寫 `break` 導致艦隊卡在邊緣抖動",
          why: "同一列若有多隻外星人同時觸邊，會重複執行多次下移與反轉方向。",
          fix: "呼叫 `_change_fleet_direction()` 後立即 `break` 跳出迴圈。"
        }
      ],
      basicPractice: {
        question: "寫出檢查是否有外星人抵達螢幕底部的 `_check_aliens_bottom(self)` 方法。",
        hint: "檢查 `if alien.rect.bottom >= self.settings.screen_height:`，成立就呼叫 `_ship_hit()` 並 `break`。",
        solution: `def _check_aliens_bottom(self):
    for alien in self.aliens.sprites():
        if alien.rect.bottom >= self.settings.screen_height:
            self._ship_hit()
            break`
      },
      advancedChallenge: {
        question: "如何將子彈改成可一次貫穿整列外星人的「超級雷射砲」？",
        hint: "調整 `groupcollide()` 的第三個引數 `dokill1`。",
        solution: `collisions = pygame.sprite.groupcollide(self.bullets, self.aliens, False, True)`
      }
    },

    "pcc-ch14": {
      id: "pcc-ch14",
      stageId: 203,
      categoryId: "pcc3e",
      title: "第 14 章：計分系統、按鈕與難度遞增",
      enTitle: "Chapter 14: Scoring",
      difficulty: "中階",
      estTime: "30 分鐘",
      runMode: "local-gui",
      objectives: [
        "建立自訂 `Button` 類別，掌握 `font.render()` 文字轉圖像與 `rect.collidepoint()` 滑鼠點擊偵測",
        "防止點擊隱藏 Play 按鈕誤觸，並在遊玩時隱藏滑鼠游標",
        "將 `Settings` 拆分為靜態設定與動態難度設定（速度與分數隨等級遞增）",
        "實作 `Scoreboard` 四象限顯示：千分位當前得分、最高分、等級與左上角剩餘飛船圖示"
      ],
      syntax: `# 得分四捨五入到十位並加千分位逗號
rounded_score = round(self.stats.score, -1)
score_str = f"{rounded_score:,}"

# 避免同幀多殺漏分：乘以該子彈擊中的外星人數量
if collisions:
    for aliens in collisions.values():
        self.stats.score += self.settings.alien_points * len(aliens)`,
      description: `本章將遊戲打磨成可重複遊玩的完整作品：

1. **避免誤觸與重置**：點下 Play 按鈕必須同時滿足 \`button_clicked and not self.game_active\`，並重置動態速度、統計分數、等級與剩餘飛船圖示，同時呼叫 \`pygame.mouse.set_visible(False)\`。
2. **跨局保留最高分**：\`self.high_score = 0\` 放在 \`GameStats.__init__()\` 而非 \`reset_stats()\`；延伸可結合第 10 章 JSON 寫入磁碟永久保存。
3. **圖像化生命值**：讓 \`Ship\` 繼承 \`Sprite\`，在記分板中建立 \`self.ships = Group()\` 並排繪製於螢幕左上角。`,
      codeSnippet: `# scoreboard.py 節錄：格式化分數並渲染成 Pygame 圖像
import pygame.font

class ScoreboardDemo:
    def __init__(self, screen, settings, stats):
        self.screen = screen
        self.screen_rect = screen.get_rect()
        self.settings = settings
        self.stats = stats
        self.text_color = (30, 30, 30)
        self.font = pygame.font.SysFont(None, 48)

    def prep_score(self):
        """將當前得分四捨五入至 10 的倍數並加千分位逗號"""
        rounded_score = round(self.stats.score, -1)
        score_str = f"{rounded_score:,}"
        self.score_image = self.font.render(
            score_str, True, self.text_color, self.settings.bg_color
        )
        self.score_rect = self.score_image.get_rect()
        self.score_rect.right = self.screen_rect.right - 20
        self.score_rect.top = 20`,
      expectedOutput: `[本機 Pygame 視窗執行結果]
1. 啟動顯示綠色 Play 按鈕；點擊後游標隱藏、開始遊戲。
2. 螢幕右上角即時更新千分位得分與等級、頂部中央顯示最高分、左上角以小飛船圖示顯示剩餘生命。
3. 每消滅一波艦隊自動升級並加速，單隻外星人分數同步提升。`,
      lineExplanations: [
        { line: 'rounded_score = round(self.stats.score, -1)', desc: '負數小數位數 -1 會將整數四捨五入到最近的 10 的倍數。' },
        { line: 'self.score_rect.right = self.screen_rect.right - 20', desc: '錨定右邊界，讓分數增加變寬時自動向左延伸不超出畫面。' }
      ],
      commonMistakes: [
        {
          error: "直接寫 `self.stats.score += self.settings.alien_points` 而未乘 `len(aliens)`",
          why: "若單顆寬子彈同時擊中兩隻外星人，只會加一次分導致漏算。",
          fix: "遍歷 `collisions.values()` 並乘以 `len(aliens)`。"
        }
      ],
      basicPractice: {
        question: "寫出 `check_high_score(self)` 方法：若當前分數大於最高分則更新並重繪最高分圖像。",
        hint: "比較 `self.stats.score > self.stats.high_score`。",
        solution: `def check_high_score(self):
    if self.stats.score > self.stats.high_score:
        self.stats.high_score = self.stats.score
        self.prep_high_score()`
      },
      advancedChallenge: {
        question: "結合第 10 章 `pathlib` + `json`，設計離開遊戲前將最高分寫入 `high_score.json` 的函式。",
        hint: "`Path('high_score.json').write_text(json.dumps(high_score), encoding='utf-8')`。",
        solution: `from pathlib import Path
import json
def save_high_score(score):
    Path("high_score.json").write_text(json.dumps(score), encoding="utf-8")`
      }
    },

    "pcc-ch15": {
      id: "pcc-ch15",
      stageId: 204,
      categoryId: "pcc3e",
      title: "第 15 章：生成資料（Matplotlib 與 Plotly Express）",
      enTitle: "Chapter 15: Generating Data",
      difficulty: "中階",
      estTime: "30 分鐘",
      runMode: "local-env",
      objectives: [
        "安裝並使用 Matplotlib 繪製折線圖、散點圖、漸層色票（Colormap）與 `savefig()` 存檔",
        "實作 50,000 點隨機漫步（`RandomWalk`），設定等比例座標、起終點標記與隱藏座標軸",
        "掌握第 3 版重大更新：使用 **Plotly Express (`px.bar`) + pandas** 建立瀏覽器互動直方圖",
        "模擬同時擲兩顆不同面數骰子（D6 + D10）50,000 次並匯出獨立 HTML 圖表"
      ],
      syntax: `# [Windows CMD / PowerShell] 安裝視覺化套件
python -m pip install --user matplotlib plotly pandas

# Matplotlib 物件導向標準起手式
fig, ax = plt.subplots()
ax.scatter(x_values, y_values, c=y_values, cmap=plt.cm.Blues, s=10)
ax.ticklabel_format(style='plain')  # 關閉科學記號`,
      description: `本章建立兩大 Python 視覺化工具鏈的實戰能力：

1. **Matplotlib 校正 X 軸陷阱**：若只傳入 \`ax.plot(squares)\`，預設 X 軸從 0 開始導致數值錯位；務必同時傳入 \`ax.plot(x_values, y_values)\`。
2. **隨機漫步視覺強化**：使用 \`ax.set_aspect('equal')\` 避免圖形拉伸，並用 \`c=range(rw.num_points)\` 漸層表現時間軌跡。
3. **Plotly Express（第 3 版核心）**：極簡幾行程式碼即可在瀏覽器產生響應式縮放、支援滑鼠懸停互動的 HTML 圖表。`,
      codeSnippet: `# dice_visual_d6d10.py（第 3 版 Plotly Express 範例）
from random import randint
import plotly.express as px

class Die:
    def __init__(self, num_sides=6):
        self.num_sides = num_sides
    def roll(self):
        return randint(1, self.num_sides)

die_1, die_2 = Die(6), Die(10)
results = [die_1.roll() + die_2.roll() for _ in range(50_000)]

poss_results = range(2, die_1.num_sides + die_2.num_sides + 1)
frequencies = [results.count(v) for v in poss_results]

fig = px.bar(
    x=poss_results,
    y=frequencies,
    title="Results of Rolling a D6 and a D10 50,000 Times",
    labels={"x": "Result", "y": "Frequency of Result"},
)
fig.update_layout(xaxis_dtick=1)
fig.write_html("dice_visual_d6d10.html")`,
      expectedOutput: `[本機執行結果]
1. 模擬 D6 + D10 擲骰 50,000 次，產生梯形機率分佈（7~11 點出現頻率最高且相近）。
2. 自動輸出可於瀏覽器開啟的互動式直方圖檔案 dice_visual_d6d10.html，X 軸每個點數皆有刻度標籤。`,
      lineExplanations: [
        { line: 'fig.update_layout(xaxis_dtick=1)', desc: '強制 X 軸每隔 1 個單位顯示刻度，讓所有長條都有標籤。' },
        { line: 'fig.write_html("dice_visual_d6d10.html")', desc: '將互動式圖表匯出為獨立網頁檔，方便分享或嵌入報告。' }
      ],
      commonMistakes: [
        {
          error: "新版 Matplotlib 使用 `plt.style.use('seaborn')` 跳出棄用警告或找不到樣式",
          why: "Matplotlib 3.6+ 將內建 seaborn 樣式改名為 `seaborn-v0_8`。",
          fix: "改用 `plt.style.use('seaborn-v0_8')`。"
        }
      ],
      basicPractice: {
        question: "用 Matplotlib 繪製前 5,000 個正整數的立方散點圖，並套用 `plt.cm.Reds` 漸層色票。",
        hint: "`y_values = [x**3 for x in range(1, 5001)]` 搭配 `c=y_values, cmap=plt.cm.Reds`。",
        solution: `import matplotlib.pyplot as plt
x = range(1, 5001)
y = [v ** 3 for v in x]
fig, ax = plt.subplots()
ax.scatter(x, y, c=y, cmap=plt.cm.Reds, s=5)
plt.show()`
      },
      advancedChallenge: {
        question: "重構 `RandomWalk.fill_walk()`，把計算單軸位移的重複邏輯抽成獨立方法 `get_step(self)`。",
        hint: "`direction = choice([1, -1])`、`distance = choice([0, 1, 2, 3, 4])` 回傳乘積。",
        solution: `def get_step(self):
    return choice([1, -1]) * choice([0, 1, 2, 3, 4])`
      }
    },

    "pcc-ch16": {
      id: "pcc-ch16",
      stageId: 204,
      categoryId: "pcc3e",
      title: "第 16 章：下載資料（CSV 氣象與 GeoJSON 地震圖）",
      enTitle: "Chapter 16: Downloading Data",
      difficulty: "中階",
      estTime: "30 分鐘",
      runMode: "local-env",
      objectives: [
        "使用 `pathlib` + `csv.reader()` 解析真實氣象 CSV 檔案並以 `enumerate()` 定位欄位",
        "使用 `datetime.strptime()` 轉換日期、繪製高低溫雙系列與 `fill_between()` 溫差填色",
        "面對真實世界缺漏值（空字串）以 `try-except-else` 容錯跳過異常列",
        "解析巢狀 **GeoJSON** 地震檔，結合 `pandas.DataFrame` 與 Plotly 繪製全球地震散點圖"
      ],
      syntax: `# 解析 CSV 標頭與自動尋找欄位索引
reader = csv.reader(lines)
header_row = next(reader)
tmax_idx = header_row.index("TMAX")

# 解析日期與雙曲線之間填色
current_date = datetime.strptime(row[2], "%Y-%m-%d")
ax.fill_between(dates, highs, lows, facecolor="blue", alpha=0.1)`,
      description: `處理真實世界外部資料集必備的三大實務技巧：

1. **缺漏值防禦**：死亡谷氣象 CSV 中某天高溫為空字串 \`''\`，直接 \`int()\` 會拋出 \`ValueError\`，務必包進 \`try-except-else\`。
2. **GeoJSON 座標順序注意**：GeoJSON 採 \`(經度 lon, 緯度 lat)\`（對應數學 \`x, y\`），與日常口語「先緯度後經度」相反。
3. **Windows 編碼避坑**：讀取 30 天地震檔（含特殊地名）務必明確指定 \`encoding='utf-8'\`。`,
      codeSnippet: `# eq_world_map.py：GeoJSON + Pandas + Plotly 全球地震視覺化
from pathlib import Path
import json
import pandas as pd
import plotly.express as px

path = Path("eq_data/eq_data_30_day_m1.geojson")
all_eq_data = json.loads(path.read_text(encoding="utf-8"))
all_eq_dicts = all_eq_data["features"]

mags, titles, lons, lats = [], [], [], []
for eq in all_eq_dicts:
    mags.append(eq["properties"]["mag"])
    titles.append(eq["properties"]["title"])
    lons.append(eq["geometry"]["coordinates"][0])
    lats.append(eq["geometry"]["coordinates"][1])

data = pd.DataFrame(zip(lons, lats, titles, mags), columns=["經度", "緯度", "位置", "震級"])
fig = px.scatter(
    data, x="經度", y="緯度", range_x=[-200, 200], range_y=[-90, 90],
    title=all_eq_data["metadata"]["title"],
    size="震級", size_max=10, color="震級", hover_name="位置",
)
fig.write_html("global_earthquakes.html")`,
      expectedOutput: `[本機執行結果]
1. 解析 30 天全球地震 GeoJSON 並以縮放大小與漸層顏色標示地震規模。
2. 輸出 global_earthquakes.html，滑鼠移至各點即顯示震級與地點，呈現清晰的全球板塊邊界分佈。`,
      lineExplanations: [
        { line: 'lons.append(eq["geometry"]["coordinates"][0])', desc: 'GeoJSON 的 coordinates[0] 為經度，coordinates[1] 為緯度。' },
        { line: 'title=all_eq_data["metadata"]["title"]', desc: '自動從 GeoJSON metadata 擷取標題，不寫死字串。' }
      ],
      commonMistakes: [
        {
          error: "不同測站 CSV 欄位順序不同，硬寫死 `row[4]` 取錯欄位",
          why: "錫特卡與死亡谷 CSV 的 `TMAX` 分別在不同索引位置。",
          fix: "改用 `header_row.index('TMAX')` 動態取得欄位索引。"
        }
      ],
      basicPractice: {
        question: "使用 `datetime.strptime()` 將 `'2026-12-24'` 轉成日期物件並印出年份與月份。",
        hint: "格式字串為 `'%Y-%m-%d'`。",
        solution: `from datetime import datetime
dt = datetime.strptime("2026-12-24", "%Y-%m-%d")
print(dt.year, dt.month)`
      },
      advancedChallenge: {
        question: "將壓縮成單行的 JSON 檔重新排版為 4 格縮排的可讀版本寫出，方便肉眼探索鍵值結構。",
        hint: "使用 `json.dumps(data, indent=4)`。",
        solution: `readable = json.dumps(all_eq_data, indent=4)
Path("readable.geojson").write_text(readable, encoding="utf-8")`
      }
    },

    "pcc-ch17": {
      id: "pcc-ch17",
      stageId: 204,
      categoryId: "pcc3e",
      title: "第 17 章：使用 API（Requests 串接 GitHub 與 HN）",
      enTitle: "Chapter 17: Working with APIs",
      difficulty: "中階",
      estTime: "25 分鐘",
      runMode: "local-env",
      objectives: [
        "安裝並使用 `requests.get()` 呼叫 Web API、檢查 `status_code == 200` 與解析 `r.json()`",
        "了解 API 速率限制（Rate Limit）監控與查詢篩選條件（`stars:>10000`）",
        "在 Plotly 長條圖嵌入 HTML 超連結（`<a href>`）與換行懸停提示（`<br />`）",
        "串接 Hacker News 兩階段 API，以 `itemgetter` 排序並用 `try-except KeyError` 防錯"
      ],
      syntax: `# [Windows CMD / PowerShell] 安裝 requests
python -m pip install --user requests

# 呼叫 GitHub API v3
headers = {"Accept": "application/vnd.github.v3+json"}
r = requests.get(url, headers=headers)
response_dict = r.json()`,
      description: `透過 API 自動向外部服務擷取最新即時資料，無須手動下載檔案：

1. **GitHub 速率限制**：未登入每分鐘搜尋上限 10 次，可呼叫 \`https://api.github.com/rate_limit\` 查看剩餘額度。
2. **Plotly 進階客製**：\`update_layout()\` 控制字體與版面；\`update_traces(marker_color='SteelBlue', marker_opacity=0.6)\` 控制資料條外觀；且文字欄位直接支援 HTML 標籤！
3. **防禦殘缺資料**：Hacker News 的官方招聘貼文禁止留言（無 \`descendants\` 鍵），抓取時須包進 \`try-except KeyError\`。`,
      codeSnippet: `# python_repos_visual.py：GitHub 最受歡迎 Python 專案互動圖表
import requests
import plotly.express as px

url = "https://api.github.com/search/repositories?q=language:python+sort:stars+stars:>10000"
headers = {"Accept": "application/vnd.github.v3+json"}
r = requests.get(url, headers=headers)
repo_dicts = r.json()["items"]

repo_links, stars, hover_texts = [], [], []
for repo in repo_dicts:
    repo_links.append(f"<a href='{repo['html_url']}'>{repo['name']}</a>")
    stars.append(repo["stargazers_count"])
    hover_texts.append(f"{repo['owner']['login']}<br />{repo['description']}")

fig = px.bar(
    x=repo_links, y=stars,
    title="Most-Starred Python Projects on GitHub",
    labels={"x": "Repository", "y": "Stars"},
    hover_name=hover_texts,
)
fig.update_layout(title_font_size=28, xaxis_title_font_size=20, yaxis_title_font_size=20)
fig.update_traces(marker_color="SteelBlue", marker_opacity=0.6)
fig.show()`,
      expectedOutput: `[本機聯網執行結果]
1. 呼叫 GitHub Search API（HTTP 200）取得前 30 個高星 Python 專案。
2. 瀏覽器開啟互動長條圖：點擊 X 軸專案名稱可直接跳轉至 GitHub 專案首頁，懸停顯示作者與簡介。`,
      lineExplanations: [
        { line: 'f"<a href=\'{repo[\'html_url\']}\'>{repo[\'name\']}</a>"', desc: '利用 Plotly 支援 HTML 標籤特性，讓 X 軸刻度變成可點擊超連結。' },
        { line: 'fig.update_traces(marker_color="SteelBlue", marker_opacity=0.6)', desc: '調整所有長條圖標記的 CSS 顏色與半透明度。' }
      ],
      commonMistakes: [
        {
          error: "查詢條件太寬鬆導致 `incomplete_results: true`",
          why: "GitHub 對單次搜尋設有時間上限，母體太大會提早截斷回傳。",
          fix: "加上合理過濾條件（如 `+stars:>10000`）縮小搜尋集合。"
        }
      ],
      basicPractice: {
        question: "修改查詢 URL，改為搜尋 GitHub 上星數超過 10,000 的 Rust 專案。",
        hint: "將 `language:python` 改為 `language:rust`。",
        solution: `url = "https://api.github.com/search/repositories?q=language:rust+sort:stars+stars:>10000"`
      },
      advancedChallenge: {
        question: "使用 `operator.itemgetter('comments')` 將文章字典串列依留言數由高到低排序。",
        hint: "傳入 `key=itemgetter('comments'), reverse=True`。",
        solution: `from operator import itemgetter
items = [{"title": "A", "comments": 12}, {"title": "B", "comments": 85}]
print(sorted(items, key=itemgetter("comments"), reverse=True))`
      }
    },

    "pcc-ch18": {
      id: "pcc-ch18",
      stageId: 205,
      categoryId: "pcc3e",
      title: "第 18 章：Django 入門（虛擬環境、ORM 與模板繼承）",
      enTitle: "Chapter 18: Getting Started with Django",
      difficulty: "進階",
      estTime: "35 分鐘",
      runMode: "local-env",
      objectives: [
        "建立並啟用專案專屬 Python 虛擬環境（`venv`），隔離套件依賴",
        "初始化 Django 專案（注意末尾句點 `.`）、執行資料庫遷移與後台管理系統",
        "定義一對多資料模型（`Topic` 與帶 `ForeignKey` 級聯刪除的 `Entry`）並用 Django Shell 測試查詢",
        "掌握 Django 網頁開發三步驟：URL 路由 → 視圖函式 → HTML 模板繼承（`base.html`）"
      ],
      syntax: `# [Windows PowerShell] 建立並啟用虛擬環境
python -m venv ll_env
.\ll_env\Scripts\Activate.ps1

# [Ubuntu / WSL / macOS] 建立並啟用虛擬環境
python3 -m venv ll_env
source ll_env/bin/activate

# 初始化專案、遷移與啟動伺服器（虛擬環境內各系統通用）
pip install django
django-admin startproject ll_project .
python manage.py makemigrations learning_logs
python manage.py migrate
python manage.py runserver`,
      description: `Django 是「電池內附」的全端 Python Web 框架，開發流程高度結構化：

1. **修改模型標準三步驟**：編輯 \`models.py\` → 執行 \`makemigrations <app>\` → 執行 \`migrate\`。
2. **外鍵反向查詢**：\`Entry\` 透過 \`ForeignKey\` 連到 \`Topic\`，在視圖或 Django Shell 可用 \`topic.entry_set.order_by('-date_added')\` 由新到舊取出所有條目。
3. **模板繼承（DRY 原則）**：把共用導覽列放在 \`base.html\`，子模板以 \`{% extends %}\` 繼承並覆寫 \`{% block content %}\`，大幅降低維護成本。`,
      codeSnippet: `# learning_logs/models.py：定義主題與條目多對一模型
from django.db import models

class Topic(models.Model):
    """使用者學習的主題"""
    text = models.CharField(max_length=200)
    date_added = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.text

class Entry(models.Model):
    """某主題下的具體學習條目"""
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE)
    text = models.TextField()
    date_added = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "entries"

    def __str__(self):
        return f"{self.text[:50]}..." if len(self.text) > 50 else self.text`,
      expectedOutput: `[本機 Django 伺服器執行結果]
1. 執行 makemigrations 與 migrate 建立 SQLite 資料表。
2. 啟動 runserver 後，訪問 http://127.0.0.1:8000/ 可瀏覽首頁、所有主題清單 (/topics/) 與特定主題條目頁 (/topics/1/)。`,
      lineExplanations: [
        { line: 'topic = models.ForeignKey(Topic, on_delete=models.CASCADE)', desc: '建立資料庫外鍵關聯，刪除主題時自動級聯刪除旗下所有條目。' },
        { line: 'verbose_name_plural = "entries"', desc: '設定後台複數顯示名稱，避免 Django 自動拼成錯誤的 Entrys。' }
      ],
      commonMistakes: [
        {
          error: "執行 `django-admin startproject ll_project` 時漏打最後的句點 `.`",
          why: "會多套一層同名目錄，導致第 20 章部署設定路徑錯位。",
          fix: "務必加上尾隨句點：`django-admin startproject ll_project .`。"
        }
      ],
      basicPractice: {
        question: "寫出在 Django 模板中使用過濾器顯示日期與保留換行的語法。",
        hint: "使用豎線 `|` 串接 `date` 與 `linebreaks` 過濾器。",
        solution: `{{ entry.date_added|date:'M d, Y H:i' }}
{{ entry.text|linebreaks }}`
      },
      advancedChallenge: {
        question: "在 `urls.py` 定義動態路由，捕獲整數 `topic_id` 並交給 `views.topic` 處理。",
        hint: "使用 `<int:topic_id>` 路徑轉換器。",
        solution: `path("topics/<int:topic_id>/", views.topic, name="topic")`
      }
    },

    "pcc-ch19": {
      id: "pcc-ch19",
      stageId: 205,
      categoryId: "pcc3e",
      title: "第 19 章：使用者帳戶、表單與越權防護",
      enTitle: "Chapter 19: User Accounts & Security",
      difficulty: "進階",
      estTime: "35 分鐘",
      runMode: "local-env",
      objectives: [
        "使用 `ModelForm` 實作新增主題、新增條目（`commit=False`）與編輯條目（`instance=entry`）",
        "整合 Django 內建身份驗證實作登入、POST 登出與自動登入註冊（`UserCreationForm`）",
        "使用 `@login_required` 與 `LOGIN_URL` 限制未登入存取",
        "將資料關聯至 `owner` 外鍵並以 `filter()` 與 `Http404` 杜絕水平越權（IDOR）漏洞"
      ],
      syntax: `# 1. 登入保護裝飾器
@login_required
def topics(request):
    topics = Topic.objects.filter(owner=request.user).order_by("date_added")

# 2. 所有者驗證（防止他人竄改 URL ID 存取別人筆記）
if topic.owner != request.user:
    raise Http404`,
      description: `本章將網站升級為多使用者安全應用：

1. **CSRF 與 POST 登出**：所有 POST 表單必加 \`{% csrf_token %}\`；第 3 版更將登出改為 POST 表單按鈕，防止惡意連結強制登出使用者。
2. **\`form.save(commit=False)\`**：當表單缺少 \`owner\` 或 \`topic\` 等由後端決定的欄位時，先暫不寫入資料庫，補齊關聯屬性後再呼叫 \`.save()\`。
3. **兩層資安防線**：第一層 \`@login_required\` 擋掉未登入訪客；第二層 \`check_topic_owner()\` 在 \`topic\`、\`new_entry\`、\`edit_entry\` 皆驗證所有權，不符直接 \`raise Http404\`。`,
      codeSnippet: `# learning_logs/views.py 節錄：安全的新增主題與編輯條目視圖
from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.http import Http404
from .models import Topic, Entry
from .forms import TopicForm, EntryForm

def check_topic_owner(topic, user):
    """確認資源歸屬目前登入使用者，否則回傳 404"""
    if topic.owner != user:
        raise Http404

@login_required
def new_topic(request):
    if request.method != "POST":
        form = TopicForm()
    else:
        form = TopicForm(data=request.POST)
        if form.is_valid():
            new_item = form.save(commit=False)
            new_item.owner = request.user
            new_item.save()
            return redirect("learning_logs:topics")
    return render(request, "learning_logs/new_topic.html", {"form": form})`,
      expectedOutput: `[本機 Django 伺服器執行結果]
1. 未登入訪問 /topics/ 會自動導向 /accounts/login/。
2. 註冊新帳號後自動登入，僅能看到並編輯自己建立的主題與條目。
3. 嘗試手動修改網址存取他人主題 ID 時，系統立即回傳 404 Page Not Found。`,
      lineExplanations: [
        { line: 'new_item = form.save(commit=False)', desc: '建立模型物件但暫不送入資料庫，保留補填 owner 的空間。' },
        { line: 'if topic.owner != user: raise Http404', desc: '防範水平越權（IDOR），不向攻擊者揭露該 ID 是否存在。' }
      ],
      commonMistakes: [
        {
          error: "新增 `owner` 外鍵後未補 `new_topic.owner = request.user`",
          why: "資料庫 `owner_id` 不可為空，送出表單會立刻拋出 `IntegrityError`。",
          fix: "改用 `commit=False` 先指定 `owner = request.user` 再儲存。"
        }
      ],
      basicPractice: {
        question: "在 `settings.py` 設定登入後導向首頁、登出後導向首頁、未登入時跳轉至登入頁。",
        hint: "設定 `LOGIN_REDIRECT_URL`、`LOGOUT_REDIRECT_URL` 與 `LOGIN_URL`。",
        solution: `LOGIN_REDIRECT_URL = "learning_logs:index"
LOGOUT_REDIRECT_URL = "learning_logs:index"
LOGIN_URL = "accounts:login"`
      },
      advancedChallenge: {
        question: "為何 `edit_entry()` 與 `new_entry()` 都必須檢查 `topic.owner != request.user`？",
        hint: "思考使用者若手動在瀏覽器輸入 `/new_entry/1/` 會發生什麼事。",
        solution: `# 在 new_entry 與 edit_entry 處理表單前皆呼叫：
check_topic_owner(topic, request.user)`
      }
    },

    "pcc-ch20": {
      id: "pcc-ch20",
      stageId: 205,
      categoryId: "pcc3e",
      title: "第 20 章：Bootstrap 5 樣式與 Platform.sh 雲端部署",
      enTitle: "Chapter 20: Styling and Deploying an App",
      difficulty: "進階",
      estTime: "35 分鐘",
      runMode: "local-env",
      objectives: [
        "整合 **`django-bootstrap5`**，打造響應式導覽列、Jumbotron、List Group 與 Card 介面",
        "匯出 `requirements.txt` 並準備生產環境依賴 `requirements_remote.txt`（`gunicorn`, `psycopg2`）",
        "撰寫 Platform.sh 三份 YAML 設定檔並用 `platformshconfig` 隔離本地與線上環境",
        "透過 Git 提交與 Platform.sh CLI 上線、關閉 `DEBUG = False`、自訂 404/500 錯誤頁"
      ],
      syntax: `# 1. 匯出本地套件依賴
pip freeze > requirements.txt

# 2. Git 提交並推送至 Platform.sh（WSL / Git Bash / macOS / Linux）
git add .
git commit -am "Ready for deployment to Platform.sh."
platform push
platform url

# 3. 透過遠端 SSH 在線上建立超級用戶
platform environment:ssh`,
      description: `第 3 版全面更新至 **Bootstrap 5** 與 **Platform.sh** 雲端部署：

1. **三份 YAML 設定檔**：\`.platform.app.yaml\`（Python 版本、\`gunicorn\` 啟動與 build/deploy hook）、\`.platform/routes.yaml\`（路由重導）、\`.platform/services.yaml\`（PostgreSQL 資料庫）。
2. **線上資安第一鐵則**：雲端環境務必設定 **\`DEBUG = False\`**，否則錯誤頁面會完整洩漏專案路徑、設定與程式碼片段。
3. **自訂錯誤頁**：於根目錄建立 \`templates/404.html\` 與 \`templates/500.html\` 並在 \`settings.py\` 註冊 \`BASE_DIR / 'templates'\`。`,
      codeSnippet: `# ll_project/settings.py 末尾：Platform.sh 生產環境隔離設定
from pathlib import Path
from platformshconfig import Config

BASE_DIR = Path(__file__).resolve().parent.parent
ALLOWED_HOSTS = []

config = Config()
if config.is_valid_platform():
    ALLOWED_HOSTS.append(".platformsh.site")
    DEBUG = False  # 線上環境強制關閉除錯模式以策安全
    if config.appDir:
        STATIC_ROOT = Path(config.appDir) / "static"
    if config.projectEntropy:
        SECRET_KEY = config.projectEntropy
    if not config.in_build():
        db_settings = config.credentials("database")
        DATABASES = {
            "default": {
                "ENGINE": "django.db.backends.postgresql",
                "NAME": db_settings["path"],
                "USER": db_settings["username"],
                "PASSWORD": db_settings["password"],
                "HOST": db_settings["host"],
                "PORT": db_settings["port"],
            }
        }`,
      expectedOutput: `[雲端部署完成結果]
1. Platform.sh 自動安裝依賴、執行 collectstatic 與 migrate 並以 Gunicorn 啟動服務。
2. 透過 HTTPS 網址全球皆可訪問，訪問無效頁面時呈現風格一致的自訂 404/500 錯誤頁，不洩漏除錯資訊。`,
      lineExplanations: [
        { line: 'if config.is_valid_platform():', desc: '僅在偵測到運行於 Platform.sh 伺服器時才切換生產環境設定，不影響本機開發。' },
        { line: 'DEBUG = False', desc: '防止未處理例外或 404 洩漏敏感的伺服器環境與原始碼。' }
      ],
      commonMistakes: [
        {
          error: "忘記將 `*.sqlite3` 與 `ll_env/` 加入 `.gitignore`",
          why: "會把龐大虛擬環境與本地測試資料庫推上版本庫，甚至覆蓋線上資料。",
          fix: "初始化 Git 前先建立 `.gitignore` 排除 `ll_env/`、`__pycache__/` 與 `*.sqlite3`。"
        }
      ],
      basicPractice: {
        question: "寫出在 Bootstrap 5 模板中渲染表單與提交按鈕的兩個自訂標籤。",
        hint: "先 `{% load django_bootstrap5 %}`，再使用 `bootstrap_form` 與 `bootstrap_button`。",
        solution: `{% load django_bootstrap5 %}
{% bootstrap_form form %}
{% bootstrap_button button_type="submit" content="Log in" %}`
      },
      advancedChallenge: {
        question: "部署完成後如何安全刪除 Platform.sh 練習專案並移除本機 Git 遠端連結？",
        hint: "依序使用 `platform project:delete` 與 `git remote remove platform`。",
        solution: `# 終端機依序執行：
# platform project:delete
# git remote remove platform`
      }
    },

    "pcc-app": {
      id: "pcc-app",
      stageId: 205,
      categoryId: "pcc3e",
      title: "附錄 A～E：安裝排錯、VS Code、求助、Git 與部署除錯",
      enTitle: "Appendices A–E: Setup, VS Code, Help, Git & Deployment",
      difficulty: "基礎",
      estTime: "20 分鐘",
      runMode: "local-env",
      objectives: [
        "附錄 A：掌握 Windows (`py`/PATH)、macOS (`python3`)、Ubuntu (`python3-venv`/`deadsnakes`) 排錯與關鍵字禁區",
        "附錄 B：設定 VS Code 4 空格縮排、80 字元輔助線與必備快捷鍵（`Ctrl+]`/`Ctrl+/`/`Alt+↑↓`/`Ctrl+B`）",
        "附錄 C：運用小黃鴨除錯法與提問黃金三要素（目標、已嘗試、完整錯誤）高效求助",
        "附錄 D & E：熟練 Git 版本控制日常指令與第 3 版新增的雲端部署 Log 排錯技巧"
      ],
      syntax: `# [附錄 D] Git 日常版本控制黃金指令
git config --global init.defaultBranch main
git init
git status
git add .
git commit -am "Descriptive commit message"
git log --pretty=oneline
git restore .                  # 放棄本地未提交修改
git reset --hard <6碼ID>       # 永久回退至歷史快照`,
      description: `五篇附錄涵蓋實際開發最常碰到的工程基礎功：

1. **附錄 A（安裝與禁區）**：Ubuntu 必裝 \`python3-dev python3-pip python3-venv\`；切勿用 35 個關鍵字或 \`list\`/\`dict\`/\`str\` 等內建函式當變數名。
2. **附錄 B（VS Code）**：\`settings.json\` 加入 \`"editor.rulers": [80]\` 對應 PEP 8；善用 \`Ctrl + /\` 批次註解與 \`Alt + ↑/↓\` 搬移程式碼。
3. **附錄 C（求助心法）**：卡關時先歇 10 分鐘，提問務必附 **5～20 行最小可重現範例 + 完整 Traceback**。
4. **附錄 E（部署排錯，第 3 版新增）**：閱讀冗長部署 Log 時優先看**最開頭與最末尾**的 \`ERROR\`；Windows 部署強烈建議使用 **WSL (Ubuntu)** 保持與雲端 Linux 一致。`,
      codeSnippet: `# 附錄 A 實作檢核：使用標準庫 keyword 與 builtins 檢查命名衝突
import keyword
import builtins

def check_variable_name(name):
    if not name.isidentifier():
        return f"'{name}' -> 不合法識別字"
    if keyword.iskeyword(name):
        return f"'{name}' -> 禁止使用（Python 關鍵字）"
    if name in dir(builtins):
        return f"'{name}' -> 不建議使用（會覆蓋內建函式）"
    return f"'{name}' -> 合法且安全的變數名稱"

for candidate in ["user_name", "class", "list", "2nd_item"]:
    print(check_variable_name(candidate))`,
      expectedOutput: `'user_name' -> 合法且安全的變數名稱
'class' -> 禁止使用（Python 關鍵字）
'list' -> 不建議使用（會覆蓋內建函式）
'2nd_item' -> 不合法識別字`,
      lineExplanations: [
        { line: 'keyword.iskeyword(name)', desc: '透過 Python 內建 keyword 模組精準檢查是否為保留字。' },
        { line: 'name in dir(builtins)', desc: '檢查是否與 list、dict、sum 等內建函式撞名。' }
      ],
      commonMistakes: [
        {
          error: "把變數命名為 `list = [1, 2, 3]` 後呼叫 `list(range(5))` 引發 `TypeError`",
          why: "自訂變數覆蓋了內建的 `list()` 建構函式。",
          fix: "改用具描述性的複數名詞，如 `numbers = [1, 2, 3]`。"
        }
      ],
      basicPractice: {
        question: "在終端機執行什麼指令可以將 Git 專案還原至最後一次提交的乾淨狀態？",
        hint: "使用新版 Git 的 `restore` 指令。",
        solution: `# 放棄所有已追蹤檔案的本地未提交修改：
# git restore .`
      },
      advancedChallenge: {
        question: "當 `platform push` 顯示 `RootNotFoundException` 找不到遠端關聯時，應執行哪個指令修復？",
        hint: "參考附錄 E.2.1 依照 CLI 提示設定遠端專案 ID。",
        solution: `# 依照畫面提示的專案 ID 綁定：
# platform project:set-remote <project_id>`
      }
    }
  }
};

if (typeof window !== 'undefined') {
  window.PCC3E_PART2 = PCC3E_PART2;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PCC3E_PART2;
}
