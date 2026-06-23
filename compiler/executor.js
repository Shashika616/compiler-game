import { gameState } from "../game/state.js";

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
  }
}
