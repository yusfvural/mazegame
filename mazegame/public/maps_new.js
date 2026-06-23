// === Map Definitions ===
// Tile codes: 0=floor, 1=wall, 2=cheese, 3=goal, 4=start
const M = 1, F = 0, C = 2, G = 3, S = 4;

const MAPS = [
  {
    id: 0,
    name: "Open Halls",
    difficulty: "Easy",
    description: "Large open areas connected by hallways",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,F,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,F,F,F,F,F,F,F,F,F,F,M,M,M,F,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,F,M,M,M,F,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,F,F,C,F,F,F,F,M,F,F,F,F,C,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,M,M,M,F,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  }
];

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MAPS };
}
