// === Ayarlar ===
const TILE = 32;                       // assetlerin tile boyutu (16/32 uygun)
const MAP_COLS = 30;                   // canvas genişliği / TILE
const MAP_ROWS = 19;                   // canvas yüksekliği / TILE

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const uiCheese = document.getElementById('cheeseLeft');
const uiStatus = document.getElementById('status');
const uiMoveCount = document.getElementById('moveCount');
const uiTimer = document.getElementById('timer');

// === Game Stats ===
let moveCount = 0;
let startTime = null;
let gameTime = 0;
let timerInterval = null;

// === Multiplayer ===
let ws = null;
let isMultiplayer = false;
let roomCode = null;
let playerId = null;
let otherPlayers = new Map();
let gameMode = 'single'; // 'single', 'multiplayer'
let isRoomHost = false;
let gameStarted = false; // Track if multiplayer game has started

// === Map System ===
let currentMapId = 0;
let currentMap = null;

// === Assetler ===
const images = {
  floor: loadImg('assets/floor.png'),
  wall:  loadImg('assets/wall.png'),
  mouse: loadImg('assets/mouse.png'),
  cheese:loadImg('assets/cheese.png'),
  goal:  loadImg('assets/goal.png'),
};

function loadImg(src) {
  const img = new Image();
  img.src = src;
  img.decoding = 'async';
  return img;
}

// === Sound System ===
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let soundEnabled = true;

// Create sound effects using Web Audio API
const sounds = {
  move: () => {
    if (!soundEnabled) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.value = 200;
    osc.type = 'sine';
    
    gain.gain.setValueAtTime(0.05, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.05);
  },
  
  cheese: () => {
    if (!soundEnabled) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.setValueAtTime(440, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.1);
    osc.type = 'square';
    
    gain.gain.setValueAtTime(0.1, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
    
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.15);
  },
  
  win: () => {
    if (!soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C (major chord)
    
    notes.forEach((freq, i) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      
      osc.frequency.value = freq;
      osc.type = 'sine';
      
      const startTime = audioContext.currentTime + (i * 0.1);
      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);
      
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  },
  
  bump: () => {
    if (!soundEnabled) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.value = 100;
    osc.type = 'sawtooth';
    
    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.08);
    
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.08);
  },
  
  start: () => {
    if (!soundEnabled) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.setValueAtTime(523.25, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(783.99, audioContext.currentTime + 0.2);
    osc.type = 'triangle';
    
    gain.gain.setValueAtTime(0.1, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    osc.start(audioContext.currentTime);
    osc.stop(audioContext.currentTime + 0.2);
  }
};

function toggleSound() {
  soundEnabled = !soundEnabled;
  const soundIcon = soundEnabled ? '🔊' : '🔇';
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.textContent = `${soundIcon} Ses`;
  }
  localStorage.setItem('soundEnabled', soundEnabled);
}

// === Tile Kodları ===
// 0: floor, 1: wall, 2: cheese, 3: goal, 4: mouse-start
// Constants are defined in maps.js, use them from there
//const M = 1, F = 0, C = 2, G = 3, S = 4;

// Load the initial map
function loadMap(mapId) {
  if (typeof MAPS === 'undefined' || !MAPS || !MAPS[mapId]) {
    console.error('MAPS not loaded or map not found:', mapId);
    // Fallback to a simple map
    map = [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ];
    currentMapId = 0;
    currentMap = { name: "Simple Map", difficulty: "Easy", description: "Fallback map" };
  } else {
    currentMapId = mapId;
    currentMap = MAPS[mapId];
    
    // Check if this is a random maze
    if (currentMap.isRandom && typeof getRandomMaze !== 'undefined') {
      const randomMazeData = getRandomMaze();
      map = randomMazeData.map.map(row => [...row]); // Deep copy
      console.log('Generated new random maze!');
    } else if (currentMap.map) {
      map = currentMap.map.map(row => [...row]); // Deep copy
    } else {
      console.error('Map has no data:', currentMap);
      return;
    }
  }
  
  // Find player start position
  player = { x: 0, y: 0, direction: 0, hasCheese: false };
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      if (map[y][x] === S) {
        player.x = x;
        player.y = y;
        map[y][x] = F; // Replace start marker with floor
        break;
      }
    }
  }
  
  // Count cheese
  cheeseCount = countTiles(C);
  totalCheese = cheeseCount;
  uiCheese.textContent = `🧀 Peynir: ${cheeseCount}`;
  
  // Reset visit count
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      visitCount[y][x] = 0;
    }
  }
  visitCount[player.y][player.x] = 1;
  
  gameWon = false;
  if (aiEnabled) {
    aiEnabled = false;
    clearInterval(aiMoveTimer);
  }
  
  // Reset game stats
  moveCount = 0;
  uiMoveCount.textContent = '🚶 Hamle: 0';
  resetTimer();
  
  uiStatus.textContent = `🗺️ ${currentMap.name} - ${currentMap.difficulty}`;
}

// Initialize with default map (Classic Labyrinth)
let map = [];
let player = { x: 0, y: 0, direction: 0, hasCheese: false };
let cheeseCount = 0;
let totalCheese = 0;

// Wait for DOM and maps to load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, waiting for MAPS...');
    setTimeout(() => {
      console.log('MAPS available:', typeof MAPS !== 'undefined');
      loadMap(0);
      // Load sound preference
      const savedSound = localStorage.getItem('soundEnabled');
      if (savedSound !== null) {
        soundEnabled = savedSound === 'true';
      }
    }, 100);
  });
} else {
  console.log('DOM already loaded, waiting for MAPS...');
  setTimeout(() => {
    console.log('MAPS available:', typeof MAPS !== 'undefined');
    loadMap(0);
    // Load sound preference
    const savedSound = localStorage.getItem('soundEnabled');
    if (savedSound !== null) {
      soundEnabled = savedSound === 'true';
    }
  }, 100);
}

