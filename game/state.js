export const GRID_SIZE = 8;

export const gameState = {
  player: {
    x: 3,
    y: 3,
    direction: "NORTH",
    hp: 100
  },
  enemies: [
    { id: "enemy1", x: 3, y: 1, hp: 50 },
    { id: "enemy2", x: 5, y: 4, hp: 50 }
  ]
};
