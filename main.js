import { lexer } from "./compiler/lexer.js";
import { parser } from "./compiler/parser.js";
import { semantic } from "./compiler/semantic.js";
import { execute, getPlayerHitboxCells } from "./compiler/executor.js";
import { GRID_SIZE, gameState, LEVELS, initLevel } from "./game/state.js";

// ===== DOM REFS =====
const codeEditor = document.getElementById("code");
const lineNumbers = document.getElementById("lineNumbers");
const grid = document.getElementById("grid");
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const attackBtn = document.getElementById("attackBtn");
const clearBtn = document.getElementById("clearBtn");
const errorPanel = document.getElementById("errorPanel");
const errorsEl = document.getElementById("errors");
const levelBadge = document.getElementById("levelBadge");
const levelName = document.getElementById("levelName");
const levelDesc = document.getElementById("levelDesc");
const playerHp = document.getElementById("playerHp");
const hpFill = document.getElementById("hpFill");
const enemyCount = document.getElementById("enemyCount");
const playerPos = document.getElementById("playerPos");
const roundDisplay = document.getElementById("roundDisplay");
const editorModal = document.getElementById("editorModal");
const closeEditorBtn = document.getElementById("closeEditorBtn");
const closeEditorActionBtn = document.getElementById("closeEditorActionBtn");
const roundOverlay = document.getElementById("roundOverlay");
const roundTitle = document.getElementById("roundTitle");
const roundSubtitle = document.getElementById("roundSubtitle");
const resultOverlay = document.getElementById("resultOverlay");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const resultBtn = document.getElementById("resultBtn");

// ===== STATE =====
let isExecuting = false;
let roundNumber = 0;
let tooltipTimeout = null;

// ===== ANIMATION SPEED CONFIG =====
const ANIMATION = {
  ROUND_POPUP_DELAY: 600,
  ROUND_POPUP_DURATION: 2000,
  MOVE_STEP_DELAY: 500,
  MOVE_ANIMATION_DURATION: 300,
  HIT_ANIMATION_DURATION: 500,
  DAMAGE_CHECK_DELAY: 300,
  POST_EXECUTION_DELAY: 400,
};

// ===== CHARACTER DEFINITIONS =====
const CHARACTERS = {
  player: {
    level1: { avatar: '🛡️', name: 'Novice' },
    level2: { avatar: '⚔️', name: 'Warrior' },
    level3: { avatar: '🗡️', name: 'Champion' },
    level4: { avatar: '👑', name: 'Legend' },
  },
  enemies: {
    goblin: { 
      avatar: '🧙', 
      name: 'Goblin',
      damage: '10',
      range: 'X pattern (diagonals) - 1 box',
      description: 'Sneaky little creatures that strike from the shadows.'
    },
    orc: { 
      avatar: '👹', 
      name: 'Orc',
      damage: '10',
      range: 'All neighbors - 1 box',
      description: 'Brutal warriors that crush anything in their path.'
    },
    troll: { 
      avatar: '👿', 
      name: 'Troll',
      damage: '10',
      range: 'X pattern (diagonals) - 2 boxes',
      description: 'Massive beasts that smash from a distance.'
    },
    drake: { 
      avatar: '🐉', 
      name: 'Drake',
      damage: '10',
      range: 'Cardinal 1, Diagonals 2 boxes',
      description: 'Fire-breathing dragons that control the battlefield.'
    },
    demon: { 
      avatar: '👹', 
      name: 'Demon',
      damage: '10',
      range: 'All neighbors - 2 boxes',
      description: 'Dark entities that consume all in their reach.'
    },
  }
};

// ===== TOOLTIP SYSTEM =====
function createTooltip() {
  const tooltip = document.createElement('div');
  tooltip.className = 'tooltip hidden';
  tooltip.innerHTML = `
    <div class="tooltip-content">
      <div class="tooltip-header">
        <span class="tooltip-icon"></span>
        <span class="tooltip-name"></span>
      </div>
      <div class="tooltip-body">
        <div class="tooltip-row">
          <span class="tooltip-label">⚔️ Damage:</span>
          <span class="tooltip-damage"></span>
        </div>
        <div class="tooltip-row">
          <span class="tooltip-label">📐 Range:</span>
          <span class="tooltip-range"></span>
        </div>
        <div class="tooltip-row">
          <span class="tooltip-label">📝 Command:</span>
          <span class="tooltip-command"></span>
        </div>
        <div class="tooltip-description"></div>
      </div>
    </div>
  `;
  document.body.appendChild(tooltip);
  return tooltip;
}

