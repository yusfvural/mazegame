const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const crypto = require('crypto');

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 3000;

// Game rooms storage
const rooms = new Map();

// Generate unique room code
function generateRoomCode() {
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

// Room class
class GameRoom {
  constructor(roomCode) {
    this.roomCode = roomCode;
    this.players = new Map();
    this.gameStarted = false;
    this.winner = null;
    this.createdAt = Date.now();
  }

  addPlayer(playerId, ws, playerName) {
    this.players.set(playerId, {
      id: playerId,
      name: playerName,
      ws: ws,
      x: 1,
      y: 1,
      direction: 0,
      hasCheese: false,
      cheeseCollected: 0,
      finished: false,
      color: this.getPlayerColor(this.players.size)
    });
  }

  removePlayer(playerId) {
    this.players.delete(playerId);
  }

  getPlayerColor(index) {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#95E1D3', '#F38181', '#AA96DA'];
    return colors[index % colors.length];
  }

  broadcast(message, excludeId = null) {
    this.players.forEach((player, id) => {
      if (id !== excludeId && player.ws.readyState === 1) {
        player.ws.send(JSON.stringify(message));
      }
    });
  }

  getPlayersData() {
    const data = [];
    this.players.forEach((player) => {
      data.push({
        id: player.id,
        name: player.name,
        x: player.x,
        y: player.y,
        direction: player.direction,
        hasCheese: player.hasCheese,
        cheeseCollected: player.cheeseCollected,
        finished: player.finished,
        color: player.color
      });
    });
    return data;
  }
}

// WebSocket connection handler
wss.on('connection', (ws) => {
  let currentRoom = null;
  let playerId = crypto.randomBytes(8).toString('hex');

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data);

      switch (message.type) {
        case 'create_room':
          const roomCode = generateRoomCode();
          const room = new GameRoom(roomCode);
          rooms.set(roomCode, room);
          room.addPlayer(playerId, ws, message.playerName || 'Player');
          currentRoom = roomCode;

          ws.send(JSON.stringify({
            type: 'room_created',
            roomCode: roomCode,
            playerId: playerId,
            players: room.getPlayersData()
          }));
          break;

        case 'join_room':
          const joinRoom = rooms.get(message.roomCode);
          if (!joinRoom) {
            ws.send(JSON.stringify({ type: 'error', message: 'Room not found' }));
            break;
          }
          if (joinRoom.gameStarted) {
            ws.send(JSON.stringify({ type: 'error', message: 'Game already started' }));
            break;
          }
          if (joinRoom.players.size >= 6) {
            ws.send(JSON.stringify({ type: 'error', message: 'Room is full' }));
            break;
          }

          joinRoom.addPlayer(playerId, ws, message.playerName || 'Player');
          currentRoom = message.roomCode;

          ws.send(JSON.stringify({
            type: 'room_joined',
            roomCode: message.roomCode,
            playerId: playerId,
            players: joinRoom.getPlayersData()
          }));

          joinRoom.broadcast({
            type: 'player_joined',
            players: joinRoom.getPlayersData()
          });
          break;

        case 'start_game':
          if (currentRoom) {
            const startRoom = rooms.get(currentRoom);
            if (startRoom && !startRoom.gameStarted) {
              startRoom.gameStarted = true;
              
              // Store the map ID if provided
              if (message.mapId !== undefined) {
                startRoom.currentMapId = message.mapId;
              }
              
              startRoom.broadcast({
                type: 'game_started',
                players: startRoom.getPlayersData(),
                mapId: startRoom.currentMapId
              }, null);
              
              ws.send(JSON.stringify({
                type: 'game_started',
                players: startRoom.getPlayersData(),
                mapId: startRoom.currentMapId
              }));
            }
          }
          break;

        case 'player_move':
          if (currentRoom) {
            const moveRoom = rooms.get(currentRoom);
            if (moveRoom) {
              const player = moveRoom.players.get(playerId);
              if (player) {
                player.x = message.x;
                player.y = message.y;
                player.direction = message.direction;
                player.hasCheese = message.hasCheese;
                player.cheeseCollected = message.cheeseCollected;

                moveRoom.broadcast({
                  type: 'player_moved',
                  playerId: playerId,
                  x: message.x,
                  y: message.y,
                  direction: message.direction,
                  hasCheese: message.hasCheese,
                  cheeseCollected: message.cheeseCollected
                }, playerId);
              }
            }
          }
          break;

        case 'player_finished':
          if (currentRoom) {
            const finishRoom = rooms.get(currentRoom);
            if (finishRoom) {
              const player = finishRoom.players.get(playerId);
              if (player && !player.finished) {
                player.finished = true;
                
                if (!finishRoom.winner) {
                  finishRoom.winner = playerId;
                  
                  // Determine next map (cycle through maps)
                  const nextMapId = (finishRoom.currentMapId !== undefined ? finishRoom.currentMapId + 1 : 1) % 12;
                  finishRoom.currentMapId = nextMapId;
                  
                  finishRoom.broadcast({
                    type: 'game_finished',
                    winnerId: playerId,
                    winnerName: player.name,
                    players: finishRoom.getPlayersData(),
                    nextMapId: nextMapId
                  }, null);
                  
                  ws.send(JSON.stringify({
                    type: 'game_finished',
                    winnerId: playerId,
                    winnerName: player.name,
                    players: finishRoom.getPlayersData(),
                    nextMapId: nextMapId
                  }));
                  
                  // Auto-change map after 5 seconds
                  setTimeout(() => {
                    if (rooms.has(currentRoom)) {
                      finishRoom.gameStarted = false;
                      finishRoom.winner = null;
                      // Reset all players
                      finishRoom.players.forEach(p => {
                        p.finished = false;
                        p.cheeseCollected = 0;
                        p.hasCheese = false;
                      });
                      
                      finishRoom.broadcast({
                        type: 'change_map',
                        mapId: nextMapId,
                        autoStart: true
                      }, null);
                    }
                  }, 5000);
                }
              }
            }
          }
          break;
      }
    } catch (err) {
      console.error('Error handling message:', err);
    }
  });

  ws.on('close', () => {
    if (currentRoom) {
      const room = rooms.get(currentRoom);
      if (room) {
        room.removePlayer(playerId);
        room.broadcast({
          type: 'player_left',
          playerId: playerId,
          players: room.getPlayersData()
        });

        // Clean up empty rooms after 5 minutes
        if (room.players.size === 0) {
          setTimeout(() => {
            if (room.players.size === 0) {
              rooms.delete(currentRoom);
            }
          }, 5 * 60 * 1000);
        }
      }
    }
  });
});

app.use(express.static('public'));

server.listen(PORT, () => {
  console.log(`Maze game running: http://localhost:${PORT}`);
  console.log(`WebSocket server ready for multiplayer!`);
});
