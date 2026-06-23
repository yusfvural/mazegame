// === Achievement System ===

class AchievementSystem {
  constructor() {
    this.achievements = this.defineAchievements();
    this.progress = this.loadProgress();
    this.listeners = [];
  }

  defineAchievements() {
    return {
      // Speed achievements
      speedster: {
        id: 'speedster',
        name: 'Hız Canavarı',
        description: 'Bir haritayı 30 saniyeden kısa sürede tamamla',
        icon: '⚡',
        category: 'speed',
        check: (stats) => stats.time > 0 && stats.time <= 30,
        rarity: 'rare'
      },
      lightning: {
        id: 'lightning',
        name: 'Şimşek Hızı',
        description: 'Bir haritayı 15 saniyeden kısa sürede tamamla',
        icon: '⚡⚡',
        category: 'speed',
        check: (stats) => stats.time > 0 && stats.time <= 15,
        rarity: 'epic'
      },
      
      // Efficiency achievements
      efficient: {
        id: 'efficient',
        name: 'Verimli Hareket',
        description: 'Bir haritayı 50 hamlede tamamla',
        icon: '🎯',
        category: 'efficiency',
        check: (stats) => stats.moves > 0 && stats.moves <= 50,
        rarity: 'common'
      },
      perfectPath: {
        id: 'perfectPath',
        name: 'Mükemmel Yol',
        description: 'Bir haritayı 30 hamlede tamamla',
        icon: '🏆',
        category: 'efficiency',
        check: (stats) => stats.moves > 0 && stats.moves <= 30,
        rarity: 'legendary'
      },
      
      // Completion achievements
      firstWin: {
        id: 'firstWin',
        name: 'İlk Zafer',
        description: 'İlk haritanı tamamla',
        icon: '🎉',
        category: 'completion',
        check: (stats) => stats.totalWins >= 1,
        rarity: 'common'
      },
      mapMaster: {
        id: 'mapMaster',
        name: 'Harita Ustası',
        description: 'Tüm haritaları en az bir kez tamamla',
        icon: '🗺️',
        category: 'completion',
        check: (stats) => stats.uniqueMaps >= 12,
        rarity: 'epic'
      },
      century: {
        id: 'century',
        name: 'Yüzüncü Zafer',
        description: '100 harita tamamla',
        icon: '💯',
        category: 'completion',
        check: (stats) => stats.totalWins >= 100,
        rarity: 'legendary'
      },
      
      // Cheese achievements
      cheeseCollector: {
        id: 'cheeseCollector',
        name: 'Peynir Koleksiyoncusu',
        description: 'Toplam 100 peynir topla',
        icon: '🧀',
        category: 'cheese',
        check: (stats) => stats.totalCheese >= 100,
        rarity: 'common'
      },
      cheeseLord: {
        id: 'cheeseLord',
        name: 'Peynir Lordu',
        description: 'Toplam 1000 peynir topla',
        icon: '🧀👑',
        category: 'cheese',
        check: (stats) => stats.totalCheese >= 1000,
        rarity: 'legendary'
      },
      
      // Multiplayer achievements
      socialPlayer: {
        id: 'socialPlayer',
        name: 'Sosyal Oyuncu',
        description: 'İlk çok oyunculu maçını tamamla',
        icon: '👥',
        category: 'multiplayer',
        check: (stats) => stats.multiplayerGames >= 1,
        rarity: 'common'
      },
      champion: {
        id: 'champion',
        name: 'Şampiyon',
        description: 'Çok oyunculu modda 10 kez birinci ol',
        icon: '🏅',
        category: 'multiplayer',
        check: (stats) => stats.multiplayerWins >= 10,
        rarity: 'rare'
      },
      legendary: {
        id: 'legendary',
        name: 'Efsane',
        description: 'Çok oyunculu modda 50 kez birinci ol',
        icon: '👑',
        category: 'multiplayer',
        check: (stats) => stats.multiplayerWins >= 50,
        rarity: 'legendary'
      },
      
      // AI achievements
      aiObserver: {
        id: 'aiObserver',
        name: 'AI Gözlemcisi',
        description: 'AI\'yı 10 kez izle',
        icon: '🤖',
        category: 'ai',
        check: (stats) => stats.aiWatched >= 10,
        rarity: 'common'
      },
      
      // Special achievements
      persistent: {
        id: 'persistent',
        name: 'Azimli',
        description: 'Bir haritayı 200 hamleden fazla yaparak tamamla',
        icon: '💪',
        category: 'special',
        check: (stats) => stats.moves > 200,
        rarity: 'rare'
      },
      explorer: {
        id: 'explorer',
        name: 'Kaşif',
        description: 'Her haritada en az 3 galibiyet kazan',
        icon: '🔍',
        category: 'special',
        check: (stats) => this.checkAllMapsMinWins(stats, 3),
        rarity: 'epic'
      },
      nightOwl: {
        id: 'nightOwl',
        name: 'Gece Kuşu',
        description: 'Gece saat 00:00-05:00 arası oyun tamamla',
        icon: '🦉',
        category: 'special',
        check: (stats) => {
          const hour = new Date().getHours();
          return stats.lastWinTime && hour >= 0 && hour < 5;
        },
        rarity: 'rare'
      },
      earlyBird: {
        id: 'earlyBird',
        name: 'Sabah Kuşu',
        description: 'Sabah saat 05:00-07:00 arası oyun tamamla',
        icon: '🐦',
        category: 'special',
        check: (stats) => {
          const hour = new Date().getHours();
          return stats.lastWinTime && hour >= 5 && hour < 7;
        },
        rarity: 'rare'
      },
      streaker: {
        id: 'streaker',
        name: 'Seri Kazanan',
        description: 'Arka arkaya 5 oyun kazan',
        icon: '🔥',
        category: 'special',
        check: (stats) => stats.winStreak >= 5,
        rarity: 'epic'
      },
      comeback: {
        id: 'comeback',
        name: 'Geri Dönüş',
        description: 'Çok oyunculu modda son anda kazanan ol',
        icon: '🎭',
        category: 'special',
        check: (stats) => stats.comebackWins >= 1,
        rarity: 'epic'
      }
    };
  }