const tooltip = createTooltip();

function showTooltip(event, enemyData) {
  const icon = tooltip.querySelector('.tooltip-icon');
  const name = tooltip.querySelector('.tooltip-name');
  const damage = tooltip.querySelector('.tooltip-damage');
  const range = tooltip.querySelector('.tooltip-range');
  const command = tooltip.querySelector('.tooltip-command');
  const description = tooltip.querySelector('.tooltip-description');
  
  icon.textContent = enemyData.avatar;
  name.textContent = `${enemyData.name} (${enemyData.id})`;
  damage.textContent = enemyData.damage;
  range.textContent = enemyData.range;
  command.textContent = `ATTACK ${enemyData.id};`;
  description.textContent = enemyData.description;
  
  // Make command copyable
  command.style.cursor = 'pointer';
  command.title = 'Click to copy';
  command.onclick = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`ATTACK ${enemyData.id};`).then(() => {
      const originalText = command.textContent;
      command.textContent = '✅ Copied!';
      setTimeout(() => {
        command.textContent = originalText;
      }, 1500);
    }).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = `ATTACK ${enemyData.id};`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      const originalText = command.textContent;
      command.textContent = '✅ Copied!';
      setTimeout(() => {
        command.textContent = originalText;
      }, 1500);
    });
  };
  
  // Position tooltip
  const rect = event.target.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  
  let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
  let top = rect.top - tooltipRect.height - 10;
  
  if (top < 10) {
    top = rect.bottom + 10;
  }
  if (left < 10) {
    left = 10;
  }
  if (left + tooltipRect.width > window.innerWidth - 10) {
    left = window.innerWidth - tooltipRect.width - 10;
  }
  
  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';
  tooltip.classList.remove('hidden');
}

function hideTooltip() {
  tooltip.classList.add('hidden');
}

// ===== LINE NUMBERS =====
function updateLineNumbers() {
  const lines = codeEditor.value.split("\n").length;
  let text = "";
  for (let i = 1; i <= lines; i++) {
    text += i + "\n";
  }
  lineNumbers.textContent = text;
}

codeEditor.addEventListener("input", updateLineNumbers);
updateLineNumbers();

// ===== RENDER =====
function renderGrid() {
  grid.innerHTML = "";
  const hitboxCells = getPlayerHitboxCells();
  const hitboxSet = new Set(hitboxCells.map(cell => `${cell[0]},${cell[1]}`));
  
  const levelIndex = gameState.currentLevel;
  const playerChar = levelIndex === 0 ? CHARACTERS.player.level1 :
                     levelIndex === 1 ? CHARACTERS.player.level2 :
                     levelIndex === 2 ? CHARACTERS.player.level3 :
                     CHARACTERS.player.level4;
  
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.x = x;
      cell.dataset.y = y;
      
      if (hitboxSet.has(`${x},${y}`)) {
        cell.classList.add("in-hitbox");
      }

      let isPlayer = gameState.player.x === x && gameState.player.y === y;
      let enemy = null;
      
      for (const e of gameState.enemies) {
        if (e.x === x && e.y === y) {
          enemy = e;
          break;
        }
      }

      if (isPlayer) {
        cell.classList.add("player");
        cell.innerHTML = `
          <div class="character">
            <div class="character-avatar">${playerChar.avatar}</div>
            <div class="character-name">${playerChar.name}</div>
          </div>
        `;
      } else if (enemy) {
        cell.classList.add("enemy");
        cell.dataset.enemyType = enemy.type;
        cell.dataset.enemyId = enemy.id;
        
        const enemyChar = CHARACTERS.enemies[enemy.type] || CHARACTERS.enemies.goblin;
        // Show the actual ID in lowercase
        const displayName = enemy.id;
        
        cell.innerHTML = `
          <div class="character">
            <div class="character-avatar">${enemyChar.avatar}</div>
            <div class="character-name">${displayName}</div>
          </div>
        `;
        
        // Add tooltip events
        cell.addEventListener('mouseenter', (e) => {
          const enemyData = {
            ...enemyChar,
            id: enemy.id,
            damage: enemyChar.damage || '10',
            range: enemyChar.range || 'Varies',
            description: enemyChar.description || 'A fearsome foe!'
          };
          showTooltip(e, enemyData);
        });
        
        cell.addEventListener('mouseleave', hideTooltip);
        
        // Click to show/hide tooltip (for mobile)
        cell.addEventListener('click', (e) => {
          e.stopPropagation();
          const isVisible = !tooltip.classList.contains('hidden');
          if (isVisible) {
            hideTooltip();
          } else {
            const enemyData = {
              ...enemyChar,
              id: enemy.id,
              damage: enemyChar.damage || '10',
              range: enemyChar.range || 'Varies',
              description: enemyChar.description || 'A fearsome foe!'
            };
            showTooltip(e, enemyData);
          }
        });
      }

      grid.appendChild(cell);
    }
  }
  
  updateStats();
}

