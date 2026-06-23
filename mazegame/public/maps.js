// === Map Definitions ===
// Tile codes: 0=floor, 1=wall, 2=cheese, 3=goal, 4=start
const M = 1, F = 0, C = 2, G = 3, S = 4;

const MAPS = [
  {
    id: 0,
    name: "First Steps",
    difficulty: "Easy",
    description: "A gentle introduction to maze exploration",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,F,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,M,F,F,F,M,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,M,F,F,F,F,F,M,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,F,M,M,M,F,M,F,M,F,M,F,M],
      [M,F,M,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,M,F,F,F,M,F,F,F,M],
      [M,F,M,F,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M],
      [M,F,M,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 8,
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
  },
  {
    id: 1,
    name: "Winding Path",
    difficulty: "Easy",
    description: "Follow the winding corridors to your destination",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,C,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,F,M,F,M],
      [M,F,M,F,F,F,M,F,F,F,F,F,F,F,F,F,F,M,F,F,F,M,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,M,F,M,F,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 2,
    name: "The Collector",
    difficulty: "Medium",
    description: "Gather three cheese pieces hidden throughout",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,M,F,F,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,F,F,M,G,M],
      [M,M,M,M,F,M,F,M,M,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,M,F,M,C,F,F,M,F,F,F,M,F,F,F,F,F,M,F,F,F,M,F,F,F,M],
      [M,F,M,M,M,M,F,M,M,M,F,M,M,M,M,M,F,M,M,M,M,M,F,M,F,M,M,M,M,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,M,F,F,F,M,F,F,F,F,F,C,F,F,F,M,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,F,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,F,M,F,M],
      [M,F,M,F,F,F,M,F,M,F,M,F,F,F,F,F,M,F,F,F,M,F,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,F,M,F,M,F,M,M,M,F,M,M,M,M,M,F,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,M,F,F,F,M,F,M,F,F,F,F,F,F,F,M,F,F,M,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,C,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 3,
    name: "Branching Tunnels",
    difficulty: "Medium",
    description: "Multiple paths branch out - choose wisely",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,F,M,F,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,M,F,M,F,M,C,F,F,F,F,F,F,M,F,M,F,M,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,F,M,F,M,M,M,M,M,M,M,F,M,F,F,F,M,F,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,M,M,F,F,F,F,F,F,F,M,F,M,M,M,M,M,F,M,F,F,F,M,F,F,F,M,F,M],
      [M,F,M,F,F,M,M,M,M,M,F,M,F,F,F,F,F,F,F,M,F,M,F,M,M,M,M,M,F,M],
      [M,F,M,F,M,M,F,F,F,M,F,M,M,M,M,M,M,M,M,M,F,M,F,F,F,F,F,F,F,M],
      [M,F,M,F,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,M,M,M,M,M,M,M,F,M],
      [M,F,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,F,F,F,C,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,M,M,F,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,C,F,F,F,F,F,M,F,F,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,M,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  
  {
    id: 5,
    name: "Corner Maze",
    difficulty: "Medium",
    description: "Tight corners and narrow passages challenge your navigation",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,F,F,F,F,M,F,M,C,F,F,F,F,M,F,M,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,M,F,M,F,M,C,F,F,F,F,F,M,F,F,F,M,F,F,F,C,F,M,F,M,F,M,F,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,F,M,M,M,M,M,F,M,M,M,F,M,F,M,F,M,F,M],
      [M,F,M,F,M,F,F,F,F,F,F,M,F,F,F,F,F,F,F,M,F,F,F,M,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M],
      [M,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 9,
    name: "Ring Road",
    difficulty: "Medium",
    description: "Navigate the circular pathways to collect all cheese",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,M,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,C,M,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,C,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,F,M,F,F,F,F,F,F,F,F,C,F,F,F,F,F,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,F,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,M],
      [M,F,F,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 4,
    name: "The Sprawl",
    difficulty: "Hard",
    description: "A complex network of passages and dead ends",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,M,F,F,F,M,F,F,F,F,F,M,F,F,F,M,F,F,F,F,F,M,F,F,F,M],
      [M,M,M,M,F,M,F,M,F,M,F,M,M,M,F,M,F,M,F,M,F,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,M,F,M,F,F,F,M,C,F,F,F,F,M,F,F,F,M,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,M,F,F,F,F,F,M,F,F,F,C,F,F,M,F,M,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,F,M,F,M,M,M,F,M,F,M,M,M,M,F,M,F,M,F,M,M,M,M,M,M,M,M,M],
      [M,F,F,F,M,F,M,F,F,F,M,F,M,F,F,M,F,F,F,M,F,M,F,F,F,F,F,F,C,M],
      [M,M,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,M,M,M,F,M,F,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,F,F,F,M,F,M,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,C,F,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 6,
    name: "Divided Realm",
    difficulty: "Hard",
    description: "Two halves connected by a narrow bridge",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,M,F,M],
      [M,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,F,M,F,M,F,M,F,M],
      [M,F,F,F,F,M,F,M,C,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,M],
      [M,F,M,M,M,M,F,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M,F,M],
      [M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,C,F,F,M,F,M],
      [M,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,C,F,F,F,C,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,M,F,M,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,F,M,F,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 7,
    name: "The Labyrinth",
    difficulty: "Hard",
    description: "A true labyrinth with many twists and turns",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,F,F,M,F,F,F,M],
      [M,M,M,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,F,M,F,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,M,F,M,F,M,C,F,F,F,F,M,F,F,F,F,F,M,F,F,F,M,F,M,F,M],
      [M,F,M,M,F,M,F,M,F,M,M,M,M,M,M,M,F,M,M,M,M,M,F,M,M,M,F,M,F,M],
      [M,F,M,F,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M],
      [M,F,M,F,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,F,F,F,F,F,M,F,F,F,F,F,C,F,F,F,M,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M],
      [M,F,F,F,F,F,F,M,F,M,F,M,F,F,F,F,F,M,F,M,F,M,F,F,F,F,F,F,C,M],
      [M,M,M,M,M,M,F,M,F,M,F,M,F,M,M,M,F,M,F,M,F,M,F,M,M,M,M,M,F,M],
      [M,F,F,F,F,M,F,M,F,F,F,M,F,M,F,F,F,M,F,F,F,M,F,M,F,F,F,F,F,M],
      [M,F,M,M,F,M,F,M,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,F,M],
      [M,F,M,F,F,M,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,M,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,G,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 10,
    name: "The Vault",
    difficulty: "Hard",
    description: "Break into the vault and escape with the treasure",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,G,M],
      [M,F,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,M],
      [M,F,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M],
      [M,F,M,M,F,M,F,M,C,F,F,F,F,F,F,F,F,F,F,F,F,F,C,M,F,F,F,M,F,M],
      [M,F,M,F,F,M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M,F,M],
      [M,F,M,F,M,M,F,M,F,M,F,F,F,F,F,F,F,F,F,F,F,M,F,F,F,M,F,M,F,M],
      [M,F,M,F,F,F,F,M,F,M,F,M,M,M,M,M,M,M,M,M,F,M,M,M,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,F,M,F,F,C,F,F,F,F,F,C,F,F,F,F,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,F,F,F,F,F,F,F,M,F,M,F,M,F,M,F,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,M,M,M,M,M,F,M,F,M,F,M,F,M,F,M,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,F,F,F,M,F,M,F,M,F,M,F,M,F,M,F,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,F,F,M,F,F,F,F,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 11,
    name: "Final Challenge",
    difficulty: "Hard",
    description: "The ultimate test of your maze-solving skills",
    map: [
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,S,F,F,F,M,F,F,F,M,F,F,F,M,F,F,F,M,F,F,F,M,F,F,F,M,F,F,G,M],
      [M,M,M,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M,M,M],
      [M,F,F,F,F,M,F,M,F,F,F,M,F,F,F,M,F,F,F,M,F,F,F,M,F,F,F,F,C,M],
      [M,F,M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
      [M,F,M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,F,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M],
      [M,F,M,F,M,C,F,F,F,M,F,F,F,F,F,C,F,F,F,M,F,F,F,F,F,C,F,M,F,M],
      [M,F,M,F,M,M,M,M,F,M,F,M,M,M,M,M,M,M,F,M,F,M,M,M,M,M,F,M,F,M],
      [M,F,M,F,F,F,F,M,F,M,F,M,F,F,F,F,F,M,F,M,F,M,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,F,M,F,M,F,M,F,M,M,M,F,M,F,M,F,M,F,M,F,M,F,M,F,M],
      [M,F,F,F,F,M,F,M,F,F,F,M,F,M,F,M,F,M,F,F,F,M,F,M,F,M,F,M,F,M],
      [M,M,M,M,F,M,F,M,M,M,M,M,F,M,F,M,F,M,M,M,M,M,F,M,F,M,F,M,F,M],
      [M,C,F,F,F,M,F,F,F,F,F,F,F,M,F,F,F,F,F,F,F,F,F,M,F,M,F,M,F,M],
      [M,M,M,M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M,F,M,F,M],
      [M,F,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,F,M,F,M],
      [M,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,F,M],
      [M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M,M],
    ]
  },
  {
    id: 12,
    name: "🎲 Random Maze",
    difficulty: "Random",
    description: "A procedurally generated maze - different every time!",
    map: null, // Will be generated
    isRandom: true
  }
];

// === Random Maze Generator ===
// Uses recursive backtracking algorithm to create perfect mazes

function generateRandomMaze(width = 30, height = 19) {
  let maze, startPos, goalPos, cheesePositions;
  let attempts = 0;
  const maxAttempts = 10;
  
  // Keep generating until we get a fully solvable maze
  do {
    maze = createMaze(width, height);
    const positions = findStartAndGoalPositions(maze, width, height);
    startPos = positions.start;
    goalPos = positions.goal;
    
    // Place start and goal temporarily
    maze[startPos.y][startPos.x] = S;
    maze[goalPos.y][goalPos.x] = G;
    
    // Try to place cheese
    cheesePositions = placeCheeseInMaze(maze, startPos, goalPos, width, height);
    
    // Verify the maze is fully solvable
    const isSolvable = verifyMazeSolvability(maze, startPos, goalPos, cheesePositions, width, height);
    
    if (isSolvable) {
      console.log(`✅ Generated solvable maze with ${cheesePositions.length} cheese pieces`);
      break;
    }
    
    // Reset for next attempt
    maze[startPos.y][startPos.x] = F;
    maze[goalPos.y][goalPos.x] = F;
    cheesePositions.forEach(pos => {
      maze[pos.y][pos.x] = F;
    });
    
    attempts++;
  } while (attempts < maxAttempts);
  
  if (attempts >= maxAttempts) {
    console.warn('Failed to generate solvable maze, using simple fallback');
    return createSimpleFallbackMaze(width, height);
  }
  
  return maze;
}

function placeCheeseInMaze(maze, startPos, goalPos, width, height) {
  // Get all reachable positions from start
  const reachable = getReachablePositions(maze, startPos, width, height);
  
  // Place cheese only in reachable positions
  const cheeseCount = Math.floor(Math.random() * 8) + 5; // 5-12 cheese pieces
  const cheesePositions = [];
  let cheesePlaced = 0;
  const maxCheeseAttempts = 1000;
  let cheeseAttempts = 0;
  
  while (cheesePlaced < cheeseCount && cheeseAttempts < maxCheeseAttempts) {
    const x = Math.floor(Math.random() * (width - 2)) + 1;
    const y = Math.floor(Math.random() * (height - 2)) + 1;
    
    if (maze[y][x] === F && reachable.has(`${x},${y}`)) {
      // Ensure cheese isn't too close to start or goal
      const distFromStart = Math.abs(x - startPos.x) + Math.abs(y - startPos.y);
      const distFromGoal = Math.abs(x - goalPos.x) + Math.abs(y - goalPos.y);
      
      if (distFromStart > 5 && distFromGoal > 5) {
        maze[y][x] = C;
        cheesePositions.push({ x, y });
        cheesePlaced++;
      }
    }
    cheeseAttempts++;
  }
  
  return cheesePositions;
}

// Verify that you can collect all cheese and reach the goal
// CRITICAL: You cannot pass through the goal until all cheese is collected!
function verifyMazeSolvability(maze, startPos, goalPos, cheesePositions, width, height) {
  // MOST IMPORTANT: Check that ALL cheese can be reached WITHOUT going through the goal
  // We do this by temporarily treating the goal as a wall
  const originalGoalTile = maze[goalPos.y][goalPos.x];
  maze[goalPos.y][goalPos.x] = M; // Temporarily block the goal
  
  // Check that each cheese is reachable from start WITHOUT passing through goal
  for (const cheesePos of cheesePositions) {
    if (!isPathExists(maze, startPos, cheesePos, width, height)) {
      console.log(`❌ Cheese at (${cheesePos.x}, ${cheesePos.y}) unreachable without passing through goal`);
      maze[goalPos.y][goalPos.x] = originalGoalTile; // Restore goal
      return false;
    }
  }
  
  // Check that all cheese pieces are mutually reachable WITHOUT passing through goal
  // This ensures you can collect them all in some order
  for (let i = 0; i < cheesePositions.length; i++) {
    for (let j = i + 1; j < cheesePositions.length; j++) {
      if (!isPathExists(maze, cheesePositions[i], cheesePositions[j], width, height)) {
        console.log(`❌ Cheese at (${cheesePositions[j].x}, ${cheesePositions[j].y}) unreachable from cheese at (${cheesePositions[i].x}, ${cheesePositions[i].y})`);
        maze[goalPos.y][goalPos.x] = originalGoalTile; // Restore goal
        return false;
      }
    }
  }
  
  // Restore the goal tile
  maze[goalPos.y][goalPos.x] = originalGoalTile;
  
  // Now check that goal is reachable after collecting all cheese
  // We can test from any cheese position since they're all interconnected
  if (cheesePositions.length > 0) {
    // Test from the last cheese position
    const lastCheese = cheesePositions[cheesePositions.length - 1];
    if (!isPathExists(maze, lastCheese, goalPos, width, height)) {
      console.log(`❌ Goal unreachable after collecting all cheese`);
      return false;
    }
  } else {
    // If no cheese, just check start to goal
    if (!isPathExists(maze, startPos, goalPos, width, height)) {
      console.log(`❌ Goal unreachable from start`);
      return false;
    }
  }
  
  return true;
}

function createMaze(width, height) {
  // Initialize with all walls
  const maze = Array(height).fill(null).map(() => Array(width).fill(M));
  
  // Carve passages starting from (1,1)
  const startX = 1;
  const startY = 1;
  maze[startY][startX] = F;
  
  // Stack for backtracking
  const stack = [[startX, startY]];
  const visited = new Set();
  visited.add(`${startX},${startY}`);
  
  // Directions: [dx, dy]
  const directions = [
    [0, -2], // Up
    [2, 0],  // Right
    [0, 2],  // Down
    [-2, 0]  // Left
  ];
  
  // Shuffle array utility
  function shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
  
  // Carve maze using recursive backtracking
  while (stack.length > 0) {
    const [x, y] = stack[stack.length - 1];
    
    // Get all valid unvisited neighbors
    const neighbors = [];
    shuffle(directions).forEach(([dx, dy]) => {
      const nx = x + dx;
      const ny = y + dy;
      
      if (nx > 0 && nx < width - 1 && ny > 0 && ny < height - 1) {
        if (!visited.has(`${nx},${ny}`)) {
          neighbors.push([nx, ny, dx, dy]);
        }
      }
    });
    
    if (neighbors.length > 0) {
      // Choose random neighbor
      const [nx, ny, dx, dy] = neighbors[0];
      
      // Carve passage between current and neighbor
      maze[y + dy / 2][x + dx / 2] = F;
      maze[ny][nx] = F;
      
      visited.add(`${nx},${ny}`);
      stack.push([nx, ny]);
    } else {
      // Backtrack
      stack.pop();
    }
  }
  
  // Add some random loops (removes ~5% of walls to make it less perfect)
  const loopCount = Math.floor((width * height) / 80);
  for (let i = 0; i < loopCount; i++) {
    const x = Math.floor(Math.random() * (width - 2)) + 1;
    const y = Math.floor(Math.random() * (height - 2)) + 1;
    
    // Only remove walls that have floors on both sides
    if (maze[y][x] === M) {
      const hasFloorAdjacent = 
        (maze[y-1]?.[x] === F) +
        (maze[y+1]?.[x] === F) +
        (maze[y]?.[x-1] === F) +
        (maze[y]?.[x+1] === F);
      
      if (hasFloorAdjacent >= 2) {
        maze[y][x] = F;
      }
    }
  }
  
  return maze;
}

function findStartAndGoalPositions(maze, width, height) {
  // Find start position (top-left area)
  let start = null;
  for (let y = 1; y < height / 3 && !start; y++) {
    for (let x = 1; x < width / 3 && !start; x++) {
      if (maze[y][x] === F) {
        start = { x, y };
      }
    }
  }
  
  // Find goal position (bottom-right area)
  let goal = null;
  for (let y = height - 2; y > (2 * height) / 3 && !goal; y--) {
    for (let x = width - 2; x > (2 * width) / 3 && !goal; x--) {
      if (maze[y][x] === F) {
        goal = { x, y };
      }
    }
  }
  
  // Fallback if not found
  if (!start) start = { x: 1, y: 1 };
  if (!goal) goal = { x: width - 2, y: height - 2 };
  
  return { start, goal };
}

// BFS to check if path exists between start and goal
function isPathExists(maze, start, goal, width, height) {
  if (!start || !goal) return false;
  
  const queue = [start];
  const visited = new Set([`${start.x},${start.y}`]);
  
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  
  while (queue.length > 0) {
    const pos = queue.shift();
    
    // Check if we reached the goal
    if (pos.x === goal.x && pos.y === goal.y) {
      return true;
    }
    
    // Explore neighbors
    for (const [dx, dy] of directions) {
      const nx = pos.x + dx;
      const ny = pos.y + dy;
      const key = `${nx},${ny}`;
      
      if (nx >= 0 && nx < width && ny >= 0 && ny < height &&
          !visited.has(key) && maze[ny][nx] !== M) {
        visited.add(key);
        queue.push({ x: nx, y: ny });
      }
    }
  }
  
  return false;
}

// Get all positions reachable from start (for cheese placement)
function getReachablePositions(maze, start, width, height) {
  const queue = [start];
  const reachable = new Set([`${start.x},${start.y}`]);
  
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  
  while (queue.length > 0) {
    const pos = queue.shift();
    
    for (const [dx, dy] of directions) {
      const nx = pos.x + dx;
      const ny = pos.y + dy;
      const key = `${nx},${ny}`;
      
      if (nx >= 0 && nx < width && ny >= 0 && ny < height &&
          !reachable.has(key) && (maze[ny][nx] === F || maze[ny][nx] === G)) {
        reachable.add(key);
        queue.push({ x: nx, y: ny });
      }
    }
  }
  
  return reachable;
}

// Simple fallback maze if generation fails
function createSimpleFallbackMaze(width, height) {
  const maze = Array(height).fill(null).map(() => Array(width).fill(M));
  
  // Create a simple path from top-left to bottom-right
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      // Create corridors
      if (x % 2 === 1 || y % 2 === 1) {
        maze[y][x] = F;
      }
    }
  }
  
  maze[1][1] = S;
  maze[height - 2][width - 2] = G;
  
  // Add some cheese
  maze[3][5] = C;
  maze[7][10] = C;
  maze[10][15] = C;
  
  return maze;
}

// Function to get or generate random maze
function getRandomMaze() {
  return {
    id: 12,
    name: "🎲 Random Maze",
    difficulty: "Random",
    description: "A procedurally generated maze - different every time!",
    map: generateRandomMaze(30, 19)
  };
}

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MAPS, generateRandomMaze, getRandomMaze };
}