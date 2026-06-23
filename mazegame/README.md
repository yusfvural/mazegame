# 🧀 Labirent Yarışı (Maze Race)

A beautiful, multiplayer maze racing game with AI pathfinding visualization.

## 🎮 Features

### Single Player Mode
- Navigate through a challenging maze using arrow keys or WASD
- Collect all cheese pieces to unlock the exit
- Watch the AI solve the maze using visit-count based pathfinding
- See heatmap visualization of AI's exploration

### Multiplayer Mode 🆕
- **Race Mode**: Compete with up to 6 friends in real-time
- **Invite Links**: Share room codes or direct links
- **Live Updates**: See other players moving with colored indicators
- **Winner System**: First to collect all cheese and reach goal wins
- **Beautiful UI**: Modern design with glassmorphism effects

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Start the server
npm start
```

Then open your browser to: **http://localhost:3000**

## 🎯 How to Play

### Controls
- **Arrow Keys** or **WASD**: Move the mouse
- **Space**: Toggle AI (single player only)
- **R**: Reset game (single player only)

### Single Player
1. Use keyboard to navigate the maze
2. Collect all yellow cheese pieces (🧀)
3. Reach the green goal tile to win
4. Press Space to watch AI solve it

### Multiplayer
1. Click **"🎮 Oda Oluştur"** to create a room
2. Share the room code or click **"📋 Davet Linkini Kopyala"**
3. Wait for friends to join
4. Host clicks **"🏁 YARIŞI BAŞLAT"**
5. Race to collect cheese and reach the goal first!

### To Join a Room
- Click **"🚪 Odaya Katıl"** and enter the room code
- OR click on an invite link from a friend
- OR visit: `http://localhost:3000?join=ROOMCODE`

## 📁 Project Structure

```
mazegame/
├── server.js           # WebSocket server + Express
├── package.json        # Dependencies
├── public/
│   ├── index.html     # Main HTML with modern styling
│   ├── game.js        # Game logic + multiplayer
│   └── assets/        # Pixel art images
│       ├── mouse.png  # Player sprite
│       ├── cheese.png # Collectible cheese
│       ├── wall.png   # Maze walls
│       ├── floor.png  # Walkable tiles
│       └── goal.png   # Exit tile
```

## 🛠️ Technology Stack

- **Backend**: Node.js + Express + WebSocket (ws)
- **Frontend**: Vanilla JavaScript + Canvas API
- **Styling**: Modern CSS with gradients & glassmorphism
- **Real-time Communication**: WebSocket protocol

## 🎨 Design Highlights

- **Gradient Background**: Purple/blue gradient theme
- **Glassmorphism**: Transparent UI elements with blur
- **Smooth Animations**: Button hovers and transitions
- **Responsive Layout**: Works on various screen sizes
- **Smart UI**: Buttons change based on game state

## 🔧 Configuration

### Map Settings (in game.js)
```javascript
const TILE = 32;        // Tile size in pixels
const MAP_COLS = 30;    // Width in tiles
const MAP_ROWS = 19;    // Height in tiles
```

### Server Settings (in server.js)
```javascript
const PORT = 3000;      // Server port
// Room cleanup: 5 minutes after last player leaves
```

## 🤖 AI System

The AI uses a **visit-count based pathfinding** algorithm:
1. Tracks how many times each tile has been visited
2. Prefers tiles with lower visit counts (exploration)
3. Avoids walls and dead ends naturally
4. Eventually finds optimal or near-optimal paths

**Visual Feedback**: Red overlay shows visit frequency
- Lighter = Less visited
- Darker = More visited

## 🌐 Multiplayer Architecture

### Client → Server Messages
- `create_room`: Create new game room
- `join_room`: Join existing room by code
- `start_game`: Host starts the race
- `player_move`: Send position updates
- `player_finished`: Report reaching goal

### Server → Client Messages
- `room_created`: Room code and player ID
- `room_joined`: Confirmation of join
- `player_joined`: New player notification
- `player_left`: Player disconnect
- `game_started`: Race begins
- `player_moved`: Other player position update
- `game_finished`: Winner announcement

## 📊 Room System

- **Room Codes**: 6-character hex codes (e.g., `A3F9B2`)
- **Max Players**: 6 per room
- **Auto-Cleanup**: Empty rooms deleted after 5 minutes
- **Invite Links**: `http://localhost:3000?join=ROOMCODE`

## 🎯 Game Rules

1. **Objective**: Collect all cheese, reach the goal
2. **Movement**: One tile per keypress
3. **Walls**: Block movement (red bricks)
4. **Cheese**: Must collect ALL before exiting
5. **Multiplayer**: First to finish wins! 🏆

## 📝 Future Ideas

- [ ] Multiple maze levels
- [ ] Power-ups and obstacles
- [ ] Chat system
- [ ] Leaderboards
- [ ] Replays
- [ ] Custom maze editor
- [ ] Team races
- [ ] Tournament mode

## 🐛 Troubleshooting

### Server won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill the process or change PORT in server.js
```

### Can't connect to multiplayer
- Make sure server is running
- Check browser console for errors
- Verify WebSocket connection in Network tab

### Players not syncing
- Check internet connection
- Refresh the page
- Leave and rejoin the room

## 📄 License

This is a learning project - feel free to use and modify!

## 🙏 Credits

- Pixel art assets: Custom designed for the game
- Inspired by classic maze games and modern multiplayer mechanics

---

**Have fun racing! 🏁🧀🐭**
