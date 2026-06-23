# 🏆 Achievement System Documentation

## Overview

A comprehensive achievement system has been implemented for the Maze Game (Labirent Yarışı). The system tracks player progress, awards achievements based on various criteria, and displays beautiful notifications when achievements are unlocked.

## Features

### ✨ Core Features

1. **25+ Unique Achievements** across multiple categories
2. **Persistent Progress Tracking** using localStorage
3. **Beautiful Notification System** with animations and sounds
4. **Detailed Statistics Dashboard** showing player performance
5. **Achievement Rarity System** (Common, Rare, Epic, Legendary)
6. **Category-based Organization** for easy browsing
7. **Real-time Progress Updates** during gameplay

### 🎯 Achievement Categories

#### 1. Speed Achievements ⚡
- **Hız Canavarı (Speedster)** - Complete a map in under 30 seconds
- **Şimşek Hızı (Lightning)** - Complete a map in under 15 seconds

#### 2. Efficiency Achievements 🎯
- **Verimli Hareket (Efficient)** - Complete a map in 50 moves or less
- **Mükemmel Yol (Perfect Path)** - Complete a map in 30 moves or less (Legendary!)

#### 3. Completion Achievements 🏅
- **İlk Zafer (First Win)** - Complete your first map
- **Harita Ustası (Map Master)** - Complete all 12 maps at least once
- **Yüzüncü Zafer (Century)** - Complete 100 maps (Legendary!)

#### 4. Cheese Collection Achievements 🧀
- **Peynir Koleksiyoncusu (Cheese Collector)** - Collect 100 cheese total
- **Peynir Lordu (Cheese Lord)** - Collect 1000 cheese total (Legendary!)

#### 5. Multiplayer Achievements 👥
- **Sosyal Oyuncu (Social Player)** - Complete your first multiplayer match
- **Şampiyon (Champion)** - Win 10 multiplayer matches
- **Efsane (Legendary)** - Win 50 multiplayer matches (Legendary!)

#### 6. AI Achievements 🤖
- **AI Gözlemcisi (AI Observer)** - Watch the AI play 10 times

#### 7. Special Achievements 🌟
- **Azimli (Persistent)** - Complete a map with over 200 moves
- **Kaşif (Explorer)** - Win at least 3 times on every map
- **Gece Kuşu (Night Owl)** - Complete a game between 00:00-05:00
- **Sabah Kuşu (Early Bird)** - Complete a game between 05:00-07:00
- **Seri Kazanan (Streaker)** - Win 5 games in a row
- **Geri Dönüş (Comeback)** - Win a multiplayer match from behind

## Usage

### Player Interface

#### Viewing Achievements
- Click the **🏆 floating button** in the bottom-right corner of the screen
- The achievement modal shows:
  - Total progress percentage
  - Detailed statistics (wins, cheese collected, etc.)
  - Category tabs for filtering
  - All achievements with their status

#### Achievement Notifications
- When you unlock an achievement, a beautiful notification slides in from the right
- Notifications include:
  - Achievement icon and name
  - Description
  - Rarity badge
  - Celebratory sound effect

### Statistics Tracked

The system tracks the following statistics:

- **Total Wins** - Number of completed games
- **Total Cheese** - Cumulative cheese collected
- **Total Moves** - Cumulative moves across all games
- **Total Time** - Total time spent playing (in seconds)
- **Unique Maps** - Number of different maps completed
- **Map-specific Wins** - Wins per individual map
- **Best Times** - Fastest completion time per map
- **Best Moves** - Fewest moves per map
- **Multiplayer Games** - Number of multiplayer matches played
- **Multiplayer Wins** - Number of multiplayer victories
- **AI Watched** - Number of times AI was activated
- **Win Streak** - Best consecutive win streak
- **Comeback Wins** - Multiplayer wins from behind

## Technical Implementation

### Architecture

The achievement system consists of two main classes:

1. **AchievementSystem** (`achievements.js`)
   - Core logic for tracking progress
   - Achievement definitions and checking
   - LocalStorage persistence
   - Event system for notifications

2. **AchievementUI** (`achievements.js`)
   - UI rendering and animations
   - Notification system
   - Modal interface
   - Sound effects

### Integration Points

The achievement system integrates with the game at these points:

