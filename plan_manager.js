// Plan manager - clean two-card home
const PlanManager = {
  PLAN_KEY: 'network408_plan_v1',
  COMPLETED_KEY: 'network408_plan_completed_v1',

  TODAY_KEY: 'network408_today_studied',
  getTodayStudied(){
    try { 
      const d = JSON.parse(localStorage.getItem(this.TODAY_KEY)); 
      if (d && d.date === this.todayStr()) return d.cards || [];
    } catch(e){}
    return [];
  },
  addTodayStudied(cardId){
    const today = this.todayStr();
    let d = { date: today, cards: [] };
    try { d = JSON.parse(localStorage.getItem(this.TODAY_KEY)) || d; } catch(e){}
    if (d.date !== today) d = { date: today, cards: [] };
    if (!d.cards.includes(cardId)) d.cards.push(cardId);
    localStorage.setItem(this.TODAY_KEY, JSON.stringify(d));
  },
  getTodayProgress(){
    const plan = this.getPlan();
    if (!plan) return { studied: 0, goal: 15 };
    return { studied: this.getTodayStudied().length, goal: plan.dailyGoal || 15 };
  },
  getPlan(){ try { return JSON.parse(localStorage.getItem(this.PLAN_KEY)); } catch { return null; } },
  savePlan(p){ localStorage.setItem(this.PLAN_KEY, JSON.stringify(p)); },
  getCompletedDays(){ try { return JSON.parse(localStorage.getItem(this.COMPLETED_KEY)) || []; } catch { return []; } },
  markDayCompleted(){ const t=this.todayStr(); const l=this.getCompletedDays(); if(!l.includes(t)){ l.push(t); localStorage.setItem(this.COMPLETED_KEY, JSON.stringify(l)); } },
  clearPlan(){ localStorage.removeItem(this.PLAN_KEY); localStorage.removeItem(this.COMPLETED_KEY); },
  todayStr(){ return new Date().toISOString().split('T')[0]; },
  total(){ return KNOWLEDGE_DATA.length; },
  learned(){ return Object.values(Storage.getAll()).filter(s => s.status !== 'new').length; },
  remaining(){ return Math.max(0, this.total() - this.learned()); },
  plannedDays(p){ if (!p || !p.dailyGoal) return 0; return Math.max(1, Math.ceil(this.remaining()/p.dailyGoal)); },
  planProgressPercent(p){
    if (!p) return 0;
    const learned=this.learned();
    const total=this.total();
    return total>0?Math.round(learned/total*100):0;
  },
  getDailyCards(p){
    if (!p) return [];
    const todayStudied = this.getTodayStudied();
    const dueCards=Object.entries(Storage.getAll())
      .filter(([_,s])=>SM2.isDue(s))
      .map(([id])=>KNOWLEDGE_DATA.find(k=>k.id===id))
      .filter(Boolean)
      .filter(c => !todayStudied.includes(c.id));
    const newCards=KNOWLEDGE_DATA.filter(k=>{
      const s=Storage.get(k.id);
      return (!s || s.status==='new') && !todayStudied.includes(k.id);
    });
    const goal=p.dailyGoal||15;
    const result=[];
    for (const c of dueCards){ if (result.length>=goal) break; result.push(c); }
    for (const c of newCards){ if (result.length>=goal) break; if (!result.some(r=>r.id===c.id)) result.push(c); }
    return result;
  },
  async init(){
    try { if (typeof appInit==='function') await appInit(); } catch(e){ console.error('app init failed', e); }
    const plan=this.getPlan();
    if (!plan) this.renderSplash(); else this.renderHome();
  },

  // ===== 进入页：选计划 =====
  renderSplash(){
    showView('home');
    const titleEl=document.getElementById('page-title');
    const settingsBtn=document.getElementById('btn-settings');
    if (titleEl) titleEl.textContent='408 计网记忆助手';
    if (settingsBtn) settingsBtn.style.display='none';
    document.getElementById('btn-back').classList.add('hidden');
    const home=document.getElementById('view-home');
    home.innerHTML=`
      <div class="splash-hero">
        <div class="splash-icon">🧠</div>
        <h1>让计网像记单词一样简单</h1>
        <p>每天一小节，稳步拿下408</p>
      </div>
      <div class="plan-select">
        <div class="section-title">选择每日学习量</div>
        <div class="plan-options">
          <button class="plan-option" onclick="PlanManager.startPlan(10)"><span class="plan-num">10</span><span class="plan-label">张/天</span></button>
          <button class="plan-option active" onclick="PlanManager.startPlan(15)"><span class="plan-num">15</span><span class="plan-label">张/天</span><span class="plan-tag">推荐</span></button>
          <button class="plan-option" onclick="PlanManager.startPlan(20)"><span class="plan-num">20</span><span class="plan-label">张/天</span></button>
        </div>
      </div>
    `;
  },
  startPlan(dailyGoal){
    const plan=this.getPlan()||{};
    plan.dailyGoal=dailyGoal;
    plan.totalDays=this.plannedDays({dailyGoal});
    if (!plan.startDate) plan.startDate=this.todayStr();
    this.savePlan(plan);
    this.renderHome();
    showToast('✅ 计划已创建');
  },

  // ===== 主页：两张卡片入口 =====
  renderHome(){
    showView('home');
    const titleEl=document.getElementById('page-title');
    const settingsBtn=document.getElementById('btn-settings');
    if (titleEl) titleEl.textContent='408 计网记忆助手';
    if (settingsBtn) settingsBtn.style.display='';
    document.getElementById('btn-back').classList.add('hidden');
    const home=document.getElementById('view-home');
    const plan=this.getPlan();
    const cards=this.getDailyCards(plan);
    const progressPct=this.planProgressPercent(plan);
    home.innerHTML=`
      <div class="home-stats">
        <div class="stat-pill"><span class="stat-val">${plan?plan.dailyGoal:'-'}</span><span class="stat-lbl">每日</span></div>
        <div class="stat-pill"><span class="stat-val">${this.learned()}</span><span class="stat-lbl">已学</span></div>
        <div class="stat-pill"><span class="stat-val">${progressPct}%</span><span class="stat-lbl">进度</span></div>
      </div>
      <div class="entry-cards">
        <div class="entry-card" onclick="PlanManager.renderDailyPreview()">
          <div class="entry-icon">📅</div>
          <div class="entry-title">今日任务</div>
          <div class="entry-desc">${cards.length}张卡片待学习</div>
          <div class="entry-arrow">›</div>
        </div>
        <div class="entry-card" onclick="PlanManager.renderChaptersPreview()">
          <div class="entry-icon">📚</div>
          <div class="entry-title">计算机网络知识点</div>
          <div class="entry-desc">${CHAPTERS.length}个章节 · ${this.total()}张卡片</div>
          <div class="entry-arrow">›</div>
        </div>
      </div>
      <div class="quick-entries">
        <div class="quick-entry" onclick="showWrongBook()">
          <span class="quick-icon">📕</span>
          <span class="quick-label">错题本</span>
          <span class="badge" id="wrong-badge">0</span>
        </div>
        <div class="quick-entry" onclick="showBookmarks()">
          <span class="quick-icon">⭐</span>
          <span class="quick-label">收藏夹</span>
          <span class="badge" id="bookmark-badge">0</span>
        </div>
      </div>
      <div class="bottom-actions">
        <button class="bottom-btn primary" onclick="PlanManager.startDailyStudy()">' +
          (PlanManager.getTodayStudied().length >= (plan ? plan.dailyGoal : 15) ? '\u{1f389} \u4eca\u65e5\u4efb\u52a1\u5df2\u5b8c\u6210 \u518d\u6765\u4e00\u7ec4' : '\u5f00\u59cb\u4eca\u65e5\u4efb\u52a1') +
        </button>
        <button class="bottom-btn secondary" onclick="startReview()">复习</button>
      </div>
    `;
    // Update badge counts from Storage
    var wrongIds = Storage.getWrong();
    var bmIds = Storage.getBookmarks();
    var dueCount = Object.values(Storage.getAll()).filter(function(s){return SM2.isDue(s);}).length;
    var wb = document.getElementById('wrong-badge');
    if(wb){wb.textContent=wrongIds.length;wb.style.display=wrongIds.length>0?'':'none';}
    var bb = document.getElementById('bookmark-badge');
    if(bb){bb.textContent=bmIds.length;bb.style.display=bmIds.length>0?'':'none';}
  },

  // ===== 今日任务预览 =====
  renderDailyPreview(){
    const plan=this.getPlan();
    const cards=this.getDailyCards(plan);
    const titleEl=document.getElementById('page-title');
    if (titleEl) titleEl.textContent='今日任务';
    document.getElementById('btn-back').classList.remove('hidden');
    const home=document.getElementById('view-home');
    var list = cards.map(function(c,i){
      var ch=CHAPTERS.find(function(x){return x.id===c.chapter;});
      return '<div class="preview-card clickable" onclick="PlanManager.previewCard(\''+c.id+'\')"><div class="preview-num">'+(i+1)+'</div><div class="preview-icon" style="background:'+(ch?ch.color:'#8B7CF6')+'22">'+(ch?ch.icon:'')+'</div><div class="preview-info"><div class="preview-title">'+c.question+'</div><div class="preview-sub">'+(ch?ch.name:'')+'</div></div><div class="entry-arrow">›</div></div>';
    }).join('');
    if (cards.length===0) list='<div class="empty-hint">🎉 今日任务已完成</div>';
    home.innerHTML=`
      <div class="section-block" style="padding-top:16px">
        <div class="preview-list">${list}</div>
      </div>
      <div class="bottom-actions">
        <button class="bottom-btn primary" onclick="PlanManager.startDailyStudy()">开始学习</button>
        <button class="bottom-btn secondary" onclick="PlanManager.renderHome()">返回</button>
      </div>
    `;
  },renderChaptersPreview(){
    const titleEl=document.getElementById('page-title');
    if (titleEl) titleEl.textContent='计算机网络知识点';
    document.getElementById('btn-back').classList.remove('hidden');
    const home=document.getElementById('view-home');
    const progress=Storage.getAll();
    var list = CHAPTERS.map(function(ch){
      var items=KNOWLEDGE_DATA.filter(function(k){return k.chapter===ch.id;});
      var learned=items.filter(function(k){var s=progress[k.id]; return s && s.status!=='new';}).length;
      var pct=items.length>0?Math.round(learned/items.length*100):0;
      return '<div class="preview-card clickable" onclick="PlanManager.renderChapterDetail(\''+ch.id+'\')"><div class="preview-icon" style="background:'+ch.color+'22">'+ch.icon+'</div><div class="preview-info"><div class="preview-title">'+ch.name+'</div><div class="preview-sub">'+items.length+'张卡片 · '+learned+'已学</div></div><div class="preview-pct">'+pct+'%</div><div class="entry-arrow">›</div></div>';
    }).join('');
    home.innerHTML=`
      <div class="section-block" style="padding-top:16px">
        <div class="preview-list">${list}</div>
      </div>
    `;
  },

  // ===== 章节详情：该章节所有卡片 =====
  renderChapterDetail(chapterId){
    const ch=CHAPTERS.find(function(c){return c.id===chapterId;});
    const items=KNOWLEDGE_DATA.filter(function(k){return k.chapter===chapterId;});
    const titleEl=document.getElementById('page-title');
    if (titleEl) titleEl.textContent=ch?ch.name:'章节详情';
    document.getElementById('btn-back').classList.remove('hidden');
    const home=document.getElementById('view-home');
    const progress=Storage.getAll();
    var list = items.map(function(c,i){
      var s=progress[c.id];
      var status=s?s.status:'new';
      var statusLabel=status==='mastered'?'✅ 已掌握':status==='review'?'🔄 复习中':status==='learning'?'📖 学习中':'🆕 未学';
      return '<div class="preview-card clickable" onclick="PlanManager.previewCard(\''+c.id+'\')"><div class="preview-num">'+(i+1)+'</div><div class="preview-info"><div class="preview-title">'+c.question+'</div><div class="preview-sub">'+(TYPE_LABELS[c.type]||c.type)+' · '+statusLabel+'</div></div><div class="entry-arrow">›</div></div>';
    }).join('');
    home.innerHTML=`
      <div class="section-block" style="padding-top:16px">
        <div class="preview-list">${list}</div>
      </div>
      <div class="bottom-actions">
        <button class="bottom-btn primary" onclick="startStudy('${chapterId}')">开始学习本章</button>
        <button class="bottom-btn secondary" onclick="PlanManager.renderChaptersPreview()">返回</button>
      </div>
    `;
  },renderSettings(){
    const plan=this.getPlan();
    showView('home');
    const titleEl=document.getElementById('page-title');
    const settingsBtn=document.getElementById('btn-settings');
    if (titleEl) titleEl.textContent='设置';
    if (settingsBtn) settingsBtn.style.display='none';
    document.getElementById('btn-back').classList.remove('hidden');
    const home=document.getElementById('view-home');
    home.innerHTML=`
      <div class="splash-hero small">
        <div class="splash-icon">⚙️</div>
        <h1>设置学习计划</h1>
        <p>修改每日学习量，计划天数自动重算</p>
      </div>
      <div class="plan-select">
        <div class="section-title">每日目标</div>
        <div class="plan-options">
          <button class="plan-option ${plan&&plan.dailyGoal===10?'active':''}" onclick="PlanManager.updateGoal(10)"><span class="plan-num">10</span><span class="plan-label">张/天</span></button>
          <button class="plan-option ${plan&&plan.dailyGoal===15?'active':''}" onclick="PlanManager.updateGoal(15)"><span class="plan-num">15</span><span class="plan-label">张/天</span></button>
          <button class="plan-option ${plan&&plan.dailyGoal===20?'active':''}" onclick="PlanManager.updateGoal(20)"><span class="plan-num">20</span><span class="plan-label">张/天</span></button>
        </div>
      </div>
      <div style="padding:0 20px">
        <button class="bottom-btn secondary" style="width:100%;margin-top:16px" onclick="PlanManager.clearPlan();PlanManager.renderSplash()">清除计划重新开始</button>
      </div>
    `;
  },
  updateGoal(dailyGoal){
    const plan=this.getPlan()||{startDate:this.todayStr()};
    plan.dailyGoal=dailyGoal;
    plan.totalDays=this.plannedDays(plan);
    this.savePlan(plan);
    this.renderHome();
    showToast('已切换为每天 '+dailyGoal+' 张');
  },
  // ===== 卡片预览 =====
  previewCard(cardId){
    const card=KNOWLEDGE_DATA.find(k=>k.id===cardId);
    if(!card) return;
    const ch=CHAPTERS.find(c=>c.id===card.chapter);
    const isBookmarked=Storage.isBookmarked(cardId);
    const overlay=document.createElement('div');
    overlay.className='card-preview-overlay';
    overlay.innerHTML=`
      <div class="card-preview-modal">
        <div class="card-preview-header">
          <span class="preview-tag" style="background:'+(ch?ch.color:'#8B7CF6')+'22;color:'+(ch?ch.color:'#8B7CF6')+'">'+(ch?ch.icon:'')+' '+(ch?ch.name:'')+'</span>
          <button class="preview-close" onclick="this.closest('.card-preview-overlay').remove()">✕</button>
        </div>
        <div class="card-preview-question">${card.question}</div>
        <div class="card-preview-answer">${card.answer}</div>
        <div class="card-preview-context">${card.context||''}</div>
        <div class="card-preview-actions">
          <button class="preview-bm-btn ${isBookmarked?'active':''}" onclick="PlanManager.togglePreviewBookmark('${cardId}',this)">
            ${isBookmarked?'⭐ 已收藏':'☆ 收藏'}
          </button>
        </div>
      </div>
    `;
    overlay.addEventListener('click',function(e){if(e.target===overlay)overlay.remove();});
    document.body.appendChild(overlay);
  },
  async togglePreviewBookmark(cardId,btn){
    const isNow=await Storage.toggleBookmark(cardId);
    if(isNow){btn.classList.add('active');btn.textContent='⭐ 已收藏';showToast('⭐ 已收藏');}
    else{btn.classList.remove('active');btn.textContent='☆ 收藏';showToast('已取消收藏');}
  },
  startDailyStudy(){
    const plan=this.getPlan();
    const cards=this.getDailyCards(plan);
    if (!cards.length){ this.markDayCompleted(); showToast('🎉 今日任务已完成'); return; }
    studyQueue=[...cards];
    studyIndex=0;
    studyMode='study';
    sessionRepeatMap={};
    sessionUniqueCount=cards.length;
    sessionMasteredCount=0;
    sessionMasteredSet=new Set();
    showStudyView();
  }
};
document.addEventListener('DOMContentLoaded', function(){ try { PlanManager.init(); } catch(e){ console.error('PlanManager init failed', e); } });
