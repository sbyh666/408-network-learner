// ===== 408计网记忆助手 - 主逻辑 =====

// ===== SM-2 间隔重复算法 =====
const SM2 = {
  // 初始化卡片状态
  init(cardId) {
    return {
      cardId,
      interval: 0,       // 下次复习间隔（天）
      repetition: 0,     // 连续正确次数
      easeFactor: 2.5,   // 难度因子
      nextReview: 0,     // 下次复习时间戳
      lastReview: 0,     // 上次复习时间
      status: 'new'      // new | learning | review | mastered
    };
  },

  // 评分后更新状态
  // quality: 0(忘了) 3(模糊) 4(记得) 5(秒杀)
  review(state, quality) {
    const now = Date.now();
    state.lastReview = now;

    if (quality < 3) {
      // 忘记了 → 重置
      state.repetition = 0;
      state.interval = 0;
      state.status = 'learning';
    } else {
      // 记住了
      if (state.repetition === 0) {
        state.interval = 1; // 1天后
      } else if (state.repetition === 1) {
        state.interval = 3; // 3天后
      } else {
        state.interval = Math.round(state.interval * state.easeFactor);
      }
      state.repetition++;

      // 更新难度因子
      state.easeFactor = Math.max(1.3,
        state.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
      );

      // 状态更新
      if (state.repetition >= 3 && state.interval >= 21) {
        state.status = 'mastered';
      } else {
        state.status = 'review';
      }
    }

    // 计算下次复习时间
    if (quality < 3) {
      // 忘记了 → 10分钟后重学
      state.nextReview = now + 10 * 60 * 1000;
    } else {
      state.nextReview = now + state.interval * 24 * 60 * 60 * 1000;
    }

    return state;
  },

  // 是否到期需要复习
  isDue(state) {
    return state.nextReview <= Date.now() && state.status !== 'new';
  }
};

// ===== 数据管理 (localStorage 离线版) =====
const Storage = {
  _cache: { progress: {}, bookmarks: [], wrong: [], history: {}, streak: { streak: 0, lastDay: '' } },
  _loaded: false,

  // 从 localStorage 加载
  loadFromServer() {
    StandaloneStorage.migrateFromServer();
    this._cache.progress = StandaloneStorage.getAll();
    this._cache.bookmarks = StandaloneStorage.getBookmarks();
    this._cache.wrong = StandaloneStorage.getWrong();
    this._cache.history = StandaloneStorage.getHistory();
    this._cache.streak = { streak: StandaloneStorage.getStreak(), lastDay: new Date().toISOString().split('T')[0] };
    this._loaded = true;
    return true;
  },

  syncToServer() { return Promise.resolve(); },

  getAll() { return this._cache.progress; },

  get(cardId) { return this._cache.progress[cardId] || null; },

  save(state) {
    this._cache.progress[state.cardId] = state;
    StandaloneStorage.save(state);
    return Promise.resolve();
  },

  getBookmarks() { return this._cache.bookmarks; },

  toggleBookmark(cardId) {
    StandaloneStorage.toggleBookmark(cardId);
    this._cache.bookmarks = StandaloneStorage.getBookmarks();
    return Promise.resolve(this._cache.bookmarks.includes(cardId));
  },

  isBookmarked(cardId) { return this._cache.bookmarks.includes(cardId); },

  getWrong() { return this._cache.wrong; },

  addWrong(cardId) {
    if (!this._cache.wrong.includes(cardId)) this._cache.wrong.push(cardId);
    StandaloneStorage.addWrong(cardId);
    return Promise.resolve();
  },

  removeWrong(cardId) {
    this._cache.wrong = this._cache.wrong.filter(id => id !== cardId);
    StandaloneStorage.removeWrong(cardId);
    return Promise.resolve();
  },

  getHistory() { return this._cache.history; },

  recordStudy() {
    StandaloneStorage.recordStudy();
    this._cache.history = StandaloneStorage.getHistory();
    return Promise.resolve();
  },

  getStreak() { return StandaloneStorage.getStreak(); },

  updateStreak() {
    StandaloneStorage.updateStreak();
    return Promise.resolve();
  },

  reset() {
    StandaloneStorage.reset();
    this._cache = { progress: {}, bookmarks: [], wrong: [], history: {}, streak: { streak: 0, lastDay: '' } };
    return Promise.resolve();
  }
};

