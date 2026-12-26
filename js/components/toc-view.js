/**
 * Python 初學到進階 (Python Beginner to Advanced)
 * 完整章節目錄視圖組件 (CH1 ~ CH15 Table of Contents View Component)
 *
 * 功能：
 * 1. 呈現 CH1 至 CH15 共 15 章、70 節完整結構。
 * 2. 提供即時關鍵字搜尋、主題分類篩選、全部展開／收合與左側章節快速定位。
 * 3. 提供每一小節詳細導讀頁（#/toc/1-1 ~ #/toc/15-3），包含核心重點、Python 程式碼範例、實驗室連動與閱讀進度記錄。
 */

const TocViewComponent = {
  searchQuery: '',
  activeCategory: 'all',
  collapsedChapters: {}, // { CH1: true } 代表收合

  /**
   * 渲染完整目錄主頁 (#/toc)
   */
  renderCatalog() {
    const allSections = TOC_DATA.getAllSections();
    const completed = StorageManager.getCompletedTocSections();
    const completedCount = allSections.filter(s => completed.includes(s.id)).length;
    const totalCount = allSections.length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // 分類篩選按鈕
    const categoryPillsHtml = TOC_DATA.categories.map(cat => `
      <button type="button"
              class="toc-category-pill ${this.activeCategory === cat.id ? 'active' : ''}"
              onclick="TocViewComponent.setCategory('${cat.id}')">
        ${cat.label}
      </button>
    `).join('');

    // 左側章節快速索引
    const quickNavHtml = TOC_DATA.chapters.map(ch => {
      const doneInCh = ch.sections.filter(s => completed.includes(s.id)).length;
      const isAllDone = doneInCh === ch.sections.length && ch.sections.length > 0;
      return `
        <button type="button"
                class="toc-quick-link"
                onclick="TocViewComponent.jumpToChapter('${ch.id}')">
          <span class="toc-quick-ch">${ch.id}</span>
          <span class="toc-quick-title">${CourseViewComponent.escapeHtml(ch.title.replace(/^CH\d+\s*/, ''))}</span>
          <span class="badge ${isAllDone ? 'bg-success' : 'bg-light text-dark border'} ms-auto">${doneInCh}/${ch.sections.length}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="container-xl py-4">
        <!-- 頂部標題與目錄進度 -->
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div>
            <span class="badge bg-primary mb-2">全書 15 章・70 小節完整大綱</span>
            <h1 class="h3 fw-bold mb-1">Python 完整課程目錄 (CH1 ~ CH15)</h1>
            <p class="text-muted mb-0">從入門語法、資料容器、函式與類別，一路涵蓋網路爬蟲、資料庫與 YouBike 資料分析專題。</p>
          </div>
          <div class="card-custom p-3 d-flex align-items-center gap-3">
            <div>
              <div class="small text-muted fw-bold">目錄閱讀進度</div>
              <div class="h4 fw-bold text-primary mb-0" id="toc-progress-text">${percent}% (${completedCount}/${totalCount})</div>
            </div>
            <div class="progress-bar-custom" style="width: 140px;">
              <div class="progress-bar-fill" id="toc-progress-bar" style="width: ${percent}%;"></div>
            </div>
          </div>
        </div>

        <!-- 搜尋與分類控制列 -->
        <div class="card-custom p-3 mb-4">
          <div class="row g-3 align-items-center">
            <div class="col-md-5">
              <div class="input-group">
                <span class="input-group-text bg-white">🔍</span>
                <input type="search"
                       id="toc-search-input"
                       class="form-control"
                       placeholder="搜尋章節編號或關鍵字（如：lambda、9-3、SQL、YouBike）..."
                       value="${CourseViewComponent.escapeHtml(this.searchQuery)}"
                       oninput="TocViewComponent.handleSearch(this.value)">
                ${this.searchQuery ? `
                  <button class="btn btn-outline-secondary" type="button" onclick="TocViewComponent.clearSearch()" aria-label="清除搜尋">✕</button>
                ` : ''}
              </div>
            </div>
            <div class="col-md-7 d-flex flex-wrap justify-content-md-end align-items-center gap-2">
              <button type="button" class="btn btn-sm btn-outline-custom" onclick="TocViewComponent.expandAll()">
                全部展開
              </button>
              <button type="button" class="btn btn-sm btn-outline-custom" onclick="TocViewComponent.collapseAll()">
                全部收合
              </button>
              <span class="small text-muted ms-1" id="toc-result-count"></span>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-2 mt-3 pt-3 border-top">
            ${categoryPillsHtml}
          </div>
        </div>

        <!-- 主要目錄區塊：左側章節導航 + 右側章節卡片 -->
        <div class="row g-4">
          <div class="col-lg-3 d-none d-lg-block">
            <div class="card-custom p-3 position-sticky toc-sidebar" style="top: 80px;">
              <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                <h2 class="h6 fw-bold mb-0">章節快速定位</h2>
                <span class="small text-muted">15 章</span>
              </div>
              <div class="toc-quick-nav">
                ${quickNavHtml}
              </div>
            </div>
          </div>

          <div class="col-lg-9" id="toc-chapter-list">
            ${this.renderChapterListHtml()}
          </div>
        </div>
      </div>
    `;
  },

  /**
   * 產生篩選後的章節卡片清單 HTML（可局部更新，避免搜尋輸入失去焦點）
   */
  renderChapterListHtml() {
    const completed = StorageManager.getCompletedTocSections();
    const query = this.searchQuery.trim().toLowerCase();

    let visibleChapters = 0;
    let visibleSections = 0;
    let html = '';

    TOC_DATA.chapters.forEach(ch => {
      if (this.activeCategory !== 'all' && ch.category !== this.activeCategory) {
        return;
      }

      const chapterMatches = !query ||
        ch.id.toLowerCase().includes(query) ||
        ch.title.toLowerCase().includes(query) ||
        ch.summary.toLowerCase().includes(query);

      const matchedSections = ch.sections.filter(sec => {
        if (!query || chapterMatches) return true;
        return (
          sec.id.toLowerCase().includes(query) ||
          sec.title.toLowerCase().includes(query) ||
          sec.summary.toLowerCase().includes(query) ||
          sec.keyPoints.some(kp => kp.toLowerCase().includes(query))
        );
      });

      if (matchedSections.length === 0) return;

      visibleChapters++;
      visibleSections += matchedSections.length;

      const doneInCh = ch.sections.filter(s => completed.includes(s.id)).length;
      const chPercent = Math.round((doneInCh / ch.sections.length) * 100);
      const isCollapsed = !query && Boolean(this.collapsedChapters[ch.id]);

      const sectionsHtml = matchedSections.map(sec => {
        const isDone = completed.includes(sec.id);
        const hasRelated = sec.relatedLessons && sec.relatedLessons.length > 0;
        return `
          <div class="toc-section-row">
            <button type="button"
                    class="toc-check-btn ${isDone ? 'completed' : ''}"
                    onclick="TocViewComponent.toggleSectionFromList('${sec.id}')"
                    title="${isDone ? '取消完成標記' : '標記為已完成'}"
                    aria-label="切換 ${CourseViewComponent.escapeHtml(sec.title)} 完成狀態">
              ${isDone ? '✓' : '○'}
            </button>
            <a href="#/toc/${sec.id}" class="toc-section-link">
              <div class="toc-section-main">
                <div class="fw-semibold toc-section-title">${CourseViewComponent.escapeHtml(sec.title)}</div>
                <div class="text-muted small toc-section-summary">${CourseViewComponent.escapeHtml(sec.summary)}</div>
              </div>
              <div class="toc-section-meta">
                ${hasRelated ? '<span class="badge bg-info-subtle text-info-emphasis border border-info-subtle">含深度課</span>' : ''}
                <span class="badge ${sec.browserRunnable ? 'bg-success-subtle text-success-emphasis border border-success-subtle' : 'bg-light text-secondary border'}">
                  ${sec.browserRunnable ? '實驗室可執行' : '本機套件'}
                </span>
                <span class="text-primary small fw-semibold text-nowrap">查看 →</span>
              </div>
            </a>
          </div>
        `;
      }).join('');

      html += `
        <div class="card-custom mb-3 toc-chapter-card" id="toc-chapter-${ch.id}">
          <div class="toc-chapter-header" role="button" tabindex="0"
               onclick="TocViewComponent.toggleChapter('${ch.id}')"
               onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();TocViewComponent.toggleChapter('${ch.id}');}">
            <div class="d-flex align-items-start gap-3">
              <span class="toc-chapter-badge">${ch.id}</span>
              <div>
                <h2 class="h5 fw-bold mb-1">${CourseViewComponent.escapeHtml(ch.title)}</h2>
                <p class="text-muted small mb-0">${CourseViewComponent.escapeHtml(ch.summary)}</p>
              </div>
            </div>
            <div class="d-flex align-items-center gap-3 ms-auto">
              <div class="text-end d-none sm-block d-sm-block">
                <div class="small fw-bold text-muted">${doneInCh}/${ch.sections.length} 節</div>
                <div class="progress-bar-custom mt-1" style="width: 84px;">
                  <div class="progress-bar-fill" style="width: ${chPercent}%;"></div>
                </div>
              </div>
              <span class="toc-chevron ${isCollapsed ? 'collapsed' : ''}" aria-hidden="true">▾</span>
            </div>
          </div>

          <div class="toc-section-list ${isCollapsed ? 'd-none' : ''}">
            ${sectionsHtml}
          </div>
        </div>
      `;
    });

    if (!html) {
      html = `
        <div class="card-custom p-5 text-center">
          <div class="fs-2 mb-2">🔍</div>
          <h3 class="h5 fw-bold mb-2">找不到符合「${CourseViewComponent.escapeHtml(this.searchQuery)}」的章節</h3>
          <p class="text-muted small mb-3">建議嘗試較短的關鍵字（如：字串、迴圈、函式、SQL、YouBike）或切換為「全部章節」。</p>
          <button type="button" class="btn btn-primary-custom btn-sm" onclick="TocViewComponent.resetFilters()">
            重設搜尋與篩選條件
          </button>
        </div>
      `;
    }

    // 同步更新結果筆數文字（待 DOM 掛載後）
    setTimeout(() => {
      const countEl = document.getElementById('toc-result-count');
      if (countEl) {
        countEl.textContent = `顯示 ${visibleChapters} 章・${visibleSections} 節`;
      }
    }, 0);

    return html;
  },

  getQuizCategoryForChapter(chapterNum) {
    if (chapterNum <= 3) return 'basics_containers';
    if (chapterNum <= 5) return 'flow_loops';
    if (chapterNum <= 8) return 'functions_oop';
    if (chapterNum === 9) return 'strings';
    if (chapterNum <= 11) return 'files_stdlib';
    if (chapterNum <= 13) return 'web_db';
    return 'data_analysis';
  },

  /**
   * 渲染個別目錄小節詳細頁面 (#/toc/1-1 ~ #/toc/15-3)
   */
  renderSection(sectionId) {
    const found = TOC_DATA.getSectionById(sectionId);
    if (!found) {
      return `
        <div class="container-xl py-5 text-center">
          <h2 class="h4 text-danger mb-3">找不到指定的目錄小節（${CourseViewComponent.escapeHtml(sectionId)}）</h2>
          <p class="text-muted">請返回完整目錄選擇其他章節。</p>
          <a href="#/toc" class="btn btn-primary-custom">返回完整目錄</a>
        </div>
      `;
    }

    const { chapter, section } = found;
    const allSections = TOC_DATA.getAllSections();
    const currIdx = allSections.findIndex(s => s.id === sectionId);
    const prevSec = currIdx > 0 ? allSections[currIdx - 1] : null;
    const nextSec = currIdx < allSections.length - 1 ? allSections[currIdx + 1] : null;

    const isDone = StorageManager.isTocSectionCompleted(section.id);
    const completed = StorageManager.getCompletedTocSections();

    const keyPointsHtml = section.keyPoints.map(pt => `<li class="mb-1">${CourseViewComponent.escapeHtml(pt)}</li>`).join('');

    // 串聯既有的字串深度單元
    let relatedHtml = '';
    if (section.relatedLessons && section.relatedLessons.length > 0 && window.CURRICULUM_DATA) {
      const links = section.relatedLessons
        .map(lid => CURRICULUM_DATA.lessons[lid])
        .filter(Boolean)
        .map(lesson => `
          <a href="#/course/${lesson.id}" class="btn btn-sm btn-outline-primary">
            📖 ${CourseViewComponent.escapeHtml(lesson.title)} →
          </a>
        `).join('');
      if (links) {
        relatedHtml = `
          <div class="unit-content-section">
            <div class="section-title">🔗 延伸閱讀：本站字串深度課程單元</div>
            <p class="text-muted small mb-3">本小節與本站「Python 字串處理深度課程」密切相關，可點擊以下單元進行逐行解說、練習題與除錯訓練：</p>
            <div class="d-flex flex-wrap gap-2">
              ${links}
            </div>
          </div>
        `;
      }
    }

    // 側邊欄同章節清單
    const siblingListHtml = chapter.sections.map(s => {
      const done = completed.includes(s.id);
      const isCurrent = s.id === section.id;
      return `
        <a href="#/toc/${s.id}" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center px-2 py-2 ${isCurrent ? 'active fw-bold' : ''}">
          <span>${done ? '✓ ' : '○ '}${CourseViewComponent.escapeHtml(s.title)}</span>
        </a>
      `;
    }).join('');

    // 快速切換章節下拉選單
    const chapterSelectOptions = TOC_DATA.chapters.map(ch => `
      <option value="${ch.sections[0].id}" ${ch.id === chapter.id ? 'selected' : ''}>
        ${CourseViewComponent.escapeHtml(ch.title)}
      </option>
    `).join('');

    return `
      <div class="container-xl py-4">
        <!-- 麵包屑 -->
        <nav class="breadcrumb-custom">
          <a href="#/">首頁</a> /
          <a href="#/toc">完整目錄</a> /
          <span>${CourseViewComponent.escapeHtml(chapter.title)}</span> /
          <span class="text-dark fw-bold">${CourseViewComponent.escapeHtml(section.title)}</span>
        </nav>

        <!-- 標題區 -->
        <div class="unit-header">
          <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
            <div>
              <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span class="toc-chapter-badge">${chapter.id}</span>
                <span class="badge ${section.browserRunnable ? 'bg-success-subtle text-success-emphasis border border-success-subtle' : 'bg-warning-subtle text-warning-emphasis border border-warning-subtle'}">
                  ${section.browserRunnable ? '✅ 支援瀏覽器實驗室直接執行' : '💻 含第三方／外部套件，建議於本機 Python 環境執行'}
                </span>
              </div>
              <h1 class="h3 fw-bold mb-1">${CourseViewComponent.escapeHtml(section.title)}</h1>
              <p class="text-muted mb-0">${CourseViewComponent.escapeHtml(chapter.title)}</p>
            </div>
            <div>
              <button id="toc-toggle-complete-btn"
                      class="btn ${isDone ? 'btn-success' : 'btn-outline-custom'}"
                      onclick="TocViewComponent.toggleSectionDetail('${section.id}')">
                ${isDone ? '✓ 已完成此節' : '標記為已完成'}
              </button>
            </div>
          </div>
        </div>

        <div class="row g-4">
          <!-- 左側主內容 -->
          <div class="col-lg-8">
            <div class="unit-content-section">
              <div class="section-title">📘 本節導讀與核心重點</div>
              <p class="mb-3" style="line-height: 1.8;">${CourseViewComponent.escapeHtml(section.summary)}</p>
              <div class="callout-box callout-info mb-0">
                <div class="fw-bold mb-2">學習重點：</div>
                <ul class="mb-0 ps-3">
                  ${keyPointsHtml}
                </ul>
              </div>
            </div>

            <div class="unit-content-section">
              <div class="section-title">💻 Python 程式碼範例</div>
              ${!section.browserRunnable ? `
                <div class="callout-box callout-warning mt-0 mb-3">
                  ⚠️ <strong>執行環境提示</strong>：本節範例使用外部套件或本機網路／資料庫服務，瀏覽器內建沙盒無法直接連線或載入；請依照註解中的 <code>pip install</code> 指令於本機 Python 3 環境測試。
                </div>
              ` : ''}

              <div class="code-block-wrapper">
                <div class="code-header">
                  <span class="code-lang-tag"><span>🐍</span> Python 3</span>
                  <div class="code-actions">
                    <button class="copy-btn" onclick="CourseViewComponent.copyCode('toc-code-${section.id}')">
                      📋 複製程式碼
                    </button>
                    <a href="#/lab?toc=${section.id}" class="run-in-lab-btn">
                      ▶ 在實驗室開啟
                    </a>
                  </div>
                </div>
                <pre class="code-content" id="toc-code-${section.id}"><code>${CourseViewComponent.escapeHtml(section.codeExample)}</code></pre>
              </div>
            </div>

            ${relatedHtml}

            <!-- 上下節導覽 -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">
              ${prevSec ? `
                <a href="#/toc/${prevSec.id}" class="btn btn-outline-custom">
                  ← 上一節 (${CourseViewComponent.escapeHtml(prevSec.id)})
                </a>
              ` : '<span></span>'}

              <a href="#/toc" class="btn btn-outline-secondary btn-sm">
                返回 CH1~CH15 完整目錄
              </a>

              ${nextSec ? `
                <a href="#/toc/${nextSec.id}" class="btn btn-primary-custom">
                  下一節 (${CourseViewComponent.escapeHtml(nextSec.id)}) →
                </a>
              ` : `
                <a href="#/projects" class="btn btn-success">
                  前往實戰專題 🎉
                </a>
              `}
            </div>
          </div>

          <!-- 右側側邊欄 -->
          <div class="col-lg-4">
            <div class="card-custom p-3 position-sticky" style="top: 80px;">
              <label for="toc-chapter-switcher" class="form-label small fw-bold text-muted mb-1">快速切換章節</label>
              <select id="toc-chapter-switcher"
                      class="form-select form-select-sm mb-3"
                      onchange="if(this.value) window.location.hash='#/toc/' + this.value">
                ${chapterSelectOptions}
              </select>

              <h3 class="h6 fw-bold mb-2 border-bottom pb-2">${CourseViewComponent.escapeHtml(chapter.title)}</h3>
              <div class="list-group list-group-flush small">
                ${siblingListHtml}
              </div>

              <div class="mt-3 pt-3 border-top d-grid gap-2">
                <a href="#/lab?toc=${section.id}" class="btn btn-primary-custom btn-sm">
                  🧪 帶入程式碼實驗室
                </a>
                <a href="#/quizzes?category=${this.getQuizCategoryForChapter(chapter.number)}" class="btn btn-outline-primary btn-sm">
                  📝 挑戰本章測驗題
                </a>
                <a href="#/toc" class="btn btn-outline-custom btn-sm">
                  📑 查看全部 15 章目錄
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  handleSearch(value) {
    this.searchQuery = value || '';
    const listEl = document.getElementById('toc-chapter-list');
    if (listEl) {
      listEl.innerHTML = this.renderChapterListHtml();
    }
  },

  clearSearch() {
    this.searchQuery = '';
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.renderCatalog();
  },

  setCategory(catId) {
    this.activeCategory = catId;
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.renderCatalog();
  },

  resetFilters() {
    this.searchQuery = '';
    this.activeCategory = 'all';
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.renderCatalog();
  },

  toggleChapter(chapterId) {
    this.collapsedChapters[chapterId] = !this.collapsedChapters[chapterId];
    const listEl = document.getElementById('toc-chapter-list');
    if (listEl) {
      listEl.innerHTML = this.renderChapterListHtml();
    }
  },

  expandAll() {
    this.collapsedChapters = {};
    const listEl = document.getElementById('toc-chapter-list');
    if (listEl) {
      listEl.innerHTML = this.renderChapterListHtml();
    }
  },

  collapseAll() {
    TOC_DATA.chapters.forEach(ch => {
      this.collapsedChapters[ch.id] = true;
    });
    const listEl = document.getElementById('toc-chapter-list');
    if (listEl) {
      listEl.innerHTML = this.renderChapterListHtml();
    }
  },

  jumpToChapter(chapterId) {
    if (this.activeCategory !== 'all' || this.searchQuery) {
      this.activeCategory = 'all';
      this.searchQuery = '';
      this.collapsedChapters[chapterId] = false;
      const container = document.getElementById('main-content');
      if (container) container.innerHTML = this.renderCatalog();
    } else if (this.collapsedChapters[chapterId]) {
      this.collapsedChapters[chapterId] = false;
      const listEl = document.getElementById('toc-chapter-list');
      if (listEl) listEl.innerHTML = this.renderChapterListHtml();
    }

    setTimeout(() => {
      const target = document.getElementById(`toc-chapter-${chapterId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  },

  toggleSectionFromList(sectionId) {
    StorageManager.toggleTocSectionCompleted(sectionId);
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.renderCatalog();
  },

  toggleSectionDetail(sectionId) {
    StorageManager.toggleTocSectionCompleted(sectionId);
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.renderSection(sectionId);
  }
};

window.TocViewComponent = TocViewComponent;