  checkAllMapsMinWins(stats, minWins) {
    if (!stats.mapWins) return false;
    let mapsWithMinWins = 0;
    for (let i = 0; i < 12; i++) {
      if ((stats.mapWins[i] || 0) >= minWins) {
        mapsWithMinWins++;
      }
    }
    return mapsWithMinWins >= 12;
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem('achievementProgress');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load achievement progress:', e);
    }
    
    return {
      unlocked: {},
      stats: {
        totalWins: 0,
        totalCheese: 0,
        totalMoves: 0,
        totalTime: 0,
        uniqueMaps: 0,
        completedMaps: new Set(),
        mapWins: {},
        bestTimes: {},
        bestMoves: {},
        multiplayerGames: 0,
        multiplayerWins: 0,
        aiWatched: 0,
        winStreak: 0,
        currentStreak: 0,
        lastWinTime: null,
        comebackWins: 0
      }
    };
  }

  saveProgress() {
    try {
      const saveData = {
        unlocked: this.progress.unlocked,
        stats: {
          ...this.progress.stats,
          completedMaps: Array.from(this.progress.stats.completedMaps)
        }
      };
      localStorage.setItem('achievementProgress', JSON.stringify(saveData));
    } catch (e) {
      console.error('Failed to save achievement progress:', e);
    }
  }

  recordGameComplete(gameStats) {
    const stats = this.progress.stats;
    
    // Update basic stats
    stats.totalWins++;
    stats.totalMoves += gameStats.moves || 0;
    stats.totalTime += gameStats.time || 0;
    stats.totalCheese += gameStats.cheeseCollected || 0;
    stats.lastWinTime = Date.now();
    
    // Track unique maps
    if (!stats.completedMaps.has(gameStats.mapId)) {
      stats.completedMaps.add(gameStats.mapId);
      stats.uniqueMaps = stats.completedMaps.size;
    }
    
    // Track map-specific wins
    stats.mapWins[gameStats.mapId] = (stats.mapWins[gameStats.mapId] || 0) + 1;
    
    // Track best times
    if (!stats.bestTimes[gameStats.mapId] || gameStats.time < stats.bestTimes[gameStats.mapId]) {
      stats.bestTimes[gameStats.mapId] = gameStats.time;
    }
    
    // Track best moves
    if (!stats.bestMoves[gameStats.mapId] || gameStats.moves < stats.bestMoves[gameStats.mapId]) {
      stats.bestMoves[gameStats.mapId] = gameStats.moves;
    }
    
    // Track multiplayer
    if (gameStats.isMultiplayer) {
      stats.multiplayerGames++;
      if (gameStats.isWinner) {
        stats.multiplayerWins++;
      }
      if (gameStats.isComeback) {
        stats.comebackWins++;
      }
    }
    
    // Track win streak
    stats.currentStreak++;
    if (stats.currentStreak > stats.winStreak) {
      stats.winStreak = stats.currentStreak;
    }
    
    // Check for new achievements
    const newAchievements = this.checkAchievements(gameStats);
    
    this.saveProgress();
    
    return newAchievements;
  }

  recordAIWatched() {
    this.progress.stats.aiWatched++;
    this.saveProgress();
    this.checkAchievements({ aiWatched: this.progress.stats.aiWatched });
  }

  resetStreak() {
    this.progress.stats.currentStreak = 0;
    this.saveProgress();
  }

  checkAchievements(gameStats) {
    const newAchievements = [];
    const stats = { ...this.progress.stats, ...gameStats };
    
    for (const [id, achievement] of Object.entries(this.achievements)) {
      if (!this.progress.unlocked[id] && achievement.check(stats)) {
        this.progress.unlocked[id] = {
          unlockedAt: Date.now(),
          notified: false
        };
        newAchievements.push(achievement);
      }
    }
    
    if (newAchievements.length > 0) {
      this.saveProgress();
      this.notifyListeners(newAchievements);
    }
    
    return newAchievements;
  }

  getUnlockedAchievements() {
    return Object.keys(this.progress.unlocked).map(id => this.achievements[id]);
  }

  getLockedAchievements() {
    return Object.values(this.achievements).filter(a => !this.progress.unlocked[a.id]);
  }

  getProgress() {
    const total = Object.keys(this.achievements).length;
    const unlocked = Object.keys(this.progress.unlocked).length;
    return { unlocked, total, percentage: Math.round((unlocked / total) * 100) };
  }

  getRarityColor(rarity) {
    const colors = {
      common: '#95a5a6',
      rare: '#3498db',
      epic: '#9b59b6',
      legendary: '#f39c12'
    };
    return colors[rarity] || colors.common;
  }

  addListener(callback) {
    this.listeners.push(callback);
  }

  notifyListeners(achievements) {
    this.listeners.forEach(callback => callback(achievements));
  }

  getStats() {
    return { ...this.progress.stats };
  }

  resetProgress() {
    if (confirm('Tüm başarım ilerlemesini sıfırlamak istediğinizden emin misiniz?')) {
      localStorage.removeItem('achievementProgress');
      this.progress = this.loadProgress();
      this.saveProgress();
      return true;
    }
    return false;
  }
}