// ===== 应用状态 =====
let currentView = 'home';
let studyQueue = [];      // 当前学习队列
let studyIndex = 0;       // 当前卡片索引
let isFlipped = false;     // 卡片是否翻转
let studyMode = '';        // study | review | wrong | bookmark
let sessionRepeatMap = {};      // 本轮卡片重复次数
let sessionUniqueCount = 0;     // 本轮唯一卡片数
let sessionMasteredCount = 0;   // 本轮已掌握卡片数
let sessionMasteredSet = new Set(); // 本轮已掌握集合（去重）

// ===== 首页 =====
function goHome() {
  showView('home');
  document.getElementById('btn-back').classList.add('hidden');
  document.getElementById('page-title').textContent = '408计网记忆助手';
  PlanManager.renderHome();
}

function renderHome() {
  renderStats();
  renderChapters();
  renderBadges();
}

function renderStats() {
  const progress = Storage.getAll();
  const total = KNOWLEDGE_DATA.length;
  const learned = Object.values(progress).filter(s => s.status !== 'new').length;
  const due = Object.values(progress).filter(s => SM2.isDue(s)).length;

  const elTotal=document.getElementById('stat-total'); if(elTotal) elTotal.textContent = total;
  const elLearned=document.getElementById('stat-learned'); if(elLearned) elLearned.textContent = learned;
  const elDue=document.getElementById('stat-due'); if(elDue) elDue.textContent = due;
}

function renderChapters() {
  const container = document.getElementById('chapter-list'); if (!container) return;
  const progress = Storage.getAll();

  container.innerHTML = CHAPTERS.map(ch => {
    const items = KNOWLEDGE_DATA.filter(k => k.chapter === ch.id);
    const learned = items.filter(k => {
      const s = progress[k.id];
      return s && s.status !== 'new';
    }).length;
    const pct = items.length > 0 ? Math.round(learned / items.length * 100) : 0;

    return `
      <div class="chapter-card" onclick="startStudy('${ch.id}')">
        <div class="chapter-icon" style="background:${ch.color}22">${ch.icon}</div>
        <div class="chapter-info">
          <div class="chapter-name">${ch.name}</div>
          <div class="chapter-count">${learned}/${items.length} 已学习</div>
        </div>
        <div class="chapter-progress-bar" style="width:${pct}%"></div>
      </div>
    `;
  }).join('');
}

function renderBadges() {
  const due = Object.values(Storage.getAll()).filter(s => SM2.isDue(s)).length;
  const wrong = Storage.getWrong().length;
  const bookmarks = Storage.getBookmarks().length;

  const dueEl = document.getElementById('review-badge');
  if(dueEl) dueEl.textContent = due;
  if(dueEl) dueEl.style.display = due > 0 ? '' : 'none';

  const wrongEl = document.getElementById('wrong-badge');
  if(wrongEl) wrongEl.textContent = wrong;
  if(wrongEl) wrongEl.style.display = wrong > 0 ? '' : 'none';

  const bmEl = document.getElementById('bookmark-badge');
  if(bmEl) bmEl.textContent = bookmarks;
  if(bmEl) bmEl.style.display = bookmarks > 0 ? '' : 'none';
}

// ===== 学习视图 =====
function startStudy(chapterId) {
  const items = KNOWLEDGE_DATA.filter(k => k.chapter === chapterId);
  studyQueue = shuffleArray([...items]);
  studyIndex = 0;
  studyMode = 'study';
  sessionRepeatMap = {};
  sessionUniqueCount = items.length;
  sessionMasteredCount = 0;
  sessionMasteredSet = new Set();
  showStudyView();
}

function startReview() {
  const due = Object.entries(Storage.getAll())
    .filter(([_, s]) => SM2.isDue(s))
    .map(([id]) => KNOWLEDGE_DATA.find(k => k.id === id))
    .filter(Boolean);

  if (due.length === 0) {
    showToast('🎉 暂时没有需要复习的内容');
    return;
  }

  studyQueue = shuffleArray(due);
  studyIndex = 0;
  studyMode = 'review';
  sessionRepeatMap = {};
  sessionUniqueCount = due.length;
  sessionMasteredCount = 0;
  sessionMasteredSet = new Set();
  showStudyView();
}