function countTiles(code) {
  let n = 0;
  for (let r of map) for (let t of r) if (t === code) n++;
  return n;
}

// === Timer Functions ===
function startTimer() {
  if (!startTime) {
    startTime = Date.now();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 100);
  }
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimer() {
  if (startTime && !gameWon) {
    gameTime = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(gameTime / 60);
    const seconds = gameTime % 60;
    uiTimer.textContent = `⏱️ Süre: ${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

function resetTimer() {
  stopTimer();
  startTime = null;
  gameTime = 0;
  uiTimer.textContent = '⏱️ Süre: 0:00';
}

// === AI System ===
// Track how many times the mouse has visited each tile
const visitCount = Array(MAP_ROWS).fill(0).map(() => Array(MAP_COLS).fill(0));
let aiEnabled = false;
let aiMoveTimer = null;
let gameWon = false;

// Mark starting position as visited
visitCount[player.y][player.x] = 1;

// === Girdi ===
const keys = new Set();
addEventListener('keydown', e => {
  // Don't handle game controls if user is typing in an input field
  const activeElement = document.activeElement;
  const isTyping = activeElement && (
    activeElement.tagName === 'INPUT' || 
    activeElement.tagName === 'TEXTAREA' ||
    activeElement.isContentEditable
  );
  
  if (isTyping) return;
  
  const k = e.key.toLowerCase();
  if (['arrowup','w','arrowdown','s','arrowleft','a','arrowright','d'].includes(k)) {
    e.preventDefault();
    keys.add(k);
    // Only allow movement if:
    // 1. AI is not enabled
    // 2. Either not in multiplayer, OR in multiplayer and game has started
    if (!aiEnabled && (!isMultiplayer || (isMultiplayer && gameStarted))) {
      tryMove(k);
    }
  }
  // Toggle AI with spacebar (only in single player)
  if (k === ' ' || k === 'spacebar') {
    e.preventDefault();
    if (!isMultiplayer) {
      toggleAI();
    }
  }
  // Reset game with R
  if (k === 'r') {
    e.preventDefault();
    if (!isMultiplayer) {
      resetGame();
    }
  }
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

function tryMove(k) {
  let dx = 0, dy = 0;
  if (k === 'arrowup' || k === 'w') {
    dy = -1;
    player.direction = 90; // up
  }
  if (k === 'arrowdown' || k === 's') {
    dy = 1;
    player.direction = -90; // down (or 270)
  }
  if (k === 'arrowleft' || k === 'a') {
    dx = -1;
    player.direction = 0; // left (natural direction)
  }
  if (k === 'arrowright' || k === 'd') {
    dx = 1;
    player.direction = 'mirror'; // right (flip horizontally)
  }

  const nx = player.x + dx;
  const ny = player.y + dy;
  if (nx < 0 || ny < 0 || nx >= MAP_COLS || ny >= MAP_ROWS) return;
  const tile = map[ny][nx];

  if (tile === 1) {
    sounds.bump(); // Duvara çarpma sesi
    return; // duvar
  }

  // peynir
  if (tile === C) {
    map[ny][nx] = F;
    cheeseCount--;
    player.hasCheese = true; // Peynir toplandı!
    uiCheese.textContent = `Peynir: ${cheeseCount}`;
    sounds.cheese(); // Peynir toplama sesi
  }

  // bitiş: tüm peynirler toplanmışsa kazan
  if (tile === G) {
    if (cheeseCount === 0) {
      gameWon = true;
      stopTimer(); // Stop the timer
      sounds.win(); // Kazanma sesi
      
      // Calculate final time
      const minutes = Math.floor(gameTime / 60);
      const seconds = gameTime % 60;
      const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
      
      if (isMultiplayer) {
        uiStatus.textContent = `🏆 Kazandın! Süre: ${timeStr} | Hamle: ${moveCount}`;
        sendPlayerFinished();
      } else {
        uiStatus.textContent = `🎉 Tebrikler! Süre: ${timeStr} | Hamle: ${moveCount}`;
        
        // Record achievement for single player
        if (window.achievementSystem) {
          window.achievementSystem.recordGameComplete({
            mapId: currentMapId,
            time: gameTime,
            moves: moveCount,
            cheeseCollected: totalCheese,
            isMultiplayer: false,
            isWinner: true
          });
        }
      }
      
      player.hasCheese = false; // Peyniri teslim et
      if (aiEnabled) {
        aiEnabled = false;
        clearInterval(aiMoveTimer);
      }
    } else {
      uiStatus.textContent = `Önce peynirleri topla (${cheeseCount} kaldı)!`;
      return; // çıkış kapalı
    }
  }

  player.x = nx;
  player.y = ny;
  
  // Start timer on first move
  startTimer();
  
  // Play move sound
  sounds.move();
  
  // Increment move count
  moveCount++;
  uiMoveCount.textContent = `🚶 Hamle: ${moveCount}`;
  
  // Update visit count
  visitCount[ny][nx]++;
  
  // Send position update in multiplayer
  if (isMultiplayer && ws && ws.readyState === WebSocket.OPEN) {
    sendPlayerMove();
  }
}

// === AI Functions ===
function toggleAI() {
  aiEnabled = !aiEnabled;
  
  if (aiEnabled) {
    uiStatus.textContent = 'AI Etkin - Uzay ile durdur';
    startAI();
    
    // Track AI watching achievement
    if (window.achievementSystem) {
      window.achievementSystem.recordAIWatched();
    }
  } else {
    uiStatus.textContent = 'AI Devre Dışı - Uzay ile başlat';
    if (aiMoveTimer) {
      clearInterval(aiMoveTimer);
      aiMoveTimer = null;
    }
  }
}

function startAI() {
  if (aiMoveTimer) clearInterval(aiMoveTimer);
  
  // AI makes a move every 200ms
  aiMoveTimer = setInterval(() => {
    if (!aiEnabled || gameWon) {
      clearInterval(aiMoveTimer);
      return;
    }
    makeAIMove();
  }, 200);
}

function makeAIMove() {
  const directions = [
    { key: 'arrowup', dx: 0, dy: -1 },
    { key: 'arrowdown', dx: 0, dy: 1 },
    { key: 'arrowleft', dx: -1, dy: 0 },
    { key: 'arrowright', dx: 1, dy: 0 }
  ];
  
  // Evaluate each possible move
  const moves = directions.map(dir => {
    const nx = player.x + dir.dx;
    const ny = player.y + dir.dy;
    
    // Check if move is valid
    if (nx < 0 || ny < 0 || nx >= MAP_COLS || ny >= MAP_ROWS) {
      return { ...dir, score: -Infinity };
    }
    
    const tile = map[ny][nx];
    if (tile === M) { // wall
      return { ...dir, score: -Infinity };
    }
    
    // Calculate score based on visit count and tile type
    let score = 0;
    
    // Heavily prefer unvisited tiles
    const visits = visitCount[ny][nx];
    score -= visits * 10; // Penalty for visited tiles
    
    // Bonus for cheese - highest priority!
    if (tile === C) {
      score += 1000; // Very high bonus to prioritize cheese
    }
    
    // Goal handling: only allow if all cheese collected, otherwise heavily penalize
    if (tile === G) {
      if (cheeseCount === 0) {
        score += 2000; // Very high bonus when ready to finish
      } else {
        score -= 5000; // Massive penalty to avoid goal without cheese
      }
    }
    
    // Small random factor to break ties
    score += Math.random() * 2;
    
    return { ...dir, score, nx, ny, visits };
  });
  
  // Sort by score (highest first)
  moves.sort((a, b) => b.score - a.score);
  
  // Try the best move
  if (moves[0].score > -Infinity) {
    tryMove(moves[0].key);
  }
}

function resetGame() {
  if (isMultiplayer) {
    // In multiplayer, just reset player position
    loadMap(currentMapId);
    return;
  }
  
  // Single player reset
  loadMap(currentMapId);
  if (aiEnabled) {
    uiStatus.textContent = 'AI Etkin - Space ile durdur';
  } else {
    uiStatus.textContent = `🗺️ ${currentMap.name} - ${currentMap.difficulty}`;
  }
}

// === Çizim ===
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // zemin + katmanlar
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      const code = map[y][x];

      // Zemin
      drawTile(images.floor, x, y, '#aaa');
      
      // Show visit count overlay (only for floor tiles when AI is active)
      if (aiEnabled && code !== M) {
        const visits = visitCount[y][x];
        const alpha = Math.min(visits / 20, 0.7); // More visits = darker overlay
        
        // Show overlay for visited tiles
        if (visits > 0) {
          ctx.fillStyle = `rgba(255, 100, 100, ${alpha})`;
          ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
        }
        
        // Draw visit number for all floor tiles (0, 1, 2, etc.)
        ctx.fillStyle = visits === 0 ? '#666' : '#fff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(visits, x * TILE + TILE / 2, y * TILE + TILE / 2);
      }

      // Duvar
      if (code === 1) drawTile(images.wall, x, y, '#a33');

      // Peynir
      if (code === C) drawTile(images.cheese, x, y, '#ffd34d');

      // Bitiş
      if (code === G) drawTile(images.goal, x, y, '#17ff67');
    }
  }

  // Oyuncu
  drawTile(images.mouse, player.x, player.y, '#333', true, player.direction);
  
  // Peynir farenin sırtında (eğer peynir varsa)
  if (player.hasCheese) {
    const px = player.x * TILE;
    const py = player.y * TILE;
    const cheeseSize = TILE * 0.4; // Peynir boyutu farenin %40'ı
    
    // Peyniri farenin üst kısmına yerleştir
    if (images.cheese.complete && images.cheese.naturalWidth) {
      ctx.imageSmoothingEnabled = false;
      ctx.save();
      
      // Peyniri farenin yönüne göre konumlandır
      let offsetX = TILE / 2;
      let offsetY = TILE * 0.2; // Üst kısım
      
      ctx.drawImage(
        images.cheese, 
        px + offsetX - cheeseSize / 2, 
        py + offsetY - cheeseSize / 2, 
        cheeseSize, 
        cheeseSize
      );
      ctx.restore();
    }
  }

  // Draw other players in multiplayer
  if (isMultiplayer) {
    otherPlayers.forEach((otherPlayer) => {
      // Draw player with their color tint
      ctx.save();
      ctx.globalAlpha = 0.8;
      
      // Draw colored circle behind player
      ctx.fillStyle = otherPlayer.color;
      ctx.beginPath();
      ctx.arc(
        otherPlayer.x * TILE + TILE / 2,
        otherPlayer.y * TILE + TILE / 2,
        TILE * 0.6,
        0,
        Math.PI * 2
      );
      ctx.fill();
      
      // Draw the mouse
      ctx.globalAlpha = 1.0;
      drawTile(images.mouse, otherPlayer.x, otherPlayer.y, otherPlayer.color, true, otherPlayer.direction);
      
      // Draw cheese on player if they have it
      if (otherPlayer.hasCheese) {
        const px = otherPlayer.x * TILE;
        const py = otherPlayer.y * TILE;
        const cheeseSize = TILE * 0.4;
        
        if (images.cheese.complete && images.cheese.naturalWidth) {
          ctx.drawImage(
            images.cheese,
            px + TILE / 2 - cheeseSize / 2,
            py + TILE * 0.2 - cheeseSize / 2,
            cheeseSize,
            cheeseSize
          );
        }
      }
      
      // Draw player name
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'center';
      ctx.strokeText(otherPlayer.name, otherPlayer.x * TILE + TILE / 2, otherPlayer.y * TILE - 5);
      ctx.fillText(otherPlayer.name, otherPlayer.x * TILE + TILE / 2, otherPlayer.y * TILE - 5);
      
      ctx.restore();
    });
  }
  
  // Draw waiting overlay if in multiplayer and game hasn't started
  if (isMultiplayer && !gameStarted) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#4ECDC4';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('⏳ Oyun Başlamayı Bekliyor...', canvas.width / 2, canvas.height / 2 - 20);
    
    ctx.fillStyle = '#FFD93D';
    ctx.font = '20px Arial';
    if (isRoomHost) {
      ctx.fillText('Haritayı seçip "Yarışı Başlat" tuşuna basın', canvas.width / 2, canvas.height / 2 + 30);
    } else {
      ctx.fillText('Host oyunu başlatacak...', canvas.width / 2, canvas.height / 2 + 30);
    }
  }
  
  // Draw finished overlay when player completes the race
  if (gameWon) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#27ae60';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🏆 BİTİRDİN! 🏆', canvas.width / 2, canvas.height / 2 - 30);
    
    ctx.fillStyle = '#FFD93D';
    ctx.font = '24px Arial';
    ctx.fillText('Tebrikler! Tüm peynirleri topladın!', canvas.width / 2, canvas.height / 2 + 20);
    
    if (!isMultiplayer) {
      ctx.fillStyle = '#bdc3c7';
      ctx.font = '18px Arial';
      ctx.fillText('R tuşuna bas veya yeni harita seç', canvas.width / 2, canvas.height / 2 + 60);
    }
  }

  requestAnimationFrame(draw);
}

function drawTile(img, gx, gy, fallbackFill, center = false, rotation = 0) {
  const px = gx * TILE;
  const py = gy * TILE;

  if (img.complete && img.naturalWidth) {
    // görsel, tile'dan farklı boyuttaysa ölçekle
    ctx.imageSmoothingEnabled = false;
    
    // Apply rotation or mirroring if needed
    if (rotation === 'mirror') {
      // Flip horizontally for right direction
      ctx.save();
      ctx.translate(px + TILE, py);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, TILE, TILE);
      ctx.restore();
    } else if (rotation !== 0) {
      // Rotate for up/down directions
      ctx.save();
      ctx.translate(px + TILE / 2, py + TILE / 2);
      ctx.rotate(rotation * Math.PI / 180);
      ctx.drawImage(img, -TILE / 2, -TILE / 2, TILE, TILE);
      ctx.restore();
    } else {
      ctx.drawImage(img, px, py, TILE, TILE);
    }
  } else {
    // yedek: düz renk kare (asset yüklenmeden önce)
    ctx.fillStyle = fallbackFill;
    ctx.fillRect(px, py, TILE, TILE);
  }

  if (center) {
    // ufak gölge
    ctx.fillStyle = 'rgba(0,0,0,.15)';
    ctx.fillRect(px, py + TILE - 4, TILE, 4);
  }
}

Promise.all(Object.values(images).map(i => new Promise(res => {
    if (i.complete) {
      res();
    } else {
      i.onload = res;
      i.onerror = res; // Don't block on error
    }
  })))
  .then(() => {
    console.log('Images loaded, starting game...');
    // Ensure map is loaded before starting draw loop
    if (map.length === 0) {
      console.log('Map not loaded yet, loading now...');
      loadMap(0);
    }
    console.log('Starting draw loop...');
    draw();
  })
  .catch(err => {
    console.error('Error loading images:', err);
    // Start anyway with fallback
    if (map.length === 0) loadMap(0);
    draw();
  });

// === Main Menu Functions ===
function startSinglePlayer() {
  hideMainMenu();
  showMapSelector();
}

function showMultiplayerOptions() {
  document.getElementById('mainMenu').classList.add('hidden');
  document.getElementById('multiplayerMenu').classList.remove('hidden');
}

function backToMainMenu() {
  document.getElementById('multiplayerMenu').classList.add('hidden');
  document.getElementById('mainMenu').classList.remove('hidden');
}

function createRoomFromMenu() {
  showUsernamePanel('create', (playerName) => {
    connectWebSocket();
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'create_room',
        playerName: playerName
      }));
    };
  });
}

function joinRoomFromMenu() {
  showUsernamePanel('join', (playerName, roomCode) => {
    connectWebSocket();
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'join_room',
        roomCode: roomCode,
        playerName: playerName
      }));
    };
  });
}

function hideMainMenu() {
  document.getElementById('mainMenu').classList.add('hidden');
  document.getElementById('multiplayerMenu').classList.add('hidden');
}

function showMainMenu() {
  document.getElementById('mainMenu').classList.remove('hidden');
  document.getElementById('multiplayerMenu').classList.add('hidden');
  
  // Show single player buttons and hide multiplayer buttons
  document.getElementById('singlePlayerButtons').classList.remove('hidden');
  document.getElementById('multiplayerButtons').classList.add('hidden');
}

function closeMultiplayerMenuOnly() {
  document.getElementById('multiplayerMenu').classList.add('hidden');
}

// === Multiplayer Functions ===
function connectWebSocket() {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}`;
  
  ws = new WebSocket(wsUrl);
  
  ws.onopen = () => {
    console.log('Connected to multiplayer server');
  };
  
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    handleServerMessage(message);
  };
  
  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
    uiStatus.textContent = 'Bağlantı hatası!';
  };
  
  ws.onclose = () => {
    console.log('Disconnected from server');
    if (isMultiplayer) {
      uiStatus.textContent = 'Bağlantı kesildi';
    }
  };
}