// Click anywhere else to hide tooltip
document.addEventListener('click', (e) => {
  if (!e.target.closest('.cell.enemy') && !e.target.closest('.tooltip')) {
    hideTooltip();
  }
});

function updateStats() {
  const maxHp = gameState.maxHealth;
  const currentHp = Math.max(0, gameState.player.hp);
  const hpPercent = (currentHp / maxHp) * 100;
  
  playerHp.textContent = currentHp;
  enemyCount.textContent = gameState.enemies.length;
  playerPos.textContent = `${gameState.player.x}, ${gameState.player.y}`;
  
  hpFill.style.width = hpPercent + "%";
  hpFill.classList.toggle("critical", currentHp <= maxHp * 0.25);
}

// ===== ROUND OVERLAY =====
function showRoundOverlay(roundNum, callback) {
  roundTitle.textContent = `Round ${roundNum}`;
  roundSubtitle.textContent = "Prepare for battle...";
  roundOverlay.classList.remove("hidden");
  
  setTimeout(() => {
    roundSubtitle.textContent = "⚔️ Executing commands...";
  }, ANIMATION.ROUND_POPUP_DELAY);
  
  setTimeout(() => {
    roundOverlay.classList.add("hidden");
    setTimeout(() => {
      if (callback) callback();
    }, 300);
  }, ANIMATION.ROUND_POPUP_DURATION);
}

// ===== RESULT OVERLAY =====
function showResult(isVictory, message, btnText, btnAction) {
  resultTitle.textContent = isVictory ? "🎉 Victory!" : "☠ Defeat";
  resultTitle.style.color = isVictory ? "var(--green-dark)" : "var(--red-medium)";
  resultMessage.textContent = message;
  resultBtn.textContent = btnText;
  resultBtn.onclick = btnAction;
  resultOverlay.classList.remove("hidden");
}

function hideResult() {
  resultOverlay.classList.add("hidden");
}

// ===== ANIMATIONS =====
function animatePlayerMovement(fromX, fromY, toX, toY, callback) {
  const cells = grid.querySelectorAll('.cell');
  let fromCell = null;
  let toCell = null;
  
  cells.forEach(cell => {
    const x = parseInt(cell.dataset.x);
    const y = parseInt(cell.dataset.y);
    if (x === fromX && y === fromY) fromCell = cell;
    if (x === toX && y === toY) toCell = cell;
  });
  
  const levelIndex = gameState.currentLevel;
  const playerChar = levelIndex === 0 ? CHARACTERS.player.level1 :
                     levelIndex === 1 ? CHARACTERS.player.level2 :
                     levelIndex === 2 ? CHARACTERS.player.level3 :
                     CHARACTERS.player.level4;
  
  if (fromCell && toCell) {
    fromCell.classList.remove('player');
    fromCell.innerHTML = '';
    
    toCell.classList.add('player');
    toCell.innerHTML = `
      <div class="character">
        <div class="character-avatar">${playerChar.avatar}</div>
        <div class="character-name">${playerChar.name}</div>
      </div>
    `;
    
    toCell.style.transform = 'scale(1.3)';
    toCell.style.transition = 'transform 0.2s ease';
    setTimeout(() => {
      toCell.style.transform = 'scale(1)';
    }, 200);
  }
  
  gameState.player.x = toX;
  gameState.player.y = toY;
  updateStats();
  
  setTimeout(() => {
    if (callback) callback();
  }, ANIMATION.MOVE_ANIMATION_DURATION);
}