function showWrongBook() {
  const wrongIds = Storage.getWrong();
  const items = wrongIds.map(id => KNOWLEDGE_DATA.find(k => k.id === id)).filter(Boolean);

  if (items.length === 0) {
    showToast('📕 错题本是空的，继续保持！');
    return;
  }

  studyQueue = items;
  studyIndex = 0;
  studyMode = 'wrong';
  sessionRepeatMap = {};
  sessionUniqueCount = items.length;
  sessionMasteredCount = 0;
  sessionMasteredSet = new Set();
  showStudyView();
}

function showBookmarks() {
  const bmIds = Storage.getBookmarks();
  const items = bmIds.map(id => KNOWLEDGE_DATA.find(k => k.id === id)).filter(Boolean);

  if (items.length === 0) {
    showToast('⭐ 收藏夹是空的');
    return;
  }

  studyQueue = items;
  studyIndex = 0;
  studyMode = 'bookmark';
  sessionRepeatMap = {};
  sessionUniqueCount = items.length;
  sessionMasteredCount = 0;
  sessionMasteredSet = new Set();
  showStudyView();
}

function showStudyView() {
  showView('study');
  document.getElementById('btn-back').classList.remove('hidden');
  document.getElementById('page-title').textContent = getModeTitle();
  renderCard();
}

function getModeTitle() {
  switch (studyMode) {
    case 'review': return '今日复习';
    case 'wrong': return '错题本';
    case 'bookmark': return '收藏夹';
    default: return studyQueue[0] ? CHAPTERS.find(c => c.id === studyQueue[0].chapter)?.name || '学习' : '学习';
  }
}

function renderCard() {
  if (sessionMasteredCount >= sessionUniqueCount && sessionUniqueCount > 0) {
    showCompletion();
    return;
  }

  const card = studyQueue[studyIndex];
  const chapter = CHAPTERS.find(c => c.id === card.chapter);

  // 重置翻转状态
  isFlipped = false;
  document.getElementById('flashcard').classList.remove('flipped');
  document.getElementById('rating-buttons').classList.add('hidden');

  // 填充卡片内容
  document.getElementById('card-chapter').textContent = chapter ? chapter.name : '';
  document.getElementById('card-type').textContent = TYPE_LABELS[card.type] || card.type;
  document.getElementById('card-type').style.color = TYPE_COLORS[card.type] || '#6C5CE7';
  document.getElementById('card-question').textContent = card.question;
  document.getElementById('card-answer').innerHTML = card.answer;
  document.getElementById('card-context').innerHTML = card.context || '';

  // 收藏状态
  const bmBtn = document.getElementById('btn-bookmark');
  if (Storage.isBookmarked(card.id)) {
    bmBtn.classList.add('bookmarked');
  } else {
    bmBtn.classList.remove('bookmarked');
  }

  // 进度条（按已掌握比例）
  const sessionUniqueSeen = sessionUniqueCount || 1;
  const pct = Math.min(100, Math.round((sessionMasteredCount / sessionUniqueSeen) * 100));
  document.getElementById('progress-fill').style.width = pct + '%';

  // 计数器
  document.getElementById('card-counter').textContent =
    `${sessionMasteredCount} / ${sessionUniqueCount}`;

  // 更新标题中的进度
  const modeTitle = getModeTitle();
  document.getElementById('page-title').textContent =
    `${modeTitle} (${sessionMasteredCount}/${sessionUniqueCount})`;
}

function flipCard() {
  if (isFlipped) return;
  isFlipped = true;
  document.getElementById('flashcard').classList.add('flipped');
  document.getElementById('rating-buttons').classList.remove('hidden');
}