function handleServerMessage(message) {
  switch (message.type) {
    case 'room_created':
      roomCode = message.roomCode;
      playerId = message.playerId;
      isMultiplayer = true;
      isRoomHost = true;
      gameMode = 'multiplayer';
      gameStarted = false; // Game hasn't started yet
      
      showMultiplayerUI(roomCode);
      updatePlayersList(message.players);
      updateMultiplayerUI();
      uiStatus.textContent = 'Oda oluşturuldu! Oyuncular bekleniyor...';
      break;
      
    case 'room_joined':
      roomCode = message.roomCode;
      playerId = message.playerId;
      isMultiplayer = true;
      gameMode = 'multiplayer';
      gameStarted = false; // Game hasn't started yet
      
      showMultiplayerUI(roomCode);
      updatePlayersList(message.players);
      updateMultiplayerUI();
      uiStatus.textContent = 'Odaya katıldın! Host oyunu başlatacak...';
      break;
      
    case 'player_joined':
      updatePlayersList(message.players);
      updateMultiplayerUI();
      uiStatus.textContent = 'Yeni oyuncu katıldı!';
      break;
      
    case 'player_left':
      updatePlayersList(message.players);
      updateMultiplayerUI();
      uiStatus.textContent = 'Bir oyuncu ayrıldı';
      break;
      
    case 'game_started':
      gameStarted = true; // Enable player movement
      updatePlayersList(message.players);
      updateMultiplayerUI();
      closeMultiplayerMenuOnly();
      
      // Hide all menu buttons when game starts
      document.getElementById('singlePlayerButtons').classList.add('hidden');
      document.getElementById('multiplayerButtons').classList.add('hidden');
      
      // Load the map if provided
      if (message.mapId !== undefined) {
        loadMap(message.mapId);
      }
      
      sounds.start(); // Oyun başlama sesi
      uiStatus.textContent = '🏁 Yarış başladı!';
      break;
      
    case 'player_moved':
      updateOtherPlayer(message);
      break;
      
    case 'game_finished':
      if (message.winnerId === playerId) {
        uiStatus.textContent = '🏆 KAZANDIN! Birinci oldun!';
        
        // Record multiplayer achievement
        if (window.achievementSystem) {
          window.achievementSystem.recordGameComplete({
            mapId: currentMapId,
            time: gameTime,
            moves: moveCount,
            cheeseCollected: totalCheese,
            isMultiplayer: true,
            isWinner: true,
            isComeback: false // You could track this based on player positions
          });
        }
      } else {
        uiStatus.textContent = `🏁 ${message.winnerName} kazandı!`;
        
        // Record multiplayer game participation
        if (window.achievementSystem) {
          window.achievementSystem.recordGameComplete({
            mapId: currentMapId,
            time: gameTime,
            moves: moveCount,
            cheeseCollected: totalCheese,
            isMultiplayer: true,
            isWinner: false
          });
        }
      }
      gameWon = true;
      
      // Show next map notification
      if (message.nextMapId !== undefined) {
        setTimeout(() => {
          const nextMap = MAPS[message.nextMapId];
          if (nextMap) {
            uiStatus.textContent = `⏳ Sonraki harita: ${nextMap.name} - 5 saniye içinde...`;
          }
        }, 2000);
      }
      break;
      
    case 'change_map':
      // Change to the new map
      if (message.mapId !== undefined) {
        loadMap(message.mapId);
        uiStatus.textContent = `🗺️ Yeni harita: ${currentMap.name}`;
        
        if (message.autoStart) {
          gameStarted = true; // Allow movement when auto-starting
          setTimeout(() => {
            uiStatus.textContent = '🏁 Yeni yarış başladı!';
          }, 1000);
        }
      }
      break;
      
    case 'error':
      alert(message.message);
      break;
  }
}

