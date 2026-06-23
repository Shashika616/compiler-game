export const GRID_SIZE = 8;

export const LEVELS = [
  {
    name: "Apprentice",
    description: "Learn the basics",
    player: { x: 3, y: 7, direction: "NORTH", hp: 100 },
    enemies: [
      { id: "goblin", x: 3, y: 1, hp: 50 },
      { id: "orc", x: 5, y: 4, hp: 50 }
    ]
  },
  {
    name: "Warrior",
    description: "Face more enemies",
    player: { x: 3, y: 7, direction: "NORTH", hp: 150 },
    enemies: [
      { id: "goblin", x: 2, y: 1, hp: 50 },
      { id: "orc", x: 3, y: 1, hp: 50 },
      { id: "troll", x: 5, y: 3, hp: 75 }
    ]
  },
  {
    name: "Champion",
    description: "Master the arena",
    player: { x: 3, y: 7, direction: "NORTH", hp: 200 },
    enemies: [
      { id: "goblin", x: 1, y: 1, hp: 50 },
      { id: "orc", x: 3, y: 0, hp: 50 },
      { id: "troll", x: 5, y: 1, hp: 75 },
      { id: "drake", x: 6, y: 3, hp: 100 }
    ]
  },
  {
    name: "Legendary",
    description: "Ultimate challenge",
    player: { x: 3, y: 7, direction: "NORTH", hp: 250 },
    enemies: [
      { id: "goblin", x: 0, y: 0, hp: 50 },
      { id: "orc", x: 3, y: 0, hp: 50 },
      { id: "troll", x: 6, y: 0, hp: 75 },
      { id: "drake", x: 1, y: 3, hp: 100 },
      { id: "demon", x: 5, y: 4, hp: 150 }
    ]
  }
];

export let currentLevel = 0;

export function initLevel(levelIndex) {
  currentLevel = levelIndex;
  const level = LEVELS[levelIndex];
  gameState.player = { ...level.player };
  gameState.enemies = level.enemies.map(e => ({ ...e }));
  gameState.currentLevel = levelIndex;
  gameState.maxHealth = level.player.hp;
}

export const gameState = {
  player: {
    x: 3,
    y: 7,
    direction: "NORTH",
    hp: 100
  },
  enemies: [
    { id: "goblin", x: 3, y: 1, hp: 50 },
    { id: "orc", x: 5, y: 4, hp: 50 }
  ],
  currentLevel: 0,
  maxHealth: 100
};

// Initialize level 0 on module load
initLevel(0);