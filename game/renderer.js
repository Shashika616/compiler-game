import { GRID_SIZE, gameState } from "./state.js";

const grid = document.getElementById("grid");

export function renderGrid() {
  grid.innerHTML = "";
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (gameState.player.x === x && gameState.player.y === y) cell.classList.add("player");

      for (const enemy of gameState.enemies) {
        if (enemy.x === x && enemy.y === y) cell.classList.add("enemy");
      }

      grid.appendChild(cell);
    }
  }
}