function updatePlayersList(players) {
  otherPlayers.clear();
  players.forEach(p => {
    if (p.id !== playerId) {
      otherPlayers.set(p.id, p);
    }
  });
  
  // Update players list in modal if it exists
  const playersListContent = document.getElementById('playersListContent');
  if (playersListContent) {
    playersListContent.innerHTML = '';
    players.forEach((p, index) => {
      const playerDiv = document.createElement('div');
      playerDiv.style.cssText = `
        padding: 12px;
        margin: 8px 0;
        background: rgba(255,255,255,0.1);
        border-radius: 8px;
        border-left: 4px solid ${p.color};
        display: flex;
        align-items: center;
        gap: 10px;
      `;
      playerDiv.innerHTML = `
        <span style="font-size: 20px;">${p.id === playerId ? '👑' : '🐭'}</span>
        <span style="color: #fff; font-weight: 500;">${p.name}</span>
        ${p.id === playerId ? '<span style="color: #FFD93D; font-size: 12px; margin-left: auto;">(Siz)</span>' : ''}
      `;
      playersListContent.appendChild(playerDiv);
    });
  }
}

function updateOtherPlayer(data) {
  const player = otherPlayers.get(data.playerId);
  if (player) {
    player.x = data.x;
    player.y = data.y;
    player.direction = data.direction;
    player.hasCheese = data.hasCheese;
    player.cheeseCollected = data.cheeseCollected;
  }
}