async function rateCard(quality) {
  const card = studyQueue[studyIndex];

  // 更新学习进度
  let state = Storage.get(card.id);
  if (!state) state = SM2.init(card.id);
  SM2.review(state, quality);
  await Storage.save(state);
  await Storage.recordStudy();
  await Storage.updateStreak();

  // 记录错题（仅加入，不自动移除；用户手动清除）
  if (quality < 3) {
    await Storage.addWrong(card.id);

  // 璁板綍浠婃棩宸插
  if (typeof PlanManager !== 'undefined' && studyMode === 'study') {
    PlanManager.addTodayStudied(card.id);
  }
  }

  // 不背单词式：只要不是「记得/秒杀」，就在本轮继续重复出现
  sessionRepeatMap[card.id] = (sessionRepeatMap[card.id] || 0) + 1;
  if (quality < 4) {
    // 未掌握：稍后重复出现，掌握计数不变
    studyQueue.push(card);
  } else if (!sessionMasteredSet.has(card.id)) {
    // 首次被判为掌握：累计一次
    sessionMasteredSet.add(card.id);
    sessionMasteredCount++;
  }

  // 下一张
  studyIndex++;
  renderCard();
}

async function toggleBookmark() {
  const card = studyQueue[studyIndex];
  const isNow = await Storage.toggleBookmark(card.id);
  const bmBtn = document.getElementById('btn-bookmark');
  if (isNow) {
    bmBtn.classList.add('bookmarked');
    showToast('⭐ 已收藏');
  } else {
    bmBtn.classList.remove('bookmarked');
    showToast('已取消收藏');
  }
}

function showCompletion() {
  if (typeof PlanManager!=='undefined' && studyMode==='study') PlanManager.markDayCompleted();
  const container = document.getElementById('view-study');
  const modeName = getModeTitle();

  container.innerHTML = `
    <div class="empty-state" style="padding-top:100px">
      <div class="empty-icon">🎉</div>
      <h2 style="margin-bottom:12px">${modeName}完成！</h2>
      <p>本轮已真正掌握 ${sessionMasteredCount} / ${sessionUniqueCount} 个知识点</p>
      <p style="margin-top:8px;color:var(--primary-light)">间隔复习算法已安排后续复习计划</p>
      <button class="action-btn" style="margin-top:32px;max-width:200px;padding:16px;flex-direction:row;gap:8px" onclick="goHome()">
        <span>返回首页</span>
      </button>
    </div>
  `;

  // 保存进度条
  document.getElementById('progress-fill').style.width = '100%';
}

// ===== 统计视图 =====
function showStats() {
  showView('stats');
  document.getElementById('btn-back').classList.remove('hidden');
  document.getElementById('page-title').textContent = '学习统计';
  renderStatsView();
}

