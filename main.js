import { lexer } from "./compiler/lexer.js";
import { parser } from "./compiler/parser.js";
import { semantic } from "./compiler/semantic.js";
import { execute, getPlayerHitboxCells } from "./compiler/executor.js";
import { GRID_SIZE, gameState, LEVELS, initLevel } from "./game/state.js";

// ===== LINE NUMBER UPDATER =====
const codeEditor = document.getElementById("code");
const lineNumbers = document.getElementById("lineNumbers");

function updateLineNumbers() {
  const lines = codeEditor.value.split("\n").length;
  let lineNumbersText = "";
  for (let i = 1; i <= lines; i++) {
    lineNumbersText += i + "\n";
  }
  lineNumbers.textContent = lineNumbersText;
}

codeEditor.addEventListener("input", updateLineNumbers);
updateLineNumbers();

// ===== LEVEL MANAGEMENT =====
function setupLevelButtons() {
  document.querySelectorAll(".level-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const levelIndex = parseInt(btn.dataset.level);
      switchLevel(levelIndex);
    });
  });
}

function switchLevel(levelIndex) {
  initLevel(levelIndex);
  
  // Update UI
  document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("active"));
  document.querySelector(`[data-level="${levelIndex}"]`).classList.add("active");
  
  const level = LEVELS[levelIndex];
  document.getElementById("levelBadge").textContent = `Level ${levelIndex + 1}`;
  document.getElementById("levelName").textContent = level.name;
  document.getElementById("levelDesc").textContent = level.description;
  
  hideGameStatus();
  codeEditor.focus();
  renderGrid();
  updateStats();
  hideError();
}

// ===== ERROR HANDLING =====
function showError(message) {
  const errorPanel = document.getElementById("errorPanel");
  const errorBox = document.getElementById("errors");
  errorPanel.classList.remove("hidden");
  errorBox.textContent = message;
}

function hideError() {
  const errorPanel = document.getElementById("errorPanel");
  errorPanel.classList.add("hidden");
}

// ===== GAME STATUS =====
function showGameStatus(isVictory, message) {
  const statusPanel = document.getElementById("gameStatus");
  const statusTitle = document.getElementById("statusTitle");
  const statusMessage = document.getElementById("statusMessage");
  
  statusTitle.textContent = isVictory ? "🎉 Victory!" : "☠ Game Over";
  statusTitle.style.color = isVictory ? "var(--accent-secondary)" : "var(--accent-danger)";
  statusMessage.textContent = message;
  
  statusPanel.classList.remove("hidden");
}

function hideGameStatus() {
  document.getElementById("gameStatus").classList.add("hidden");
}

// ===== ENEMY ICON MAPPING =====
const enemyIcons = {
  "goblin": "🧙",
  "orc": "👹",
  "troll": "👿",
  "drake": "🐉",
  "demon": "👹"
};

// ===== GAME STATE RENDERER =====
function renderGrid() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  
  // Get all hitbox cells
  const hitboxCells = getPlayerHitboxCells();
  const hitboxSet = new Set(hitboxCells.map(cell => `${cell[0]},${cell[1]}`));
  
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      
      // Check if this cell is in a hitbox
      if (hitboxSet.has(`${x},${y}`)) {
        cell.classList.add("in-hitbox");
      }

      // Check if player is here
      if (gameState.player.x === x && gameState.player.y === y) {
        cell.classList.add("player");
        cell.innerHTML = `
          <div class="cell-content">
            <div class="cell-icon">⚔</div>
            <div class="cell-label">YOU</div>
          </div>
        `;
      } else {
        // Check if enemy is here
        let enemyFound = false;
        for (const enemy of gameState.enemies) {
          if (enemy.x === x && enemy.y === y) {
            cell.classList.add("enemy");
            cell.dataset.enemyType = enemy.type;
            const displayName = enemy.id.toUpperCase();
            const icon = enemyIcons[enemy.type] || "■";
            cell.innerHTML = `
              <div class="cell-content">
                <div class="cell-icon">${icon}</div>
                <div class="cell-label">${displayName}</div>
              </div>
            `;
            enemyFound = true;
            break;
          }
        }
      }

      grid.appendChild(cell);
    }
  }
  
  updateStats();
}

function updateStats() {
  const maxHp = gameState.maxHealth;
  const currentHp = gameState.player.hp;
  const hpPercent = Math.max(0, (currentHp / maxHp) * 100);
  
  document.getElementById("playerHp").textContent = Math.max(0, currentHp);
  document.getElementById("enemyCount").textContent = gameState.enemies.length;
  document.getElementById("playerPos").textContent = `${gameState.player.x}, ${gameState.player.y}`;
  
  // Update HP bar
  const hpFill = document.querySelector(".hp-fill");
  hpFill.style.width = hpPercent + "%";
  
  if (currentHp <= maxHp * 0.25) {
    hpFill.classList.add("critical");
  } else {
    hpFill.classList.remove("critical");
  }
}

// ===== GAME EXECUTION =====
function executeGame() {
  const code = codeEditor.value;
  hideError();
  hideGameStatus();

  try {
    const tokens = lexer(code);
    const ast = parser(tokens);

    for (const node of ast) {
      semantic([node]);
      execute([node]);
    }

    renderGrid();
    
    // Check game state
    if (gameState.player.hp <= 0) {
      showGameStatus(false, `Defeated! You ran out of health. (${gameState.enemies.length} enemies remain)`);
    } else if (gameState.enemies.length === 0) {
      if (gameState.currentLevel < LEVELS.length - 1) {
        showGameStatus(true, `Level ${gameState.currentLevel + 1} Complete!`);
      } else {
        showGameStatus(true, "All Levels Complete! You are a Master!");
      }
    }
  } catch (e) {
    showError(e.message);
  }
}

// ===== GAME RESET =====
function resetGame() {
  const levelIndex = gameState.currentLevel;
  switchLevel(levelIndex);
}

function nextLevel() {
  const nextLevelIndex = gameState.currentLevel + 1;
  if (nextLevelIndex < LEVELS.length) {
    switchLevel(nextLevelIndex);
  }
}

// ===== EVENT LISTENERS =====
document.getElementById("runBtn").addEventListener("click", executeGame);
document.getElementById("resetBtn").addEventListener("click", resetGame);

const nextLevelBtn = document.getElementById("nextLevelBtn");
if (nextLevelBtn) {
  nextLevelBtn.addEventListener("click", nextLevel);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener("keydown", (e) => {
  // Ctrl+Enter or Cmd+Enter to run
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    executeGame();
  }
});

// ===== INITIAL SETUP =====
setupLevelButtons();
switchLevel(0);

// ===== TAB SWITCHING =====
function setupGuideTabs() {
  const tabButtons = document.querySelectorAll(".guide-tab-btn");
  const tabContents = document.querySelectorAll(".guide-tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;

      // Remove active class from all buttons and contents
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      // Add active class to clicked button and corresponding content
      btn.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });
}

setupGuideTabs();