function sendPlayerMove() {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      type: 'player_move',
      x: player.x,
      y: player.y,
      direction: player.direction,
      hasCheese: player.hasCheese,
      cheeseCollected: totalCheese - cheeseCount
    }));
  }
}

function sendPlayerFinished() {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      type: 'player_finished'
    }));
  }
}

function createRoom() {
  showUsernamePanel('create', (playerName) => {
    connectWebSocket();
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'create_room',
        playerName: playerName
      }));
    };
  });
}

function joinRoom() {
  showUsernamePanel('join', (playerName, roomCode) => {
    connectWebSocket();
    
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'join_room',
        roomCode: roomCode,
        playerName: playerName
      }));
    };
  });
}

function startMultiplayerGame() {
  
  if (ws && ws.readyState === WebSocket.OPEN && isRoomHost) {
    ws.send(JSON.stringify({
      type: 'start_game',
      mapId: currentMapId
    }));
  }
}

function showMultiplayerUI(code) {
  // Update room info display
  document.getElementById('roomCodeDisplay').textContent = code;
  document.getElementById('roomInfo').classList.add('active');
  
  // Hide single player buttons, show multiplayer buttons
  document.getElementById('singlePlayerButtons').classList.add('hidden');
  document.getElementById('multiplayerButtons').classList.remove('hidden');
  
  // Create multiplayer modal
  const existingUI = document.getElementById('multiplayerUI');
  if (existingUI) existingUI.remove();
  
  const mpUI = document.createElement('div');
  mpUI.id = 'multiplayerUI';
  mpUI.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #2c3e50;
    padding: 40px;
    border-radius: 12px;
    border: 2px solid #34495e;
    box-shadow: 0 8px 25px rgba(0,0,0,0.4);
    z-index: 5000;
    text-align: center;
    min-width: 450px;
    max-width: 90vw;
    max-height: 85vh;
    overflow-y: auto;
  `;
  
  mpUI.innerHTML = `
    <button onclick="hideMultiplayerMenu()" style="position: absolute; top: 10px; right: 10px; width: 35px; height: 35px; background: #e74c3c; border: 2px solid #c0392b; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: bold; color: #fff; display: flex; align-items: center; justify-content: center; transition: all 0.2s; padding: 0;" onmouseover="this.style.background='#c0392b'" onmouseout="this.style.background='#e74c3c'">
      ✕
    </button>
    <h2 style="margin-top: 0; color: #3498db; font-size: 24px; font-weight: 600;">🎮 Çok Oyunculu Oda</h2>
    <div style="margin: 20px 0;">
      <h3 style="color: #f39c12; font-size: 16px; margin: 0 0 10px 0; font-weight: 600;">Oda Kodu:</h3>
      <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #ecf0f1; background: #34495e; padding: 15px; border-radius: 8px; margin: 10px 0; border: 2px solid #4a5f7a;">
        ${code}
      </div>
      <button onclick="copyRoomCode('${code}')" style="margin-top: 10px; padding: 10px 20px; background: #f39c12; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600; color: #fff; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
        📋 Davet Linkini Kopyala
      </button>
    </div>
    <div id="playersList" style="margin: 20px 0; text-align: left; max-height: 180px; overflow-y: auto; background: #34495e; padding: 15px; border-radius: 8px; border: 1px solid #4a5f7a;">
      <h4 style="color: #3498db; margin-top: 0; font-size: 16px; font-weight: 600;">👥 Oyuncular:</h4>
      <div id="playersListContent"></div>
    </div>
    ${isRoomHost ? `
      <div style="margin: 15px 0; padding: 15px; background: #34495e; border-radius: 8px; border: 2px solid #3498db;">
        <h4 style="color: #3498db; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">🗺️ Seçili Harita:</h4>
        <p style="color: #ecf0f1; margin: 0 0 8px 0; font-size: 16px; font-weight: 600;">${currentMap ? currentMap.name : 'First Steps'}</p>
        <button onclick="closeMultiplayerMenuOnly(); showMapSelector();" style="padding: 8px 16px; background: #f39c12; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600; color: #fff; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
          🗺️ Harita Değiştir
        </button>
      </div>
      <button onclick="startMultiplayerGame()" style="padding: 14px 28px; background: #27ae60; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: 600; margin-top: 10px; color: #fff; transition: opacity 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
        🏁 YARIŞI BAŞLAT
      </button>
    ` : `
      <p style="color: #f39c12; font-size: 14px; margin-top: 10px; font-weight: 500;">⏳ Host oyunu başlatacak...</p>
    `}
    <p style="color: #bdc3c7; font-size: 13px; margin: 15px 0 5px 0;">Arkadaşlarını davet et ve yarışa hazırlan! 🏆</p>
  `;
  
  document.body.appendChild(mpUI);
}

function hideMultiplayerMenu() {
  // If user is in a room, they should leave it
  if (isMultiplayer && roomCode) {
    leaveRoom();
  } else {
    // Just hide the menu if not in a room
    const mpUI = document.getElementById('multiplayerUI');
    if (mpUI) mpUI.remove();
  }
}

function closeMultiplayerMenuOnly() {
  // Just close the menu without leaving the room
  const mpUI = document.getElementById('multiplayerUI');
  if (mpUI) mpUI.remove();
}

function refreshMultiplayerUI() {
  // Refresh the multiplayer UI if it's currently open
  const mpUI = document.getElementById('multiplayerUI');
  if (mpUI && isMultiplayer && roomCode) {
    // Close and reopen with updated info
    closeMultiplayerMenuOnly();
    showMultiplayerUI(roomCode);
    // Update players list with current data
    const playersListContent = document.getElementById('playersListContent');
    if (playersListContent && otherPlayers.size > 0) {
      playersListContent.innerHTML = '';
      otherPlayers.forEach((p) => {
        const playerDiv = document.createElement('div');
        playerDiv.style.cssText = `
          padding: 12px;
          margin: 8px 0;
          background: rgba(255,255,255,0.1);
          border-radius: 8px;
          border-left: 4px solid ${p.color};
          display: flex;
          align-items: center;
          gap: 10px;
        `;
        playerDiv.innerHTML = `
          <span style="font-size: 20px;">🐭</span>
          <span style="color: #fff; font-weight: 500;">${p.name}</span>
        `;
        playersListContent.appendChild(playerDiv);
      });
    }
  }
}

function updateMultiplayerUI() {
  // Update room info
  if (isMultiplayer && roomCode) {
    document.getElementById('roomCodeDisplay').textContent = roomCode;
    document.getElementById('playerCountDisplay').textContent = `👥 Oyuncular: ${otherPlayers.size + 1}`;
    document.getElementById('roomInfo').classList.add('active');
    document.getElementById('singlePlayerButtons').classList.add('hidden');
    document.getElementById('multiplayerButtons').classList.remove('hidden');
  } else {
    document.getElementById('roomInfo').classList.remove('active');
    document.getElementById('singlePlayerButtons').classList.remove('hidden');
    document.getElementById('multiplayerButtons').classList.add('hidden');
  }
}

function leaveRoom() {
  if (confirm('Odadan ayrılmak istediğinizden emin misiniz?')) {
    // Close WebSocket connection
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.close();
    }
    
    // Reset multiplayer state
    isMultiplayer = false;
    roomCode = null;
    playerId = null;
    otherPlayers.clear();
    gameMode = 'single';
    isRoomHost = false;
    gameStarted = false; // Reset game started flag
    
    // Update UI
    updateMultiplayerUI();
    closeMultiplayerMenuOnly();
    
    // Reset game
    resetGame();
    
    // Show main menu
    showMainMenu();
    
    uiStatus.textContent = 'Odadan ayrıldın';
  }
}

function copyCurrentRoomCode() {
  if (roomCode) {
    copyRoomCode(roomCode);
  }
}

window.copyRoomCode = function(code) {
  const inviteLink = `${window.location.origin}?join=${code}`;
  navigator.clipboard.writeText(inviteLink).then(() => {
    alert(`Davet linki kopyalandı!\n\n${inviteLink}\n\nBunu arkadaşlarına gönder!`);
  });
};

// Auto-join if URL has room code
window.addEventListener('load', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const joinCode = urlParams.get('join');
  if (joinCode) {
    // Hide main menu and auto-join
    hideMainMenu();
    
    showUsernamePanel('join', (playerName, roomCode) => {
      connectWebSocket();
      ws.onopen = () => {
        ws.send(JSON.stringify({
          type: 'join_room',
          roomCode: roomCode,
          playerName: playerName
        }));
      };
    });
    
    // Pre-fill room code
    setTimeout(() => {
      document.getElementById('roomCodeInput').value = joinCode.toUpperCase();
    }, 100);
  }
});

// Expose functions globally
window.createRoom = createRoom;
window.joinRoom = joinRoom;
window.startMultiplayerGame = startMultiplayerGame;

// === Map Selector UI ===
function showMapSelector() {
  // Check if MAPS is loaded
  if (typeof MAPS === 'undefined' || !MAPS) {
    alert('Haritalar yüklenemedi! Sayfayı yenileyin.');
    return;
  }
  
  // Remove any existing map selector
  hideMapSelector();
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'mapSelectorOverlay';
  overlay.style.zIndex = '3000';
  overlay.onclick = () => hideMapSelector();
  
  // Create selector modal
  const selector = document.createElement('div');
  selector.className = 'map-selector';
  selector.id = 'mapSelectorModal';
  selector.style.zIndex = '3001';
  selector.onclick = (e) => e.stopPropagation();
  
  selector.innerHTML = `
    <h2 style="color: #4ECDC4; margin-top: 0; font-size: 32px; text-align: center;">🗺️ Harita Seç</h2>
    <p style="text-align: center; color: #ddd; margin-bottom: 20px;">Oynamak istediğin haritayı seç ve macerana başla!</p>
    <div class="map-grid" id="mapGrid"></div>
    <div style="text-align: center; margin-top: 30px;">
      <button onclick="hideMapSelector()" class="btn btn-leave" style="padding: 12px 30px;">
        ❌ Kapat
      </button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  document.body.appendChild(selector);
  
  // Populate map grid
  const mapGrid = document.getElementById('mapGrid');
  MAPS.forEach((mapData, index) => {
    const card = document.createElement('div');
    card.className = 'map-card' + (index === currentMapId ? ' selected' : '');
    card.onclick = () => selectMap(index);
    
    const difficultyClass = 'difficulty-' + mapData.difficulty.toLowerCase();
    const icon = getMapIcon(mapData.difficulty);
    
    card.innerHTML = `
      <div class="map-preview">${icon}</div>
      <div class="map-name">${mapData.name}</div>
      <span class="map-difficulty ${difficultyClass}">${mapData.difficulty}</span>
      <div class="map-description">${mapData.description}</div>
    `;
    
    mapGrid.appendChild(card);
  });
}

