
// ===== Standalone Storage (localStorage only, for APK/PWA) =====
const StandaloneStorage = {
  KEYS: {
    progress: 'net408_progress',
    bookmarks: 'net408_bookmarks',
    wrong: 'net408_wrong',
    history: 'net408_history',
    streak: 'net408_streak'
  },
  _read(key){ try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  _write(key, val){ localStorage.setItem(key, JSON.stringify(val)); },

  getAll(){ return this._read(this.KEYS.progress) || {}; },
  get(cardId){ return this.getAll()[cardId] || null; },
  save(state){ var p = this.getAll(); p[state.cardId] = state; this._write(this.KEYS.progress, p); },

  getBookmarks(){ return this._read(this.KEYS.bookmarks) || []; },
  isBookmarked(cardId){ return this.getBookmarks().includes(cardId); },
  toggleBookmark(cardId){
    var bm = this.getBookmarks();
    if (bm.includes(cardId)) bm = bm.filter(function(id){ return id !== cardId; });
    else bm.push(cardId);
    this._write(this.KEYS.bookmarks, bm);
    return bm.includes(cardId);
  },

  getWrong(){ return this._read(this.KEYS.wrong) || []; },
  addWrong(cardId){ var w = this.getWrong(); if (!w.includes(cardId)){ w.push(cardId); this._write(this.KEYS.wrong, w); } },
  removeWrong(cardId){ var w = this.getWrong().filter(function(id){ return id !== cardId; }); this._write(this.KEYS.wrong, w); },

  getHistory(){ return this._read(this.KEYS.history) || {}; },
  recordStudy(){
    var h = this.getHistory();
    var today = new Date().toISOString().split('T')[0];
    h[today] = (h[today] || 0) + 1;
    this._write(this.KEYS.history, h);
  },

  getStreak(){
    var d = this._read(this.KEYS.streak) || { streak: 0, lastDay: '' };
    var today = new Date().toISOString().split('T')[0];
    var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (d.lastDay === today) return d.streak;
    if (d.lastDay === yesterday) return d.streak;
    return 0;
  },
  updateStreak(){
    var d = this._read(this.KEYS.streak) || { streak: 0, lastDay: '' };
    var today = new Date().toISOString().split('T')[0];
    if (d.lastDay === today) return;
    var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    d.streak = (d.lastDay === yesterday) ? d.streak + 1 : 1;
    d.lastDay = today;
    this._write(this.KEYS.streak, d);
  },

  reset(){
    var self = this;
    Object.values(this.KEYS).forEach(function(k){ localStorage.removeItem(k); });
  },

  // Sync from old Storage format if exists
  migrateFromServer(){
    var oldProgress = this._read('net408_progress');
    if (!oldProgress) {
      // Check if there's data in the old server format
      try {
        var cached = localStorage.getItem('network408_cache');
        if (cached) {
          var data = JSON.parse(cached);
          if (data.progress) this._write(this.KEYS.progress, data.progress);
          if (data.bookmarks) this._write(this.KEYS.bookmarks, data.bookmarks);
          if (data.wrong) this._write(this.KEYS.wrong, data.wrong);
          if (data.history) this._write(this.KEYS.history, data.history);
          if (data.streak) this._write(this.KEYS.streak, data.streak);
        }
      } catch(e){}
    }
  }
};

// Auto-migrate on load
StandaloneStorage.migrateFromServer();
