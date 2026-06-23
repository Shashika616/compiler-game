export const GRID_SIZE = 16;

export const LEVELS = [
  {
    name: "Apprentice",
    description: "Learn the basics with goblins",
    player: { x: 8, y: 14, direction: "NORTH", hp: 100 },
    enemies: [
      { id: "goblin1", type: "goblin", x: 8, y: 3, hp: 50 },
      { id: "goblin2", type: "goblin", x: 5, y: 8, hp: 50 }
    ]
  },
  {
    name: "Warrior",
    description: "Face mixed enemy types",
    player: { x: 8, y: 14, direction: "NORTH", hp: 150 },
    enemies: [
      { id: "goblin1", type: "goblin", x: 4, y: 2, hp: 50 },
      { id: "orc1", type: "orc", x: 8, y: 4, hp: 50 },
      { id: "troll1", type: "troll", x: 12, y: 7, hp: 75 }
    ]
  },
  {
    name: "Champion",
    description: "Master complex hitbox ranges",
    player: { x: 8, y: 14, direction: "NORTH", hp: 200 },
    enemies: [
      { id: "goblin1", type: "goblin", x: 2, y: 2, hp: 50 },
      { id: "orc1", type: "orc", x: 8, y: 3, hp: 50 },
      { id: "troll1", type: "troll", x: 13, y: 5, hp: 75 },
      { id: "drake1", type: "drake", x: 5, y: 10, hp: 100 }
    ]
  },
  {
    name: "Legendary",
    description: "Ultimate challenge with all enemy types",
    player: { x: 8, y: 14, direction: "NORTH", hp: 250 },
    enemies: [
      { id: "goblin1", type: "goblin", x: 2, y: 1, hp: 50 },
      { id: "orc1", type: "orc", x: 7, y: 2, hp: 50 },
      { id: "orc2", type: "orc", x: 13, y: 3, hp: 50 },
      { id: "troll1", type: "troll", x: 4, y: 7, hp: 75 },
      { id: "drake1", type: "drake", x: 11, y: 6, hp: 100 },
      { id: "demon1", type: "demon", x: 8, y: 10, hp: 150 }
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
    x: 8,
    y: 14,
    direction: "NORTH",
    hp: 100
  },
  enemies: [
    { id: "goblin1", type: "goblin", x: 8, y: 3, hp: 50 },
    { id: "goblin2", type: "goblin", x: 5, y: 8, hp: 50 }
  ],
  currentLevel: 0,
  maxHealth: 100
};

// Initialize level 0 on module load
initLevel(0);