function hideMapSelector() {
  const overlay = document.getElementById('mapSelectorOverlay');
  const selector = document.getElementById('mapSelectorModal');
  if (overlay) overlay.remove();
  if (selector) selector.remove();
  
  // Also try removing by class if IDs don't work
  const overlayByClass = document.querySelector('.modal-overlay');
  const selectorByClass = document.querySelector('.map-selector');
  if (overlayByClass && overlayByClass.id === 'mapSelectorOverlay') overlayByClass.remove();
  if (selectorByClass && selectorByClass.id === 'mapSelectorModal') selectorByClass.remove();
}

function selectMap(mapId) {
  loadMap(mapId);
  hideMapSelector();
  uiStatus.textContent = `🗺️ ${currentMap.name} seçildi!`;
  
  // Refresh multiplayer UI if in a room (reopen it)
  if (isMultiplayer && roomCode) {
    // Small delay to ensure map selector is closed first
    setTimeout(() => {
      showMultiplayerUI(roomCode);
      // Update players list
      const playersListContent = document.getElementById('playersListContent');
      if (playersListContent && otherPlayers.size > 0) {
        playersListContent.innerHTML = '';
        otherPlayers.forEach((p) => {
          const playerDiv = document.createElement('div');
          playerDiv.style.cssText = `
            padding: 12px;
            margin: 8px 0;
            background: rgba(255,255,255,0.1);
            border-radius: 8px;
            border-left: 4px solid ${p.color};
            display: flex;
            align-items: center;
            gap: 10px;
          `;
          playerDiv.innerHTML = `
            <span style="font-size: 20px;">🐭</span>
            <span style="color: #fff; font-weight: 500;">${p.name}</span>
          `;
          playersListContent.appendChild(playerDiv);
        });
      }
    }, 100);
  }
}