function animateHit(isPlayerHit, enemyId, callback) {
  const cells = grid.querySelectorAll('.cell');
  
  if (isPlayerHit) {
    const playerCell = Array.from(cells).find(c => c.classList.contains('player'));
    if (playerCell) {
      playerCell.classList.add('shake');
      playerCell.classList.add('hit');
      setTimeout(() => {
        playerCell.classList.remove('shake');
        playerCell.classList.remove('hit');
      }, ANIMATION.HIT_ANIMATION_DURATION);
    }
  } else if (enemyId) {
    const enemyCell = Array.from(cells).find(c => c.dataset.enemyId === enemyId);
    if (enemyCell) {
      enemyCell.classList.add('damaged');
      setTimeout(() => {
        enemyCell.classList.remove('damaged');
        const enemy = gameState.enemies.find(e => e.id === enemyId);
        if (enemy && enemy.hp <= 0) {
          renderGrid();
        }
      }, ANIMATION.HIT_ANIMATION_DURATION);
    }
  }
  
  setTimeout(() => {
    if (callback) callback();
  }, ANIMATION.HIT_ANIMATION_DURATION);
}

// ===== LEVEL MANAGEMENT =====
function switchLevel(levelIndex) {
  initLevel(levelIndex);
  roundNumber = 0;
  hideResult();
  hideError();
  hideTooltip();
  renderGrid();
  updateStats();
  updateLevelUI(levelIndex);
  closeEditorModal();
}

function updateLevelUI(levelIndex) {
  const level = LEVELS[levelIndex];
  levelBadge.textContent = `Level ${levelIndex + 1}`;
  levelName.textContent = level.name;
  levelDesc.textContent = level.description;
  
  document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("active"));
  const btn = document.querySelector(`[data-level="${levelIndex}"]`);
  if (btn) btn.classList.add("active");
}

