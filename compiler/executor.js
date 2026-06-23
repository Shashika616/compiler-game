import { gameState, GRID_SIZE } from "../game/state.js";

// Helper function to check if a position is in bounds
function isInBounds(x, y) {
  return x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE;
}

// Helper function to get hitbox cells for an enemy based on type
function getHitboxCells(enemy) {
  const hitbox = [];
  const ex = enemy.x;
  const ey = enemy.y;

  if (enemy.type === "goblin") {
    // X pattern, 1 box range (diagonals only)
    const diagonals = [
      [ex - 1, ey - 1],
      [ex + 1, ey - 1],
      [ex - 1, ey + 1],
      [ex + 1, ey + 1]
    ];
    for (const [x, y] of diagonals) {
      if (isInBounds(x, y)) hitbox.push([x, y]);
    }
  } else if (enemy.type === "orc") {
    // All neighbors, 1 box range (3x3 square)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const x = ex + dx;
        const y = ey + dy;
        if (isInBounds(x, y) && !(dx === 0 && dy === 0)) {
          hitbox.push([x, y]);
        }
      }
    }
  } else if (enemy.type === "troll") {
    // X pattern, 2 box range (diagonals up to 2)
    for (let dist = 1; dist <= 2; dist++) {
      const diagonals = [
        [ex - dist, ey - dist],
        [ex + dist, ey - dist],
        [ex - dist, ey + dist],
        [ex + dist, ey + dist]
      ];
      for (const [x, y] of diagonals) {
        if (isInBounds(x, y)) hitbox.push([x, y]);
      }
    }
  } else if (enemy.type === "drake") {
    // Orthogonal 1, Diagonal 2
    // Cardinal directions (up to 1)
    const cardinals = [
      [ex - 1, ey], [ex + 1, ey],
      [ex, ey - 1], [ex, ey + 1]
    ];
    for (const [x, y] of cardinals) {
      if (isInBounds(x, y)) hitbox.push([x, y]);
    }
    // Diagonals (up to 2)
    for (let dist = 1; dist <= 2; dist++) {
      const diagonals = [
        [ex - dist, ey - dist],
        [ex + dist, ey - dist],
        [ex - dist, ey + dist],
        [ex + dist, ey + dist]
      ];
      for (const [x, y] of diagonals) {
        if (isInBounds(x, y)) hitbox.push([x, y]);
      }
    }
  } else if (enemy.type === "demon") {
    // All neighbors, 2 box range (5x5 square)
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        const x = ex + dx;
        const y = ey + dy;
        if (isInBounds(x, y) && !(dx === 0 && dy === 0)) {
          hitbox.push([x, y]);
        }
      }
    }
  }

  return hitbox;
}

// Check if player is in any enemy hitbox and apply damage
function checkAndApplyHitboxDamage() {
  let damage = 0;
  
  for (const enemy of gameState.enemies) {
    const hitbox = getHitboxCells(enemy);
    for (const [x, y] of hitbox) {
      if (gameState.player.x === x && gameState.player.y === y) {
        damage += 10;
        break; // Only count damage from this enemy once
      }
    }
  }
  
  if (damage > 0) {
    gameState.player.hp -= damage;
  }
  
  return damage;
}

// Get all hitbox cells for rendering
export function getPlayerHitboxCells() {
  const hitboxes = [];
  for (const enemy of gameState.enemies) {
    const cells = getHitboxCells(enemy);
    hitboxes.push(...cells);
  }
  return hitboxes;
}

export function execute(ast) {
  for (const node of ast) {
    if (node.type === "MOVE") {
      let newX = gameState.player.x;
      let newY = gameState.player.y;

      if (node.dir === "NORTH") newY -= node.steps;
      if (node.dir === "SOUTH") newY += node.steps;
      if (node.dir === "EAST")  newX += node.steps;
      if (node.dir === "WEST")  newX -= node.steps;

      // Check bounds
      if (isInBounds(newX, newY)) {
        gameState.player.x = newX;
        gameState.player.y = newY;
      } else {
        throw new Error(`Semantic Error: Cannot move out of bounds (valid range: 0-${GRID_SIZE - 1})`);
      }
    }

    if (node.type === "TURN") {
      gameState.player.direction = node.dir;
    }

    if (node.type === "ATTACK") {
      const index = gameState.enemies.findIndex(e => e.id === node.target);
      if (index !== -1) gameState.enemies.splice(index, 1);
    }

    // Check hitboxes and apply damage
    checkAndApplyHitboxDamage();
  }
}