function getMapIcon(difficulty) {
  switch(difficulty) {
    case 'Easy': return '🟢';
    case 'Medium': return '🟡';
    case 'Hard': return '🔴';
    case 'Random': return '🎲';
    default: return '🗺️';
  }
}

// === Username Panel Functions ===
let usernamePanelCallback = null;
let usernamePanelMode = 'create'; // 'create' or 'join'

function showUsernamePanel(mode, callback) {
  usernamePanelMode = mode;
  usernamePanelCallback = callback;
  
  const panel = document.getElementById('usernamePanel');
  const overlay = document.getElementById('usernameModalOverlay');
  const usernameInput = document.getElementById('usernameInput');
  const roomCodeGroup = document.getElementById('roomCodeGroup');
  const roomCodeInput = document.getElementById('roomCodeInput');
  const message = document.getElementById('usernamePanelMessage');
  
  // Configure panel based on mode
  if (mode === 'join') {
    message.textContent = 'Odaya katılmak için oda kodunu ve adınızı girin:';
    roomCodeGroup.style.display = 'block';
    roomCodeInput.value = '';
    roomCodeInput.focus();
  } else {
    message.textContent = 'Oyuna katılmak için adınızı girin:';
    roomCodeGroup.style.display = 'none';
  }
  
  usernameInput.value = localStorage.getItem('playerName') || '';
  
  panel.classList.add('active');
  overlay.style.display = 'block';
  
  if (mode === 'create') {
    setTimeout(() => usernameInput.focus(), 100);
  }
  
  // Handle Enter key
  const handleEnter = (e) => {
    if (e.key === 'Enter') {
      confirmUsername();
    } else if (e.key === 'Escape') {
      cancelUsernamePanel();
    }
  };
  
  usernameInput.addEventListener('keydown', handleEnter);
  roomCodeInput.addEventListener('keydown', handleEnter);
}

