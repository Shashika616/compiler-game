import { gameState } from "../game/state.js";

export function semantic(ast) {
  for (const node of ast) {
    if (node.type === "MOVE" || node.type === "TURN") {
      if (!["NORTH","SOUTH","EAST","WEST"].includes(node.dir)) {
        throw new Error("Semantic Error: Invalid direction");
      }
    }

    if (node.type === "ATTACK") {
      const enemy = gameState.enemies.find(e => e.id === node.target);
      if (!enemy) throw new Error(`Semantic Error: Enemy '${node.target}' does not exist`);

      const dx = Math.abs(enemy.x - gameState.player.x);
      const dy = Math.abs(enemy.y - gameState.player.y);

      if (dx + dy > 1) throw new Error(`Semantic Error: Enemy '${node.target}' not in range`);
    }
  }
}