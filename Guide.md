# Compiler Arena - Complete Guide

## 📚 About This Guide

The in-game guide has **3 interactive tabs** to help you learn and play:

1. **How to Play** - Learn the game mechanics
2. **Keywords** - Command syntax reference
3. **Enemy Types** - Enemy patterns and ranges

Access them in the left panel of the game, below the code editor.

---

## 🎮 How to Play Tab

### Objective
Defeat all enemies without your health reaching zero.

### Game Flow
1. **Observe** - Study enemy positions and their damage zones (light red)
2. **Plan** - Design a safe path through the grid
3. **Write** - Enter commands in the script editor
4. **Execute** - Click "Compile & Run" or press Cmd/Ctrl+Enter
5. **Adapt** - If you took damage, reset and try again

### Important Rules
- ✓ Light red cells = Enemy damage zones (avoid them!)
- ✓ Grid range: 0-15 in both X and Y coordinates
- ✓ Each command executes in sequence
- ✓ Damage is applied after EACH command
- ✗ Cannot move outside grid boundaries
- ✗ Each enemy in range deals 10 damage per turn
- ✗ Multiple enemies can damage in same turn (stacking)

### Winning Strategy
Study the light red zones around each enemy. These show exactly where they can damage you. Plan your movements to avoid these zones while getting close enough to attack.

---

## 📝 Keywords Tab

### MOVE Command
```
MOVE <direction> <steps>;
```
**Description:** Move your character in a direction

**Directions:** NORTH, SOUTH, EAST, WEST

**Example:**
```
MOVE NORTH 3;
```
Moves 3 cells toward the north (decreases Y)

---

### TURN Command
```
TURN <direction>;
```
**Description:** Change facing direction without moving

**Directions:** NORTH, SOUTH, EAST, WEST

**Example:**
```
TURN EAST;
```
Face east without changing position

---

### ATTACK Command
```
ATTACK <enemy_name>;
```
**Description:** Attack an adjacent enemy (must be in range!)

**Enemy Names:** See grid labels (goblin1, orc1, troll1, etc.)

**Example:**
```
ATTACK goblin1;
```
Defeats the enemy named goblin1 (must be adjacent)

---

### Directions Reference
- **NORTH** - Move up (Y decreases)
- **SOUTH** - Move down (Y increases)
- **EAST** - Move right (X increases)
- **WEST** - Move left (X decreases)

---

## 👹 Enemy Types Tab

### 🧙 Goblin
- **Pattern:** X shape (diagonals only)
- **Range:** 1 box away
- **Damage Zones:** 4 diagonal cells around it

### 👹 Orc
- **Pattern:** All neighbors
- **Range:** 1 box away
- **Damage Zones:** 3×3 square (8 cells)

### 👿 Troll
- **Pattern:** X shape (diagonals)
- **Range:** 2 boxes away
- **Damage Zones:** Extended diagonal coverage

### 🐉 Drake
- **Pattern:** Mixed (orthogonal + diagonal)
- **Range:** Orthogonal 1 box, Diagonals 2 boxes
- **Damage Zones:** Complex coverage pattern

### 👹 Demon
- **Pattern:** All neighbors
- **Range:** 2 boxes away
- **Damage Zones:** 5×5 square (most dangerous!)

---

## 🎯 Example Gameplay

### Scenario: Goblin Encounter

**Setup:**
```
Grid shows goblin1 at position (8, 5)
Light red shows X pattern: (7,4), (9,4), (7,6), (9,6)
You are at (8, 10)
```

**Safe Approach:**
```
MOVE NORTH 3;     # Move to (8, 7) - directly above
ATTACK goblin1;   # Attack (not in diagonal!)
```

**Unsafe Approach:**
```
MOVE NORTH 2;     # Move to (8, 8)
MOVE WEST 1;      # Move to (7, 8) - still safe
MOVE NORTH 2;     # Move to (7, 6) - DANGER! In hitbox
```

---

## 💡 Tips & Tricks

### Reading the Grid
1. **Blue square with ⚔** = Your position
2. **Emoji icons** = Enemy positions
3. **Enemy label** = Name to use in ATTACK
4. **Light red tint** = Danger zone (avoid!)

### Strategy Tips
- Plan your entire route before executing
- Sometimes moving AWAY from a target is safer
- Watch for enemies with overlapping hitboxes
- Demon's 5×5 range leaves few safe spots!

### Common Mistakes
- ❌ Walking into a light red zone
- ❌ Using wrong enemy name in ATTACK
- ❌ Trying to move outside grid (0-15)
- ❌ Not checking for stacked damage
- ❌ Moving before planning

### Difficulty Progression
1. **Apprentice** - Learn goblin patterns
2. **Warrior** - Mix multiple enemy types
3. **Champion** - Complex navigation puzzles
4. **Legendary** - Ultimate challenge!

---

## 🎮 Command Examples

### Simple Movement
```
MOVE NORTH 5;
```
Goes north 5 cells. If at Y=10, you'll be at Y=5.

### Multiple Commands
```
MOVE NORTH 3;
TURN EAST;
MOVE EAST 2;
ATTACK troll1;
```
Moves north, turns east, moves east, then attacks.

### Avoiding Damage
```
MOVE NORTH 1;    # Damage: 0
MOVE EAST 1;     # Damage: 10 (in hitbox)
MOVE SOUTH 2;    # Damage: 0 (left hitbox)
```

---

## 📊 Game Statistics

- **Grid Size:** 16×16 (256 cells)
- **Coordinate Range:** 0-15 for both X and Y
- **Damage per Hit:** 10 HP
- **Max Health:** Varies by level (100-250)
- **Enemy Types:** 5 (Goblin, Orc, Troll, Drake, Demon)

---

## ⚙️ Technical Reference

### Coordinate System
- **(X, Y)** format
- **X:** 0 (west) → 15 (east)
- **Y:** 0 (north) → 15 (south)
- **Center:** Approximately (7-8, 7-8)

### Damage Calculation
```
After each command:
- Check if player position is in any enemy hitbox
- For each enemy whose hitbox contains player: -10 HP
- Multiple enemies can damage in same turn
```

### Movement Bounds
```
Valid: 0 ≤ X < 16, 0 ≤ Y < 16
Invalid: Going outside these bounds causes error
```

---

## 🏆 Victory Conditions

✓ **Win:** Defeat all enemies while alive (HP > 0)
✓ **Advance:** Complete all 4 levels
✓ **Mastery:** Complete Legendary level with high health

---

## 📖 Quick Reference Card

| Command | Syntax | Example |
|---------|--------|---------|
| Move | `MOVE <dir> <steps>;` | `MOVE NORTH 3;` |
| Turn | `TURN <dir>;` | `TURN EAST;` |
| Attack | `ATTACK <name>;` | `ATTACK goblin1;` |

| Direction | Effect |
|-----------|--------|
| NORTH | Y - steps |
| SOUTH | Y + steps |
| EAST | X + steps |
| WEST | X - steps |

---

**Good luck, Commander!** 🎯

For more detailed strategy, see HITBOX_GUIDE.md