function hideUsernamePanel() {
  const panel = document.getElementById('usernamePanel');
  const overlay = document.getElementById('usernameModalOverlay');
  const usernameInput = document.getElementById('usernameInput');
  const roomCodeInput = document.getElementById('roomCodeInput');
  
  panel.classList.remove('active');
  overlay.style.display = 'none';
  
  // Clean up event listeners
  const newUsernameInput = usernameInput.cloneNode(true);
  usernameInput.parentNode.replaceChild(newUsernameInput, usernameInput);
  
  const newRoomCodeInput = roomCodeInput.cloneNode(true);
  roomCodeInput.parentNode.replaceChild(newRoomCodeInput, roomCodeInput);
}

function cancelUsernamePanel() {
  hideUsernamePanel();
  usernamePanelCallback = null;
  showMultiplayerOptions();
}

function confirmUsername() {
  const usernameInput = document.getElementById('usernameInput');
  const roomCodeInput = document.getElementById('roomCodeInput');
  
  const username = usernameInput.value.trim();
  
  if (!username) {
    alert('Lütfen bir oyuncu adı girin!');
    usernameInput.focus();
    return;
  }
  
  // Save to localStorage for next time
  localStorage.setItem('playerName', username);
  
  if (usernamePanelMode === 'join') {
    const roomCode = roomCodeInput.value.trim().toUpperCase();
    if (!roomCode) {
      alert('Lütfen bir oda kodu girin!');
      roomCodeInput.focus();
      return;
    }
    
    hideUsernamePanel();
    if (usernamePanelCallback) {
      usernamePanelCallback(username, roomCode);
    }
  } else {
    hideUsernamePanel();
    if (usernamePanelCallback) {
      usernamePanelCallback(username);
    }
  }
}

// Expose username panel functions globally
window.showUsernamePanel = showUsernamePanel;
window.hideUsernamePanel = hideUsernamePanel;
window.cancelUsernamePanel = cancelUsernamePanel;
window.confirmUsername = confirmUsername;

// Expose multiplayer functions globally
window.hideMultiplayerMenu = hideMultiplayerMenu;
window.createRoom = createRoom;
window.joinRoom = joinRoom;
window.leaveRoom = leaveRoom;
window.copyCurrentRoomCode = copyCurrentRoomCode;
window.startMultiplayerGame = startMultiplayerGame;

// Expose map selector globally
window.showMapSelector = showMapSelector;
window.hideMapSelector = hideMapSelector;
window.selectMap = selectMap;

// === Main Menu Functions ===
function hideMainMenu() {
  document.getElementById('mainMenu').classList.add('hidden');
  if (document.getElementById('multiplayerMenu').classList.contains('hidden') === false) 
    document.getElementById('multiplayerMenu').classList.add('hidden');
}

function showMainMenu() {
  document.getElementById('mainMenu').classList.remove('hidden');
  document.getElementById('multiplayerMenu').classList.add('hidden');
}

function showMultiplayerOptions() {
  document.getElementById('multiplayerMenu').classList.remove('hidden');
  if (document.getElementById('mainMenu').classList.contains('hidden') === false)
    document.getElementById('mainMenu').classList.add('hidden');
}

function backToMainMenu() {
  document.getElementById('multiplayerMenu').classList.add('hidden');
  document.getElementById('mainMenu').classList.remove('hidden');
}

function startSinglePlayer() {
  hideMainMenu();
  showMapSelector();
}

function createRoomFromMenu() {
  hideMainMenu();
  createRoom();
}

function joinRoomFromMenu() {
  hideMainMenu();
  joinRoom();
}

// Expose main menu functions globally
window.hideMainMenu = hideMainMenu;
window.showMainMenu = showMainMenu;
window.showMultiplayerOptions = showMultiplayerOptions;
window.backToMainMenu = backToMainMenu;
window.startSinglePlayer = startSinglePlayer;
window.createRoomFromMenu = createRoomFromMenu;
window.joinRoomFromMenu = joinRoomFromMenu;
window.toggleSound = toggleSound;