1. **Game Completion** (`game.js` - `tryMove()` function)
   ```javascript
   window.achievementSystem.recordGameComplete({
     mapId: currentMapId,
     time: gameTime,
     moves: moveCount,
     cheeseCollected: totalCheese,
     isMultiplayer: false,
     isWinner: true
   });
   ```

2. **AI Activation** (`game.js` - `toggleAI()` function)
   ```javascript
   window.achievementSystem.recordAIWatched();
   ```

3. **Multiplayer Wins** (`game.js` - `handleServerMessage()` function)
   - Tracks both wins and participation

### Data Storage

Achievement data is stored in localStorage under the key `'achievementProgress'` with the following structure:

```json
{
  "unlocked": {
    "achievementId": {
      "unlockedAt": 1696521600000,
      "notified": true
    }
  },
  "stats": {
    "totalWins": 42,
    "totalCheese": 250,
    "totalMoves": 1500,
    "totalTime": 3600,
    "uniqueMaps": 8,
    "completedMaps": [0, 1, 2, 3, 4, 5, 6, 7],
    "mapWins": {
      "0": 10,
      "1": 8,
      ...
    },
    "bestTimes": {
      "0": 25,
      "1": 30,
      ...
    },
    "bestMoves": {
      "0": 35,
      "1": 40,
      ...
    },
    "multiplayerGames": 15,
    "multiplayerWins": 7,
    "aiWatched": 12,
    "winStreak": 5,
    "currentStreak": 2,
    "lastWinTime": 1696521600000,
    "comebackWins": 3
  }
}
```

## Customization

### Adding New Achievements

To add a new achievement, edit the `defineAchievements()` method in `achievements.js`:

```javascript
newAchievement: {
  id: 'newAchievement',
  name: 'Achievement Name',
  description: 'Achievement description',
  icon: '🎮',
  category: 'special', // speed, efficiency, completion, cheese, multiplayer, ai, special
  check: (stats) => stats.someStat >= someThreshold,
  rarity: 'rare' // common, rare, epic, legendary
}
```

### Modifying Rarity Colors

Edit the `getRarityColor()` method in the `AchievementSystem` class:

```javascript
getRarityColor(rarity) {
  const colors = {
    common: '#95a5a6',    // Gray
    rare: '#3498db',      // Blue
    epic: '#9b59b6',      // Purple
    legendary: '#f39c12'  // Gold
  };
  return colors[rarity] || colors.common;
}
```

### Styling Notifications

The notification styles can be customized in the `createStyles()` method of the `AchievementUI` class. Key classes:

- `.achievement-notification` - Main notification container
- `.achievement-icon` - Icon display
- `.achievement-info` - Text content
- `.achievement-rarity` - Rarity badge

## Browser Compatibility

The achievement system uses:
- **localStorage** (supported in all modern browsers)
- **Web Audio API** (for sounds - gracefully degrades if unavailable)
- **CSS animations** (supported in all modern browsers)
- **ES6+ JavaScript** (requires modern browser or transpilation)

## Performance Considerations

- Achievement checking is only performed on game completion or specific events
- LocalStorage operations are minimized and batched
- Notification queue prevents UI overload with multiple simultaneous achievements
- Modal uses virtual scrolling for large achievement lists

## Tips for Players

1. **Speed vs Efficiency** - Some achievements reward speed, others reward minimal moves. Choose your strategy!
2. **Explore All Maps** - Each map offers unique challenges and achievement opportunities
3. **Practice with AI** - Watch the AI to learn optimal paths
4. **Multiplayer Mastery** - Consistent multiplayer play unlocks exclusive achievements
5. **Time of Day** - Special achievements are only available at certain hours!
6. **Persistence Pays** - Keep playing to build up your totals for collection achievements

## Troubleshooting

### Achievements Not Saving
- Check browser localStorage permissions
- Ensure cookies/storage is not disabled
- Try clearing cache and refreshing

### Notifications Not Appearing
- Check browser console for errors
- Ensure `achievements.js` is loaded before `game.js`
- Verify notification permissions (for sound)

### Progress Reset
- Use the reset button in the achievements modal with caution
- Export/backup your progress manually if needed
- Note: Progress is tied to browser and device

## Future Enhancements

Potential features for future versions:
- Cloud sync across devices
- Achievement sharing on social media
- Leaderboards for competitive achievements
- Seasonal/limited-time achievements
- Achievement hints system
- Export/import progress functionality
- Achievement point system with rewards

## Credits

Achievement system designed and implemented for Labirent Yarışı (Maze Race Game).