// Initialize global achievement system
window.achievementSystem = new AchievementSystem();

// === Achievement UI ===
class AchievementUI {
  constructor(achievementSystem) {
    this.system = achievementSystem;
    this.notificationQueue = [];
    this.isShowingNotification = false;
    
    // Listen for new achievements
    this.system.addListener((achievements) => {
      achievements.forEach(a => this.showNotification(a));
    });
    
    this.createStyles();
  }

  createStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .achievement-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 20px 25px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 10000;
        min-width: 320px;
        animation: slideIn 0.5s ease-out, pulse 0.5s ease-in-out 0.5s;
        border: 2px solid rgba(255,255,255,0.3);
      }
      
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
      
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      .achievement-notification.hiding {
        animation: slideOut 0.3s ease-in forwards;
      }
      
      .achievement-title {
        font-size: 14px;
        color: rgba(255,255,255,0.8);
        margin-bottom: 8px;
        font-weight: 500;
      }
      
      .achievement-content {
        display: flex;
        align-items: center;
        gap: 15px;
      }
      
      .achievement-icon {
        font-size: 48px;
        filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
      }
      
      .achievement-info h3 {
        margin: 0 0 5px 0;
        color: #fff;
        font-size: 20px;
        font-weight: 600;
      }
      
      .achievement-info p {
        margin: 0;
        color: rgba(255,255,255,0.9);
        font-size: 14px;
      }
      
      .achievement-rarity {
        display: inline-block;
        padding: 3px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 600;
        margin-top: 5px;
        background: rgba(255,255,255,0.2);
        color: #fff;
      }
      
      .achievements-button {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        transition: transform 0.2s ease;
        z-index: 9000;
      }
      
      .achievements-button:hover {
        transform: scale(1.1);
      }
      
      .achievements-button .badge {
        position: absolute;
        top: -5px;
        right: -5px;
        background: #e74c3c;
        color: white;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: bold;
        border: 2px solid #2c3e50;
      }
      
      .achievements-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.8);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      
      .achievements-modal.hidden {
        display: none;
      }
      
      .achievements-content {
        background: #2c3e50;
        border-radius: 12px;
        max-width: 900px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        padding: 30px;
        border: 2px solid #34495e;
      }
      
      .achievements-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;
        padding-bottom: 20px;
        border-bottom: 2px solid #34495e;
      }
      
      .achievements-header h2 {
        margin: 0;
        color: #ecf0f1;
        font-size: 32px;
      }
      
      .achievements-progress {
        text-align: right;
      }
      
      .achievements-progress-bar {
        width: 200px;
        height: 8px;
        background: #34495e;
        border-radius: 4px;
        overflow: hidden;
        margin-top: 8px;
      }
      
      .achievements-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        transition: width 0.3s ease;
      }
      
      .achievements-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
        margin-bottom: 25px;
      }
      
      .stat-card {
        background: #34495e;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #4a5f7a;
        text-align: center;
      }
      
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #3498db;
        margin-bottom: 5px;
      }
      
      .stat-label {
        font-size: 13px;
        color: #bdc3c7;
      }
      
      .achievements-tabs {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
        flex-wrap: wrap;
      }
      
      .achievement-tab {
        padding: 10px 20px;
        background: #34495e;
        border: 2px solid #4a5f7a;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.2s ease;
        color: #ecf0f1;
        font-weight: 500;
      }
      
      .achievement-tab:hover {
        border-color: #667eea;
      }
      
      .achievement-tab.active {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-color: #667eea;
        color: #fff;
      }
      
      .achievements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 15px;
      }
      
      .achievement-card {
        background: #34495e;
        border: 2px solid #4a5f7a;
        border-radius: 8px;
        padding: 20px;
        transition: all 0.2s ease;
      }
      
      .achievement-card.unlocked {
        border-color: #667eea;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
      }
      
      .achievement-card.locked {
        opacity: 0.6;
      }
      
      .achievement-card-header {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 12px;
      }
      
      .achievement-card-icon {
        font-size: 40px;
        filter: grayscale(100%);
      }
      
      .achievement-card.unlocked .achievement-card-icon {
        filter: grayscale(0%);
      }
      
      .achievement-card-title {
        flex: 1;
      }
      
      .achievement-card-title h3 {
        margin: 0 0 5px 0;
        color: #ecf0f1;
        font-size: 18px;
      }
      
      .achievement-card-description {
        color: #bdc3c7;
        font-size: 14px;
        line-height: 1.4;
        margin-bottom: 10px;
      }
      
      .achievement-card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
      }
      
      .achievement-date {
        color: #95a5a6;
      }
      
      .close-modal {
        background: #e74c3c;
        border: none;
        color: white;
        padding: 10px 20px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
      }
      
      .close-modal:hover {
        background: #c0392b;
      }
    `;
    document.head.appendChild(style);
  }

  showNotification(achievement) {
    this.notificationQueue.push(achievement);
    if (!this.isShowingNotification) {
      this.showNextNotification();
    }
  }

  showNextNotification() {
    if (this.notificationQueue.length === 0) {
      this.isShowingNotification = false;
      return;
    }
    
    this.isShowingNotification = true;
    const achievement = this.notificationQueue.shift();
    
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
      <div class="achievement-title">🎉 Başarım Kazanıldı!</div>
      <div class="achievement-content">
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-info">
          <h3>${achievement.name}</h3>
          <p>${achievement.description}</p>
          <span class="achievement-rarity" style="background: ${this.system.getRarityColor(achievement.rarity)}">
            ${this.getRarityText(achievement.rarity)}
          </span>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Play sound if available
    this.playAchievementSound();
    
    setTimeout(() => {
      notification.classList.add('hiding');
      setTimeout(() => {
        notification.remove();
        this.showNextNotification();
      }, 300);
    }, 4000);
  }

  getRarityText(rarity) {
    const texts = {
      common: 'Yaygın',
      rare: 'Nadir',
      epic: 'Epik',
      legendary: 'Efsanevi'
    };
    return texts[rarity] || texts.common;
  }

  playAchievementSound() {
    // Simple beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      // Ignore audio errors
    }
  }

  createButton() {
    const button = document.createElement('div');
    button.className = 'achievements-button';
    button.innerHTML = '🏆';
    button.onclick = () => this.showModal();
    
    const progress = this.system.getProgress();
    if (progress.unlocked > 0) {
      const badge = document.createElement('div');
      badge.className = 'badge';
      badge.textContent = progress.unlocked;
      button.appendChild(badge);
    }
    
    document.body.appendChild(button);
    return button;
  }

  showModal() {
    const modal = document.createElement('div');
    modal.className = 'achievements-modal';
    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        setTimeout(() => modal.remove(), 300);
      }
    };
    
    const progress = this.system.getProgress();
    const stats = this.system.getStats();
    
    const content = document.createElement('div');
    content.className = 'achievements-content';
    content.innerHTML = `
      <div class="achievements-header">
        <h2>🏆 Başarımlar</h2>
        <div class="achievements-progress">
          <div style="color: #ecf0f1; font-size: 18px; font-weight: 600;">
            ${progress.unlocked} / ${progress.total} (${progress.percentage}%)
          </div>
          <div class="achievements-progress-bar">
            <div class="achievements-progress-fill" style="width: ${progress.percentage}%"></div>
          </div>
        </div>
      </div>
      
      <div class="achievements-stats">
        <div class="stat-card">
          <div class="stat-value">${stats.totalWins}</div>
          <div class="stat-label">Toplam Galibiyet</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.totalCheese}</div>
          <div class="stat-label">Toplanan Peynir</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.uniqueMaps}</div>
          <div class="stat-label">Tamamlanan Harita</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.winStreak}</div>
          <div class="stat-label">En İyi Seri</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.multiplayerWins}</div>
          <div class="stat-label">Çok Oyunculu Zafer</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${Math.floor(stats.totalTime / 60)}m</div>
          <div class="stat-label">Toplam Oyun Süresi</div>
        </div>
      </div>
      
      <div class="achievements-tabs">
        <div class="achievement-tab active" data-category="all">Tümü</div>
        <div class="achievement-tab" data-category="unlocked">Açılmış</div>
        <div class="achievement-tab" data-category="locked">Kilitli</div>
        <div class="achievement-tab" data-category="speed">Hız</div>
        <div class="achievement-tab" data-category="efficiency">Verimlilik</div>
        <div class="achievement-tab" data-category="completion">Tamamlama</div>
        <div class="achievement-tab" data-category="multiplayer">Çok Oyunculu</div>
        <div class="achievement-tab" data-category="special">Özel</div>
      </div>
      
      <div class="achievements-grid" id="achievementsGrid"></div>
      
      <div style="margin-top: 25px; text-align: center;">
        <button class="close-modal" onclick="this.closest('.achievements-modal').remove()">Kapat</button>
      </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Add tab switching
    const tabs = content.querySelectorAll('.achievement-tab');
    tabs.forEach(tab => {
      tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.updateAchievementsGrid(tab.dataset.category);
      };
    });
    
    // Initial render
    this.updateAchievementsGrid('all');
  }

  updateAchievementsGrid(category) {
    const grid = document.getElementById('achievementsGrid');
    if (!grid) return;
    
    let achievements = Object.values(this.system.achievements);
    
    if (category === 'unlocked') {
      achievements = this.system.getUnlockedAchievements();
    } else if (category === 'locked') {
      achievements = this.system.getLockedAchievements();
    } else if (category !== 'all') {
      achievements = achievements.filter(a => a.category === category);
    }
    
    grid.innerHTML = achievements.map(achievement => {
      const isUnlocked = this.system.progress.unlocked[achievement.id];
      const unlockedDate = isUnlocked ? new Date(isUnlocked.unlockedAt).toLocaleDateString('tr-TR') : '';
      
      return `
        <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="achievement-card-header">
            <div class="achievement-card-icon">${achievement.icon}</div>
            <div class="achievement-card-title">
              <h3>${achievement.name}</h3>
              <span class="achievement-rarity" style="background: ${this.system.getRarityColor(achievement.rarity)}">
                ${this.getRarityText(achievement.rarity)}
              </span>
            </div>
          </div>
          <div class="achievement-card-description">
            ${achievement.description}
          </div>
          ${isUnlocked ? `
            <div class="achievement-card-footer">
              <span class="achievement-date">📅 ${unlockedDate}</span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  updateButton(button) {
    const progress = this.system.getProgress();
    const badge = button.querySelector('.badge');
    
    if (badge) {
      badge.textContent = progress.unlocked;
    } else if (progress.unlocked > 0) {
      const newBadge = document.createElement('div');
      newBadge.className = 'badge';
      newBadge.textContent = progress.unlocked;
      button.appendChild(newBadge);
    }
  }
}

// Initialize UI
window.achievementUI = new AchievementUI(window.achievementSystem);
window.achievementUI.createButton();
