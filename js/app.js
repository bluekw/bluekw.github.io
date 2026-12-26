/**
 * Python 初學到進階 (Python Beginner to Advanced)
 * 單頁應用程式 (SPA) 主路由與狀態控管器 (App Router & Controller)
 */

const App = {
  init() {
    // 1. 渲染導覽列
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
      navContainer.innerHTML = NavbarComponent.render();
    }

    // 2. 監聽 LocalStorage 狀態變更事件
    StorageManager.onProgressChange(() => {
      this.updateNavProgress();
    });

    // 3. 監聽瀏覽器 Hash 路由切換
    window.addEventListener('hashchange', () => this.handleRoute());

    // 4. 首次載入分發路由
    this.handleRoute();
  },

  updateNavProgress() {
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
      navContainer.innerHTML = NavbarComponent.render();
      NavbarComponent.updateActive(window.location.hash || '#/');
    }
  },

  handleRoute() {
    const hash = window.location.hash || '#/';
    const container = document.getElementById('main-content');
    if (!container) return;

    NavbarComponent.updateActive(hash);

    // 儲存最後造訪路徑
    if (!hash.startsWith('#/dashboard')) {
      StorageManager.setLastRoute(hash);
    }

    // 1. 首頁
    if (hash === '#/' || hash === '#' || hash === '') {
      container.innerHTML = this.renderHome();
      window.scrollTo(0, 0);
      return;
    }

    // 1.5 完整章節目錄 (CH1 ~ CH15)：#/toc 與 #/toc/:sectionId
    if (hash === '#/toc') {
      container.innerHTML = TocViewComponent.renderCatalog();
      window.scrollTo(0, 0);
      return;
    }

    if (hash.startsWith('#/toc/')) {
      const sectionId = hash.replace('#/toc/', '').trim();
      container.innerHTML = TocViewComponent.renderSection(sectionId);
      window.scrollTo(0, 0);
      return;
    }

    // 2. 課程目錄：#/courses 或 #/courses?category=pyside6
    if (hash === '#/courses' || hash.startsWith('#/courses?')) {
      let categoryId = 'all';
      if (hash.includes('?category=')) {
        categoryId = hash.split('?category=')[1].split('&')[0].trim() || 'all';
      }
      container.innerHTML = CourseViewComponent.renderCatalog(categoryId);
      window.scrollTo(0, 0);
      return;
    }

    // 3. 單元課程詳細頁：#/course/1-1
    if (hash.startsWith('#/course/')) {
      const lessonId = hash.replace('#/course/', '').trim();
      container.innerHTML = CourseViewComponent.renderLesson(lessonId);
      window.scrollTo(0, 0);
      return;
    }

    // 4. 互動練習題庫：#/quizzes、#/quizzes?category=... 或 #/quiz/q1-1
    if (hash === '#/quizzes' || hash.startsWith('#/quizzes?') || hash.startsWith('#/quiz')) {
      let targetQuizId = null;
      let targetCategory = null;
      if (hash.startsWith('#/quiz/')) {
        targetQuizId = hash.replace('#/quiz/', '').trim();
      } else if (hash.includes('?category=')) {
        targetCategory = hash.split('?category=')[1].split('&')[0].trim() || 'all';
      }
      container.innerHTML = QuizViewComponent.render(targetQuizId, targetCategory);
      window.scrollTo(0, 0);
      return;
    }

    // 5. Python 程式碼實驗室：#/lab 或 #/lab?lesson=1-1 或 #/lab?toc=1-1
    if (hash.startsWith('#/lab')) {
      let initialLessonId = null;
      let initialTocId = null;
      if (hash.includes('?toc=')) {
        initialTocId = hash.split('?toc=')[1].split('&')[0];
      } else if (hash.includes('?lesson=')) {
        initialLessonId = hash.split('?lesson=')[1].split('&')[0];
      }
      container.innerHTML = LabViewComponent.render(initialLessonId, initialTocId);
      LabViewComponent.initListeners();
      window.scrollTo(0, 0);
      return;
    }

    // 6. 實戰專題工具：#/projects 或 #/project/p1
    if (hash === '#/projects' || hash.startsWith('#/project')) {
      let targetProjectId = null;
      if (hash.startsWith('#/project/')) {
        targetProjectId = hash.replace('#/project/', '').trim();
      }
      container.innerHTML = ProjectsViewComponent.render(targetProjectId);
      window.scrollTo(0, 0);
      return;
    }

    // 7. 學習儀表板：#/dashboard
    if (hash === '#/dashboard') {
      container.innerHTML = DashboardViewComponent.render();
      window.scrollTo(0, 0);
      return;
    }

    // 未知路由：404 容錯導向
    container.innerHTML = `
      <div class="container-xl py-5 text-center">
        <h2 class="h3 fw-bold text-danger mb-3">頁面不存在 (404 Not Found)</h2>
        <p class="text-muted">您請求的路徑 <code>${CourseViewComponent.escapeHtml(hash)}</code> 查無對應頁面。</p>
        <a href="#/" class="btn btn-primary-custom">返回首頁</a>
      </div>
    `;
    window.scrollTo(0, 0);
  },

  /**
   * 渲染首頁（Home View）
   */
  renderHome() {
    const completedLessons = StorageManager.getCompletedLessons();
    const totalLessons = Object.keys(CURRICULUM_DATA.lessons).length;
    const progressPercent = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
    const stats = StorageManager.getQuizStats();

    // 學習類別卡片（三欄呈現）
    let categoryCardsHtml = '';
    const categories = CURRICULUM_DATA.categories || [];
    categories.forEach(cat => {
      const catStages = CURRICULUM_DATA.stages.filter(s => cat.stageIds.includes(s.id));
      const catLessonIds = catStages.flatMap(s => s.lessonIds);
      const catDone = catLessonIds.filter(id => completedLessons.includes(id)).length;
      const catPct = catLessonIds.length > 0 ? Math.round((catDone / catLessonIds.length) * 100) : 0;
      const firstLessonId = catLessonIds[0] || '1-1';

      categoryCardsHtml += `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="card-custom h-100 d-flex flex-column justify-content-between p-4">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-1">
                  ${cat.icon} 學習類別
                </span>
                <span class="small fw-bold text-muted">${catStages.length} 章節 ｜ ${catDone}/${catLessonIds.length} 單元</span>
              </div>
              <h3 class="h5 fw-bold mb-1">${cat.title}</h3>
              <div class="text-muted small mb-2">${cat.enTitle}</div>
              <p class="text-muted small mb-3">${cat.description}</p>
            </div>
            <div>
              <div class="progress-bar-custom mb-3">
                <div class="progress-bar-fill" style="width: ${catPct}%;"></div>
              </div>
              <div class="d-flex gap-2">
                <a href="#/courses?category=${cat.id}" class="btn btn-sm btn-primary-custom flex-grow-1">
                  瀏覽類別目錄
                </a>
                <a href="#/course/${firstLessonId}" class="btn btn-sm btn-outline-custom">
                  開始 →
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    // 預設在首頁路線圖顯示的類別（可互動切換）
    const activeRoadmapCat = this.homeRoadmapCategory || 'python-complete';
    const roadmapStages = activeRoadmapCat === 'all'
      ? CURRICULUM_DATA.stages
      : CURRICULUM_DATA.stages.filter(s => s.categoryId === activeRoadmapCat);

    let roadmapTabsHtml = '';
    categories.forEach(cat => {
      roadmapTabsHtml += `
        <button type="button" class="category-tab-btn ${activeRoadmapCat === cat.id ? 'active' : ''}" onclick="App.setHomeRoadmapCategory('${cat.id}')">
          ${cat.icon} ${cat.title}
        </button>
      `;
    });
    roadmapTabsHtml += `
      <button type="button" class="category-tab-btn ${activeRoadmapCat === 'all' ? 'active' : ''}" onclick="App.setHomeRoadmapCategory('all')">
        📚 全部章節 (${CURRICULUM_DATA.stages.length})
      </button>
    `;

    // 各階段卡片
    let stageCardsHtml = '';
    roadmapStages.forEach(stage => {
      const stageDone = stage.lessonIds.filter(id => completedLessons.includes(id)).length;
      const cat = categories.find(c => c.id === stage.categoryId);
      const badgeLabel = stage.shortLabel || `階段 ${stage.id}`;
      stageCardsHtml += `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="card-custom h-100 d-flex flex-column justify-content-between p-4">
            <div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div class="d-flex align-items-center gap-1 flex-wrap">
                  <span class="stage-badge ${stage.badgeClass}">${badgeLabel}</span>
                  ${cat ? `<span class="badge bg-light text-secondary border small">${cat.icon} ${cat.title}</span>` : ''}
                </div>
                <span class="small fw-bold text-muted">${stageDone}/${stage.lessonIds.length} 單元</span>
              </div>
              <h3 class="h5 fw-bold mb-2">${stage.title}</h3>
              <p class="text-muted small mb-3">${stage.description}</p>
            </div>
            <div>
              <div class="progress-bar-custom mb-3">
                <div class="progress-bar-fill" style="width: ${Math.round((stageDone / stage.lessonIds.length) * 100)}%;"></div>
              </div>
              <a href="#/course/${stage.lessonIds[0]}" class="btn btn-sm btn-outline-custom w-100">
                開始此章節課程 →
              </a>
            </div>
          </div>
        </div>
      `;
    });

    return `
      <!-- Hero 核心橫幅 -->
      <section class="hero-section">
        <div class="container-xl">
          <div class="hero-badges">
            <span class="hero-badge-item">📘 Python 完整教學 (CH1–CH15)</span>
            <span class="hero-badge-item">📑 互動課程目錄</span>
            <span class="hero-badge-item">🔤 Python 字串處理</span>
            <span class="hero-badge-item">🖥️ PySide6 學習</span>
            <span class="hero-badge-item">🇹🇼 全繁體中文 Taiwan</span>
          </div>

          <h1 class="hero-title">Python 初學到進階：全方位實戰教學平台</h1>
          <p class="hero-subtitle">
            收錄 CH1–CH15 完整章節目錄與 70 節互動教學，並涵蓋「Python 字串處理」與「PySide6 學習」三大主題類別：
            從語法基礎、容器、函式與類別，一路進階至網頁爬蟲、資料庫、YouBike 資料分析與 PySide6 桌面 GUI 開發。
          </p>

          <div class="d-flex flex-wrap justify-content-center gap-3 mb-4">
            <a href="#/courses?category=python-complete" class="btn btn-lg btn-primary-custom px-4 py-2">
              📘 進入 CH1–CH15 完整教學
            </a>
            <a href="#/toc" class="btn btn-lg btn-outline-custom px-4 py-2">
              📑 瀏覽完整目錄
            </a>
            <a href="#/courses?category=pyside6" class="btn btn-lg btn-outline-custom px-4 py-2">
              🖥️ PySide6 學習
            </a>
            <a href="#/lab" class="btn btn-lg btn-outline-custom px-4 py-2">
              🧪 Python 實驗室
            </a>
          </div>

          <!-- 快速狀態小列 -->
          <div class="d-inline-flex align-items-center gap-3 p-2 px-3 bg-white border rounded-pill shadow-sm small text-muted">
            <span>目前進度：<strong class="text-primary">${progressPercent}%</strong></span>
            <span>已修單元：<strong>${completedLessons.length}/${totalLessons}</strong></span>
            <span>測驗得分：<strong>${stats.correctCount} 題</strong></span>
            <a href="#/dashboard" class="text-decoration-none fw-semibold">查看儀表板 →</a>
          </div>
        </div>
      </section>

      <!-- 全書 15 章目錄快速導覽 -->
      <section class="container-xl pt-5">
        <div class="card-custom p-4">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <span class="badge bg-primary mb-1">NEW・完整 15 章・70 節大綱</span>
              <h2 class="h4 fw-bold mb-0">Python 完整課程目錄 (CH1 ~ CH15)</h2>
            </div>
            <a href="#/toc" class="btn btn-sm btn-primary-custom">開啟完整目錄與搜尋 →</a>
          </div>
          <div class="row g-2">
            ${window.TOC_DATA ? TOC_DATA.chapters.map(ch => `
              <div class="col-md-6 col-lg-4">
                <a href="#/toc/${ch.sections[0].id}" class="d-flex align-items-center justify-content-between p-2 px-3 rounded border bg-light text-decoration-none text-dark h-100">
                  <span class="small fw-semibold text-truncate me-2">${CourseViewComponent.escapeHtml(ch.title)}</span>
                  <span class="badge bg-white text-primary border">${ch.sections.length} 節</span>
                </a>
              </div>
            `).join('') : ''}
          </div>
        </div>
      </section>

      <!-- 學習類別總覽 -->
      <section class="container-xl pt-5 pb-2">
        <div class="text-center mb-4">
          <h2 class="h3 fw-bold mb-2">學習類別總覽 (Course Categories)</h2>
          <p class="text-muted max-w-600 mx-auto">
            三大主題類別自由切換，從 Python 核心語法到資料分析與跨平台桌面介面開發一次掌握。
          </p>
        </div>

        <div class="row">
          ${categoryCardsHtml}
        </div>
      </section>

      <!-- 完整學習路徑 -->
      <section class="container-xl py-4">
        <div class="text-center mb-4">
          <h2 class="h3 fw-bold mb-2">章節學習路徑 (Learning Roadmap)</h2>
          <p class="text-muted max-w-600 mx-auto">
            切換下方類別標籤快速檢視各章節內容，每個單元均附帶語法解說、範例程式碼、逐行說明與實戰練習。
          </p>
        </div>

        <div class="category-tabs justify-content-center">
          ${roadmapTabsHtml}
        </div>

        <div class="row">
          ${stageCardsHtml}
        </div>
      </section>

      <!-- 核心特色區塊 -->
      <section class="bg-white border-top border-bottom py-5">
        <div class="container-xl">
          <div class="row g-4 text-center">
            <div class="col-md-4">
              <div class="fs-1 mb-2">💡</div>
              <h3 class="h5 fw-bold mb-2">正確觀念與錯誤分析</h3>
              <p class="text-muted small mb-0">
                深入探討不可變性、find 與 index 差異、UTF-8 位元組與字串索引的本質區別，避免初學者踩坑。
              </p>
            </div>
            <div class="col-md-4">
              <div class="fs-1 mb-2">🧪</div>
              <h3 class="h5 fw-bold mb-2">Pyodide 瀏覽器執行沙盒</h3>
              <p class="text-muted small mb-0">
                無需在本機安裝任何 Python 解譯器，直接在瀏覽器 WebAssembly 中執行標準 Python 3.12 程式碼。
              </p>
            </div>
            <div class="col-md-4">
              <div class="fs-1 mb-2">🛠️</div>
              <h3 class="h5 fw-bold mb-2">五大真實專題實作</h3>
              <p class="text-muted small mb-0">
                包含文字清理、字元統計、搜尋替換 Diff、資料格式整理與綜合文字分析報告，能立刻應用於工作之中。
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  setHomeRoadmapCategory(catId) {
    this.homeRoadmapCategory = catId;
    const container = document.getElementById('main-content');
    if (container) {
      container.innerHTML = this.renderHome();
    }
  }
};

window.App = App;

// DOM 就緒後啟動
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
