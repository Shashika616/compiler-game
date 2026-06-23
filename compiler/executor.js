import { gameState } from "../game/state.js";

function applyDiagonalDamage() {
  let damage = 0;
  
  for (const enemy of gameState.enemies) {
    const dx = Math.abs(enemy.x - gameState.player.x);
    const dy = Math.abs(enemy.y - gameState.player.y);
    
    // Diagonal adjacency: both dx and dy are 1
    if (dx === 1 && dy === 1) {
      damage += 10;
    }
  }
  
  if (damage > 0) {
    gameState.player.hp -= damage;
  }
  
  return damage;
}

export function execute(ast) {
  for (const node of ast) {
    if (node.type === "MOVE") {
      if (node.dir === "NORTH") gameState.player.y -= node.steps;
      if (node.dir === "SOUTH") gameState.player.y += node.steps;
      if (node.dir === "EAST")  gameState.player.x += node.steps;
      if (node.dir === "WEST")  gameState.player.x -= node.steps;
    }

    if (node.type === "TURN") {
      gameState.player.direction = node.dir;
    }

    if (node.type === "ATTACK") {
      const index = gameState.enemies.findIndex(e => e.id === node.target);
      if (index !== -1) gameState.enemies.splice(index, 1);
    }

    // Apply diagonal damage after each command
    applyDiagonalDamage();
  }
}