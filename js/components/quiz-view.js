/**
 * Python 初學到進階 (Python Beginner to Advanced)
 * 互動練習題庫與多類別測驗組件 (Quiz View Component)
 *
 * 支援 8 大主題類別、7 大題型、難度／題型／錯題篩選、隨機抽題與即時詳解。
 */

const QuizViewComponent = {
  activeCategory: 'all',
  activeDifficulty: 'all',
  activeType: 'all',
  activeStatus: 'all', // 'all' | 'unanswered' | 'wrong'
  currentQuizId: null,
  selectedAnswers: {}, // 暫存使用者選擇 { [quizId]: value }

  typeNames: {
    single: '單選題',
    multiple: '多選題',
    fill: '填空題',
    reading: '程式碼閱讀題',
    prediction: '執行結果預測題',
    debugging: '程式除錯題',
    coding: '程式撰寫/重組題'
  },

  getCategoryMeta(categoryId) {
    const categories = window.QUIZ_CATEGORIES || [];
    return categories.find(c => c.id === categoryId) || { id: categoryId, title: '綜合題', icon: '📝' };
  },

  getFilteredQuizzes() {
    const results = StorageManager.getQuizResults();
    return QUIZ_DATA.filter(q => {
      if (this.activeCategory !== 'all' && q.category !== this.activeCategory) return false;
      if (this.activeDifficulty !== 'all' && q.difficulty !== this.activeDifficulty) return false;
      if (this.activeType !== 'all' && q.type !== this.activeType) return false;
      if (this.activeStatus === 'unanswered' && results[q.id]) return false;
      if (this.activeStatus === 'wrong' && (!results[q.id] || results[q.id].isCorrect)) return false;
      return true;
    });
  },

  render(targetQuizId = null, targetCategory = null) {
    if (targetCategory) {
      const validIds = ['all', ...(window.QUIZ_CATEGORIES || []).map(c => c.id)];
      if (validIds.includes(targetCategory)) {
        this.activeCategory = targetCategory;
        this.activeDifficulty = 'all';
        this.activeType = 'all';
        this.activeStatus = 'all';
        this.currentQuizId = null;
      }
    }

    if (targetQuizId) {
      const found = QUIZ_DATA.find(q => q.id === targetQuizId);
      if (found) {
        this.activeCategory = 'all';
        this.activeDifficulty = 'all';
        this.activeType = 'all';
        this.activeStatus = 'all';
        this.currentQuizId = found.id;
      }
    }

    const results = StorageManager.getQuizResults();
    const stats = StorageManager.getQuizStats();
    const categories = window.QUIZ_CATEGORIES || [];
    const filteredList = this.getFilteredQuizzes();

    // 決定當前顯示的題目
    let currentIndex = filteredList.findIndex(q => q.id === this.currentQuizId);
    if (currentIndex === -1 && filteredList.length > 0) {
      currentIndex = 0;
      this.currentQuizId = filteredList[0].id;
    }
    const quiz = currentIndex !== -1 ? filteredList[currentIndex] : null;

    // 1. 類別篩選膠囊按鈕（顯示各類別答對數／總題數）
    const totalCorrectAll = QUIZ_DATA.filter(q => results[q.id]?.isCorrect).length;
    let categoryPillsHtml = `
      <button type="button"
              class="toc-category-pill ${this.activeCategory === 'all' ? 'active' : ''}"
              onclick="QuizViewComponent.setCategory('all')">
        📚 全部類別 (${totalCorrectAll}/${QUIZ_DATA.length})
      </button>
    `;

    categories.forEach(cat => {
      const catQuizzes = QUIZ_DATA.filter(q => q.category === cat.id);
      const catCorrect = catQuizzes.filter(q => results[q.id]?.isCorrect).length;
      categoryPillsHtml += `
        <button type="button"
                class="toc-category-pill ${this.activeCategory === cat.id ? 'active' : ''}"
                onclick="QuizViewComponent.setCategory('${cat.id}')">
          ${cat.icon} ${cat.title} (${catCorrect}/${catQuizzes.length})
        </button>
      `;
    });

    // 2. 篩選控制列（難度、題型、作答狀態、隨機抽題）
    const difficulties = ['入門', '基礎', '中階', '進階'];
    const wrongCount = QUIZ_DATA.filter(q => results[q.id] && !results[q.id].isCorrect).length;
    const unansweredCount = QUIZ_DATA.filter(q => !results[q.id]).length;

    const filterControlsHtml = `
      <div class="card-custom p-3 mb-4">
        <div class="d-flex flex-wrap gap-2 mb-3">
          ${categoryPillsHtml}
        </div>

        <div class="row g-2 align-items-center pt-3 border-top">
          <div class="col-6 col-md-3">
            <select class="form-select form-select-sm" aria-label="篩選難度" onchange="QuizViewComponent.setDifficulty(this.value)">
              <option value="all" ${this.activeDifficulty === 'all' ? 'selected' : ''}>全部難度</option>
              ${difficulties.map(d => `<option value="${d}" ${this.activeDifficulty === d ? 'selected' : ''}>難度：${d}</option>`).join('')}
            </select>
          </div>
          <div class="col-6 col-md-3">
            <select class="form-select form-select-sm" aria-label="篩選題型" onchange="QuizViewComponent.setType(this.value)">
              <option value="all" ${this.activeType === 'all' ? 'selected' : ''}>全部 7 種題型</option>
              ${Object.entries(this.typeNames).map(([k, v]) => `<option value="${k}" ${this.activeType === k ? 'selected' : ''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="col-6 col-md-3">
            <select class="form-select form-select-sm" aria-label="篩選作答狀態" onchange="QuizViewComponent.setStatus(this.value)">
              <option value="all" ${this.activeStatus === 'all' ? 'selected' : ''}>全部狀態 (${QUIZ_DATA.length})</option>
              <option value="unanswered" ${this.activeStatus === 'unanswered' ? 'selected' : ''}>僅顯示未作答 (${unansweredCount})</option>
              <option value="wrong" ${this.activeStatus === 'wrong' ? 'selected' : ''}>僅顯示錯題重練 (${wrongCount})</option>
            </select>
          </div>
          <div class="col-6 col-md-3 d-flex justify-content-md-end gap-2">
            <button type="button" class="btn btn-sm btn-outline-custom" onclick="QuizViewComponent.pickRandom()" ${filteredList.length <= 1 ? 'disabled' : ''}>
              🎲 隨機抽題
            </button>
            <button type="button" class="btn btn-sm btn-outline-secondary" onclick="QuizViewComponent.resetFilters()">
              重設
            </button>
          </div>
        </div>
      </div>
    `;

    // 3. 若目前篩選條件查無題目
    if (!quiz) {
      return `
        <div class="container-xl py-4">
          ${this.renderHeader(stats, categories.length)}
          ${filterControlsHtml}
          <div class="card-custom p-5 text-center">
            <div class="fs-1 mb-2">${this.activeStatus === 'wrong' ? '🎉' : '🔍'}</div>
            <h2 class="h5 fw-bold mb-2">
              ${this.activeStatus === 'wrong' ? '目前沒有錯題需要重練！' : '目前篩選條件下沒有符合的題目'}
            </h2>
            <p class="text-muted small mb-3">您可以切換其他主題類別或重設篩選條件繼續練習。</p>
            <button type="button" class="btn btn-primary-custom btn-sm" onclick="QuizViewComponent.resetFilters()">
              顯示全部 ${QUIZ_DATA.length} 題
            </button>
          </div>
        </div>
      `;
    }

    // 4. 題號快速導航（針對目前篩選清單）
    let navBadgesHtml = '';
    filteredList.forEach((q, idx) => {
      const qRes = results[q.id];
      let badgeStyle = 'btn-outline-secondary';
      if (qRes) {
        badgeStyle = qRes.isCorrect ? 'btn-success text-white' : 'btn-danger text-white';
      }
      if (idx === currentIndex) {
        badgeStyle += ' border-primary border-2 fw-bold shadow-sm';
      }

      navBadgesHtml += `
        <button type="button" class="btn btn-sm ${badgeStyle} m-1" style="min-width: 36px;" onclick="QuizViewComponent.jumpToId('${q.id}')">
          ${idx + 1}
        </button>
      `;
    });

    // 5. 當前題目作答介面
    const currRes = results[quiz.id];
    const isAnswered = Boolean(currRes);
    const catMeta = this.getCategoryMeta(quiz.category);

    let inputInterfaceHtml = '';
    const tempChoice = this.selectedAnswers[quiz.id];

    if (quiz.type === 'fill') {
      const filledVal = isAnswered ? currRes.userAnswer : (tempChoice || '');
      inputInterfaceHtml = `
        <div class="mb-3">
          <label for="fill-input-${quiz.id}" class="form-label fw-bold">請輸入填空答案：</label>
          <input type="text" id="fill-input-${quiz.id}" class="form-control font-monospace" style="max-width: 380px;"
                 value="${CourseViewComponent.escapeHtml(String(filledVal))}" ${isAnswered ? 'disabled' : ''}
                 placeholder="輸入答案後按 Enter 或點擊送出"
                 onkeydown="if(event.key==='Enter'){event.preventDefault();QuizViewComponent.submitAnswer('${quiz.id}');}">
        </div>
      `;
    } else {
      const isMultiple = quiz.type === 'multiple';
      let optionsListHtml = '';

      quiz.options.forEach((optText, optIdx) => {
        let optClass = 'quiz-option';
        let isChecked = false;

        if (isAnswered) {
          if (isMultiple) {
            const userArr = Array.isArray(currRes.userAnswer) ? currRes.userAnswer : [];
            const ansArr = Array.isArray(quiz.answer) ? quiz.answer : [];
            if (ansArr.includes(optIdx)) optClass += ' correct';
            else if (userArr.includes(optIdx)) optClass += ' incorrect';
            isChecked = userArr.includes(optIdx);
          } else {
            if (optIdx === quiz.answer) optClass += ' correct';
            else if (optIdx === currRes.userAnswer) optClass += ' incorrect';
            isChecked = (optIdx === currRes.userAnswer);
          }
        } else {
          if (isMultiple) {
            const selectedArr = Array.isArray(tempChoice) ? tempChoice : [];
            isChecked = selectedArr.includes(optIdx);
            if (isChecked) optClass += ' selected';
          } else {
            isChecked = (tempChoice === optIdx);
            if (isChecked) optClass += ' selected';
          }
        }

        const inputType = isMultiple ? 'checkbox' : 'radio';
        optionsListHtml += `
          <label class="${optClass}">
            <div class="d-flex align-items-center">
              <input type="${inputType}" name="opt-${quiz.id}" class="form-check-input me-3 mt-0"
                     ${isChecked ? 'checked' : ''} ${isAnswered ? 'disabled' : ''}
                     onchange="QuizViewComponent.selectOption('${quiz.id}', ${optIdx}, ${isMultiple})">
              <span class="font-monospace">${CourseViewComponent.escapeHtml(optText)}</span>
            </div>
          </label>
        `;
      });

      inputInterfaceHtml = `
        ${isMultiple ? '<div class="alert alert-info py-2 small mb-3">📌 此題為<strong>多選題</strong>，請勾選所有正確的選項。</div>' : ''}
        <div class="options-container">
          ${optionsListHtml}
        </div>
      `;
    }

    // 6. 解析區塊
    let feedbackHtml = '';
    if (isAnswered) {
      feedbackHtml = `
        <div class="callout-box ${currRes.isCorrect ? 'callout-success' : 'callout-danger'} mt-3">
          <div class="h6 fw-bold mb-2">
            ${currRes.isCorrect ? '🎉 答對了！太棒了！' : '❌ 答錯了，請參考解析思考正確方式：'}
          </div>
          <div class="mb-2"><strong>正解說明：</strong>${CourseViewComponent.escapeHtml(quiz.explanation)}</div>
          ${quiz.commonMistakeAnalysis ? `<div class="text-muted small"><strong>⚠️ 常見錯誤分析：</strong>${CourseViewComponent.escapeHtml(quiz.commonMistakeAnalysis)}</div>` : ''}
        </div>
      `;
    }

    // 7. 側邊欄各類別完成率摘要
    const categorySummaryHtml = categories.map(cat => {
      const list = QUIZ_DATA.filter(q => q.category === cat.id);
      const ok = list.filter(q => results[q.id]?.isCorrect).length;
      const pct = list.length > 0 ? Math.round((ok / list.length) * 100) : 0;
      return `
        <div class="mb-2">
          <div class="d-flex justify-content-between align-items-center small">
            <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none text-dark fw-semibold" onclick="QuizViewComponent.setCategory('${cat.id}')">
              ${cat.icon} ${cat.title}
            </button>
            <span class="text-muted">${ok}/${list.length}</span>
          </div>
          <div class="progress-bar-custom" style="height: 6px;">
            <div class="progress-bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');

    const locationBadge = quiz.chapterLabel
      ? `<span class="badge bg-light text-dark border">${quiz.chapterLabel}</span>`
      : (quiz.stageId ? `<span class="badge bg-light text-dark border">階段 ${quiz.stageId}</span>` : '');

    return `
      <div class="container-xl py-4">
        ${this.renderHeader(stats, categories.length)}
        ${filterControlsHtml}

        <div class="row g-4">
          <!-- 題目答題主區 -->
          <div class="col-lg-8">
            <div class="quiz-card">
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div class="d-flex flex-wrap align-items-center gap-2">
                  <span class="badge bg-primary-subtle text-primary border border-primary-subtle">${catMeta.icon} ${catMeta.title}</span>
                  <span class="badge bg-primary">${this.typeNames[quiz.type] || '練習題'}</span>
                  ${locationBadge}
                  <span class="badge bg-warning text-dark">${quiz.difficulty}</span>
                </div>
                <div class="text-muted small fw-semibold">
                  第 ${currentIndex + 1} / ${filteredList.length} 題
                </div>
              </div>

              <h2 class="h5 fw-bold mb-3">${CourseViewComponent.escapeHtml(quiz.title)}</h2>
              <p class="mb-3" style="font-size: 1.05rem;">${CourseViewComponent.escapeHtml(quiz.prompt)}</p>

              ${quiz.code ? `
                <div class="code-block-wrapper my-3">
                  <div class="code-header"><span class="code-lang-tag">Python 題目程式碼</span></div>
                  <pre class="code-content"><code>${CourseViewComponent.escapeHtml(quiz.code)}</code></pre>
                </div>
              ` : ''}

              <!-- 作答選項 -->
              <div class="my-3">
                ${inputInterfaceHtml}
              </div>

              <!-- 提交與導航按鈕 -->
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 border-top mt-4">
                <button type="button" class="btn btn-outline-secondary" onclick="QuizViewComponent.prevQuestion()" ${currentIndex === 0 ? 'disabled' : ''}>
                  ← 上一題
                </button>

                <div class="d-flex gap-2">
                  ${!isAnswered ? `
                    <button type="button" class="btn btn-primary-custom" onclick="QuizViewComponent.submitAnswer('${quiz.id}')">
                      確認送出答案
                    </button>
                  ` : `
                    <button type="button" class="btn btn-outline-custom" onclick="QuizViewComponent.retryQuiz('${quiz.id}')">
                      重新挑戰此題
                    </button>
                  `}
                  ${quiz.topicRef ? `
                    <a href="${quiz.topicRef}" class="btn btn-outline-primary btn-sm d-flex align-items-center">
                      📖 複習教材
                    </a>
                  ` : ''}
                </div>

                <button type="button" class="btn btn-primary-custom" onclick="QuizViewComponent.nextQuestion()" ${currentIndex === filteredList.length - 1 ? 'disabled' : ''}>
                  下一題 →
                </button>
              </div>

              <!-- 結果反饋 -->
              ${feedbackHtml}
            </div>
          </div>

          <!-- 側邊欄題目選單與類別統計 -->
          <div class="col-lg-4">
            <div class="card-custom p-3 mb-3">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h4 class="h6 fw-bold mb-0">題號快速導航</h4>
                <span class="small text-muted">篩選共 ${filteredList.length} 題</span>
              </div>
              <div class="d-flex flex-wrap mb-3">
                ${navBadgesHtml}
              </div>
              <div class="border-top pt-2 small text-muted d-flex flex-wrap gap-3">
                <span class="d-inline-flex align-items-center gap-1">
                  <span class="badge bg-success" style="width: 12px; height: 12px; padding: 0;"> </span> 答對
                </span>
                <span class="d-inline-flex align-items-center gap-1">
                  <span class="badge bg-danger" style="width: 12px; height: 12px; padding: 0;"> </span> 答錯
                </span>
                <span class="d-inline-flex align-items-center gap-1">
                  <span class="badge border border-2 border-primary" style="width: 12px; height: 12px; padding: 0;"> </span> 目前題目
                </span>
              </div>
            </div>

            <div class="card-custom p-3">
              <h4 class="h6 fw-bold mb-3 border-bottom pb-2">各主題類別答對進度</h4>
              ${categorySummaryHtml}
              <div class="mt-3 pt-3 border-top">
                <a href="#/lab" class="btn btn-outline-custom btn-sm w-100">
                  🧪 開啟 Python 實驗室測試
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderHeader(stats, categoryCount) {
    return `
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h1 class="h3 fw-bold mb-1">多類別互動練習題庫</h1>
          <p class="text-muted mb-0">涵蓋 ${categoryCount} 大 Python 主題類別、共 ${QUIZ_DATA.length} 道精選題目與 7 種題型，支援分類與錯題重練。</p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <div class="card-custom px-3 py-2 small">
            <span class="text-muted">總成績：</span>
            <span class="fw-bold text-success">${stats.correctCount} 對</span> /
            <span class="fw-bold">${stats.totalAnswered} 已作答</span>
            <span class="badge bg-primary ms-2">正確率 ${stats.accuracy}%</span>
          </div>
        </div>
      </div>
    `;
  },

  _rerender() {
    const container = document.getElementById('main-content');
    if (container) container.innerHTML = this.render();
  },

  setCategory(catId) {
    this.activeCategory = catId;
    this.currentQuizId = null;
    this._rerender();
  },

  setDifficulty(diff) {
    this.activeDifficulty = diff;
    this.currentQuizId = null;
    this._rerender();
  },

  setType(type) {
    this.activeType = type;
    this.currentQuizId = null;
    this._rerender();
  },

  setStatus(status) {
    this.activeStatus = status;
    this.currentQuizId = null;
    this._rerender();
  },

  resetFilters() {
    this.activeCategory = 'all';
    this.activeDifficulty = 'all';
    this.activeType = 'all';
    this.activeStatus = 'all';
    this.currentQuizId = null;
    this._rerender();
  },

  pickRandom() {
    const list = this.getFilteredQuizzes();
    if (list.length <= 1) return;
    const candidates = list.filter(q => q.id !== this.currentQuizId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) {
      this.currentQuizId = chosen.id;
      this._rerender();
    }
  },

  selectOption(quizId, optIdx, isMultiple) {
    const results = StorageManager.getQuizResults();
    if (results[quizId]) return;

    if (isMultiple) {
      let current = this.selectedAnswers[quizId] || [];
      if (!Array.isArray(current)) current = [];
      if (current.includes(optIdx)) {
        current = current.filter(i => i !== optIdx);
      } else {
        current.push(optIdx);
      }
      this.selectedAnswers[quizId] = current;
    } else {
      this.selectedAnswers[quizId] = optIdx;
    }

    this._rerender();
  },

  submitAnswer(quizId) {
    const quiz = QUIZ_DATA.find(q => q.id === quizId);
    if (!quiz) return;

    let isCorrect = false;
    let userAnswer = null;

    if (quiz.type === 'fill') {
      const inputEl = document.getElementById(`fill-input-${quizId}`);
      userAnswer = inputEl ? inputEl.value.trim() : '';
      if (!userAnswer) {
        alert('請先在輸入框中輸入您的答案！');
        return;
      }
      const cleanUser = userAnswer.replace(/\s+/g, '').toLowerCase();
      const cleanAns = String(quiz.answer).replace(/\s+/g, '').toLowerCase();
      isCorrect = (cleanUser === cleanAns);
    } else if (quiz.type === 'multiple') {
      userAnswer = this.selectedAnswers[quizId] || [];
      if (!userAnswer.length) {
        alert('此題為多選題，請至少勾選一個選項！');
        return;
      }
      const sortedUser = [...userAnswer].sort();
      const sortedAns = [...quiz.answer].sort();
      isCorrect = (JSON.stringify(sortedUser) === JSON.stringify(sortedAns));
    } else {
      userAnswer = this.selectedAnswers[quizId];
      if (userAnswer === undefined || userAnswer === null) {
        alert('請先選擇一個選項！');
        return;
      }
      isCorrect = (userAnswer === quiz.answer);
    }

    StorageManager.saveQuizAnswer(quizId, isCorrect, userAnswer);
    this._rerender();
    if (window.App) window.App.updateNavProgress();
  },

  retryQuiz(quizId) {
    const results = StorageManager.getQuizResults();
    delete results[quizId];
    StorageManager._set(STORAGE_KEYS.QUIZ_RESULTS, results);
    delete this.selectedAnswers[quizId];

    this._rerender();
    if (window.App) window.App.updateNavProgress();
  },

  jumpToId(quizId) {
    this.currentQuizId = quizId;
    this._rerender();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  jumpTo(index) {
    const list = this.getFilteredQuizzes();
    if (index >= 0 && index < list.length) {
      this.currentQuizId = list[index].id;
      this._rerender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  prevQuestion() {
    const list = this.getFilteredQuizzes();
    const idx = list.findIndex(q => q.id === this.currentQuizId);
    if (idx > 0) this.jumpTo(idx - 1);
  },

  nextQuestion() {
    const list = this.getFilteredQuizzes();
    const idx = list.findIndex(q => q.id === this.currentQuizId);
    if (idx >= 0 && idx < list.length - 1) this.jumpTo(idx + 1);
  }
};

window.QuizViewComponent = QuizViewComponent;