// ===== ERROR HANDLING =====
function showError(message) {
  isExecuting = false;
  errorPanel.classList.remove("hidden");
  errorsEl.textContent = message;
  if (editorModal.classList.contains("hidden") === false) {
    errorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function hideError() {
  errorPanel.classList.add("hidden");
}

// ===== SAFE EXECUTION WRAPPER =====
function safeExecute(code) {
  try {
    const trimmed = code.trim();
    if (!trimmed) {
      throw new Error("No commands to execute. Write some commands first!");
    }
    
    const lines = trimmed.split('\n').filter(line => line.trim());
    for (const line of lines) {
      const clean = line.trim();
      if (clean && !clean.endsWith(';')) {
        throw new Error(`Missing semicolon at end of line: "${clean}"`);
      }
    }
    
    const tokens = lexer(code);
    const ast = parser(tokens);
    
    for (const node of ast) {
      semantic([node]);
    }
    
    return ast;
  } catch (e) {
    throw new Error(e.message || "Compilation error");
  }
}

// ===== EDITOR MODAL =====
function openEditorModal() {
  if (isExecuting) return;
  editorModal.classList.remove("hidden");
  codeEditor.focus();
  updateLineNumbers();
}

function closeEditorModal() {
  editorModal.classList.add("hidden");
  hideError();
}

// ===== EXECUTION =====
function executeGame() {
  if (isExecuting) return;
  
  const code = codeEditor.value;
  hideError();
  hideResult();
  hideTooltip();
  
  try {
    const ast = safeExecute(code);
    
    isExecuting = true;
    roundNumber++;
    roundDisplay.textContent = `Round ${roundNumber}`;
    
    closeEditorModal();
    
    showRoundOverlay(roundNumber, () => {
      let moveSteps = [];
      let attackCommands = [];
      let turnCommands = [];
      
      for (const node of ast) {
        if (node.type === 'MOVE') {
          moveSteps.push(node);
        } else if (node.type === 'ATTACK') {
          attackCommands.push(node);
        } else if (node.type === 'TURN') {
          turnCommands.push(node);
        }
      }
      
      for (const node of turnCommands) {
        try {
          execute([node]);
        } catch (e) {
          showError(`Turn execution error: ${e.message}`);
          isExecuting = false;
          return;
        }
      }
      
      executeMovesSequentially(moveSteps, 0, () => {
        executeAttacksSequentially(attackCommands, 0, () => {
          checkDamageAfterExecution(() => {
            renderGrid();
            
            setTimeout(() => {
              isExecuting = false;
              
              if (gameState.player.hp <= 0) {
                showResult(false, `Defeated! ${gameState.enemies.length} enemies remain.`, "Try Again", () => {
                  hideResult();
                  resetGame();
                });
              } else if (gameState.enemies.length === 0) {
                if (gameState.currentLevel < LEVELS.length - 1) {
                  showResult(true, `Level ${gameState.currentLevel + 1} Complete!`, "Next Level", () => {
                    hideResult();
                    nextLevel();
                  });
                } else {
                  showResult(true, "🏆 All Levels Complete! You are a Master!", "Play Again", () => {
                    hideResult();
                    switchLevel(0);
                  });
                }
              }
            }, ANIMATION.POST_EXECUTION_DELAY);
          });
        });
      });
    });
    
  } catch (e) {
    showError(e.message);
    isExecuting = false;
  }
}

function executeMovesSequentially(moves, index, callback) {
  if (index >= moves.length) {
    if (callback) callback();
    return;
  }
  
  const move = moves[index];
  const fromX = gameState.player.x;
  const fromY = gameState.player.y;
  
  try {
    execute([move]);
  } catch (e) {
    showError(`Move execution error: ${e.message}`);
    isExecuting = false;
    return;
  }
  
  const toX = gameState.player.x;
  const toY = gameState.player.y;
  
  animatePlayerMovement(fromX, fromY, toX, toY, () => {
    checkDamageAfterExecution(() => {
      setTimeout(() => {
        executeMovesSequentially(moves, index + 1, callback);
      }, ANIMATION.MOVE_STEP_DELAY);
    });
  });
}

function executeAttacksSequentially(attacks, index, callback) {
  if (index >= attacks.length) {
    if (callback) callback();
    return;
  }
  
  const attack = attacks[index];
  
  try {
    execute([attack]);
  } catch (e) {
    showError(`Attack execution error: ${e.message}`);
    isExecuting = false;
    return;
  }
  
  const enemy = gameState.enemies.find(e => e.id === attack.target);
  if (enemy && enemy.hp <= 0) {
    animateHit(false, enemy.id, () => {
      renderGrid();
      setTimeout(() => {
        executeAttacksSequentially(attacks, index + 1, callback);
      }, ANIMATION.MOVE_STEP_DELAY);
    });
  } else {
    renderGrid();
    setTimeout(() => {
      executeAttacksSequentially(attacks, index + 1, callback);
    }, ANIMATION.MOVE_STEP_DELAY);
  }
}

function checkDamageAfterExecution(callback) {
  const hitboxCells = getPlayerHitboxCells();
  const playerX = gameState.player.x;
  const playerY = gameState.player.y;
  const isInHitbox = hitboxCells.some(([x, y]) => x === playerX && y === playerY);
  
  if (isInHitbox && gameState.enemies.length > 0) {
    const damage = gameState.enemies.length * 10;
    gameState.player.hp -= damage;
    animateHit(true, null, () => {
      renderGrid();
      updateStats();
      setTimeout(() => {
        if (callback) callback();
      }, ANIMATION.DAMAGE_CHECK_DELAY);
    });
  } else {
    setTimeout(() => {
      if (callback) callback();
    }, ANIMATION.DAMAGE_CHECK_DELAY);
  }
}

// ===== RESET =====
function resetGame() {
  if (isExecuting) return;
  const levelIndex = gameState.currentLevel;
  switchLevel(levelIndex);
}

function nextLevel() {
  const nextIndex = gameState.currentLevel + 1;
  if (nextIndex < LEVELS.length) {
    switchLevel(nextIndex);
  }
}

// ===== CLEAR EDITOR =====
function clearEditor() {
  codeEditor.value = "";
  updateLineNumbers();
  hideError();
  codeEditor.focus();
}

// ===== EVENT LISTENERS =====
runBtn.addEventListener("click", executeGame);
resetBtn.addEventListener("click", resetGame);
attackBtn.addEventListener("click", openEditorModal);
clearBtn.addEventListener("click", clearEditor);
closeEditorBtn.addEventListener("click", closeEditorModal);
closeEditorActionBtn.addEventListener("click", closeEditorModal);

editorModal.addEventListener("click", (e) => {
  if (e.target === editorModal) closeEditorModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    executeGame();
  }
  if (e.key === "Escape") {
    closeEditorModal();
    hideTooltip();
  }
});

// ===== LEVEL BUTTONS =====
function setupLevelButtons() {
  document.querySelectorAll(".level-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const levelIndex = parseInt(btn.dataset.level);
      if (!isExecuting) switchLevel(levelIndex);
    });
  });
}

// ===== GUIDE TABS =====
function setupGuideTabs() {
  const tabButtons = document.querySelectorAll(".guide-tab-btn");
  const tabContents = document.querySelectorAll(".guide-tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;
      tabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });
}

// ===== INIT =====
setupLevelButtons();
setupGuideTabs();
switchLevel(0);