function renderStatsView() {
  const progress = Storage.getAll();
  const all = Object.values(progress);

  // 总览
  const learned = all.filter(s => s.status !== 'new').length;
  const mastered = all.filter(s => s.status === 'mastered').length;
  const totalReviews = all.reduce((sum, s) => sum + s.repetition, 0);
  const correctReviews = all.filter(s => s.repetition > 0).length;
  const accuracy = totalReviews > 0 ? Math.round(correctReviews / (all.filter(s => s.lastReview > 0).length || 1) * 100) : 0;

  document.getElementById('ov-learned').textContent = learned;
  document.getElementById('ov-mastered').textContent = mastered;
  document.getElementById('ov-accuracy').textContent = accuracy + '%';
  document.getElementById('ov-streak').textContent = Storage.getStreak();

  // 各章节进度
  const progContainer = document.getElementById('chapter-progress');
  progContainer.innerHTML = CHAPTERS.map(ch => {
    const items = KNOWLEDGE_DATA.filter(k => k.chapter === ch.id);
    const done = items.filter(k => {
      const s = progress[k.id];
      return s && s.status !== 'new';
    }).length;
    const pct = items.length > 0 ? Math.round(done / items.length * 100) : 0;

    return `
      <div class="ch-prog-item">
        <div class="ch-prog-header">
          <span class="ch-prog-name">${ch.icon} ${ch.name}</span>
          <span class="ch-prog-pct">${pct}%</span>
        </div>
        <div class="ch-prog-bar">
          <div class="ch-prog-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  // 学习趋势（近7天）
  const history = Storage.getHistory();
  const trendContainer = document.getElementById('trend-chart');
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toISOString().split('T')[0];
    const label = (d.getMonth() + 1) + '/' + d.getDate();
    days.push({ key, label, count: history[key] || 0 });
  }

  const maxCount = Math.max(...days.map(d => d.count), 1);

  trendContainer.innerHTML = days.map(d => `
    <div class="trend-bar" style="height:${Math.max(d.count / maxCount * 80, 4)}px">
      <span class="trend-count">${d.count > 0 ? d.count : ''}</span>
      <span class="trend-label">${d.label}</span>
    </div>
  `).join('');
}

function confirmReset() {
  const overlay = document.createElement('div');
  overlay.className = 'dialog-overlay';
  overlay.innerHTML = `
    <div class="dialog">
      <h3>⚠️ 重置所有进度</h3>
      <p>此操作将清除所有学习记录、收藏和错题本，且不可恢复。确定要继续吗？</p>
      <div class="dialog-actions">
        <button class="dialog-cancel" onclick="this.closest('.dialog-overlay').remove()">取消</button>
        <button class="dialog-confirm" onclick="doReset()">确认重置</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

async function doReset() {
  await Storage.reset();
  document.querySelector('.dialog-overlay')?.remove();
  showToast('✅ 已重置所有进度');
  goHome();
}

// ===== 工具函数 =====
function showView(name) {
  document.querySelectorAll('.view').forEach(v => {
    v.classList.remove('active');
    v.style.display = 'none';
  });
  const view = document.getElementById('view-' + name);
  if (view) {
    view.classList.add('active');
    view.style.display = 'block';
    // 重建study view结构（如果被completion替换了）
    if (name === 'study' && !view.querySelector('.card-container')) {
      rebuildStudyView(view);
    }
  }
  currentView = name;
}

function rebuildStudyView(container) {
  container.innerHTML = `
    <div class="progress-bar"><div id="progress-fill" class="progress-fill"></div></div>
    <div class="card-container">
      <div id="flashcard" class="flashcard" onclick="flipCard()">
        <div class="card-front">
          <span class="card-chapter" id="card-chapter"></span>
          <div class="card-type" id="card-type"></div>
          <h2 class="card-question" id="card-question"></h2>
          <p class="card-hint">点击卡片查看解析</p>
          <p class="card-hint" style="color:var(--primary-light)">未掌握的卡片会重复出现，直到你点「记得/秒杀」</p>
        </div>
        <div class="card-back">
          <div class="card-answer" id="card-answer"></div>
          <div class="card-context" id="card-context"></div>
        </div>
      </div>
    </div>
    <div class="card-actions">
      <button class="icon-btn" id="btn-bookmark" onclick="toggleBookmark()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
      </button>
    </div>
    <div id="rating-buttons" class="rating-buttons hidden">
      <button class="rate-btn rate-again" onclick="rateCard(0)"><span class="rate-emoji">😵</span><span>忘了</span></button>
      <button class="rate-btn rate-hard" onclick="rateCard(3)"><span class="rate-emoji">😰</span><span>模糊</span></button>
      <button class="rate-btn rate-good" onclick="rateCard(4)"><span class="rate-emoji">😊</span><span>记得</span></button>
      <button class="rate-btn rate-easy" onclick="rateCard(5)"><span class="rate-emoji">😎</span><span>秒杀</span></button>
    </div>
    <div id="card-counter" class="card-counter"></div>
  `;
}

function showToast(message) {
  // 移除旧的
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ===== 键盘快捷键 =====
document.addEventListener('keydown', (e) => {
  if (currentView !== 'study') return;

  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (!isFlipped) flipCard();
  }

  if (isFlipped) {
    switch (e.key) {
      case '1': rateCard(0); break;
      case '2': rateCard(3); break;
      case '3': rateCard(4); break;
      case '4': rateCard(5); break;
    }
  }
});

// ===== 触摸滑动支持 =====
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (currentView !== 'study' || !isFlipped) return;

  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  // 水平滑动距离 > 50px 且 水平 > 垂直
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) {
      // 左滑 → 忘了
      rateCard(0);
    } else {
      // 右滑 → 记得
      rateCard(4);
    }
  }
}, { passive: true });

// ===== 初始化 =====
async function appInit() {
  // 从服务器加载数据
  showToast('欢迎回来！');
  await Storage.loadFromServer();

  // 确保初始状态正确：只显示首页
  document.querySelectorAll('.view').forEach(v => {
    v.style.display = 'none';
  });
  const homeView = document.getElementById('view-home');
  if (homeView) {
    homeView.style.display = 'block';
    homeView.classList.add('active');
  }
  PlanManager.renderHome();
}










