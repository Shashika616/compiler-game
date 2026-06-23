# Compiler Arena - Hitbox System & Grid Expansion Guide

## 🎮 New Features

### 1. **16×16 Larger Grid**
- Expanded from 8×8 to 16×16 for more strategic gameplay
- More space to navigate and avoid enemy damage zones
- Coordinates range from 0-15

### 2. **Enemy Type System with Unique Hitboxes**

Each enemy type has a unique damage range pattern:

#### **🧙 Goblin - X Pattern (1 Box)**
Deals damage in diagonal-only cells at distance 1
```
    ■
   ■ ■
    ■
```
- Damages at: 4 diagonal neighbors (1 box away)
- Positions: [-1,-1], [+1,-1], [-1,+1], [+1,+1]

#### **👹 Orc - All Neighbors (1 Box)**
Deals damage in all surrounding cells
```
  ■ ■ ■
  ■ O ■
  ■ ■ ■
```
- Damages at: 8 cells surrounding (1 box away)
- Full 3×3 square around it

#### **👿 Troll - X Pattern (2 Boxes)**
Deals damage in diagonal direction with extended range
```
    ■
   ■ ■
  ■   ■
   ■ ■
    ■
```
- Damages at: diagonal cells up to 2 boxes away
- Positions up to distance 2 diagonally

#### **🐉 Drake - Mixed Range (1 Cardinal, 2 Diagonal)**
Combines cardinal and diagonal coverage
```
    ■ ■
  ■ ■ ■
■ ■ D ■ ■
  ■ ■ ■
    ■ ■
```
- Orthogonal (up/down/left/right): 1 box
- Diagonal: 2 boxes
- Very dangerous with mixed coverage!

#### **👹 Demon - All Neighbors (2 Boxes)**
Most dangerous - covers entire area around it
```
  ■ ■ ■ ■ ■
  ■ ■ ■ ■ ■
  ■ ■ D ■ ■
  ■ ■ ■ ■ ■
  ■ ■ ■ ■ ■
```
- Damages at: all cells in 5×5 square around it
- Up to 2 boxes in all directions

### 3. **Visual Hitbox Indicators**
- **Light Red Tint** on grid cells shows enemy damage zones
- Updated in real-time as you move
- Helps you plan safe paths

### 4. **Grid Bounds Checking**
- **Cannot move outside the grid** (0-15 range)
- Attempting out-of-bounds movement throws error
- Forces strategic navigation in limited space

## 📊 Enemy Comparison Table

| Enemy | Icon | Pattern | Max Range | Difficulty |
|-------|------|---------|-----------|------------|
| Goblin | 🧙 | X (diagonal) | 1 box | ⭐ Easy |
| Orc | 👹 | All | 1 box | ⭐⭐ Medium |
| Troll | 👿 | X (diagonal) | 2 boxes | ⭐⭐⭐ Hard |
| Drake | 🐉 | Mixed (1+2) | 2 boxes | ⭐⭐⭐⭐ Hard |
| Demon | 👹 | All | 2 boxes | ⭐⭐⭐⭐⭐ Extreme |

## 🎯 Strategy Tips

### Reading the Grid
1. **Light red zones** = Don't go there! (takes 10 damage)
2. **Enemy labels** = Exact name to use in ATTACK command
3. **Your position** = Blue square with ⚔ symbol

### Example Strategies

#### Level 1: Apprentice (2 Goblins)
```
Strategy: Use goblins' limited X-pattern to your advantage
- Stay directly north/south/east/west of goblin (not diagonal)
- Move orthogonally to approach safely
- Attack when adjacent in non-diagonal direction
```

#### Level 3: Champion (Mixed Enemies)
```
Strategy: Deal with easiest first, hardest last
1. Goblin1 (easiest) - Navigate around X pattern
2. Orc1 - Avoid 1-box all-neighbor zone
3. Troll1 - Respect 2-box diagonal range
4. Drake1 - Most complex - watch 1+2 mixed pattern
```

#### Level 4: Legendary (All Types!)
```
Strategy: Multi-threat navigation
- Identify safe corridors between hitboxes
- Use larger grid to your advantage
- Sometimes move AWAY from target to avoid damage
- Plan entire route before executing
```

## 🔬 How Hitboxes Work

**After each command (MOVE, TURN, ATTACK):**
1. Check if player position is in ANY enemy's hitbox
2. For each enemy whose hitbox contains player: -10 HP
3. Multiple enemies can damage in same turn (stackable)

**Example:**
```
Player at (5,5)
- Orc at (5,5) - in range (all neighbors)
- Goblin at (7,7) - in range (diagonal at distance 2)
Result: -20 damage total
```

## 📍 Coordinate System

Grid uses (x, y) coordinates:
- **X**: 0 (west) → 15 (east)
- **Y**: 0 (north) → 15 (south)
- Player position shown as "X, Y" in stats bar

## ⚠️ Bounds Checking

```javascript
Valid range: 0 ≤ x < 16, 0 ≤ y < 16

// These will error:
MOVE NORTH 20;  // Goes below 0
MOVE SOUTH 20;  // Goes above 15
MOVE EAST 20;   // Goes above 15
MOVE WEST 20;   // Goes below 0
```

## 🎮 Gameplay Loop

1. **Observe** - Study enemy positions and their hitboxes (light red)
2. **Plan** - Design a safe path to reach enemies
3. **Execute** - Write script with MOVE/ATTACK commands
4. **Compile & Run** - See if your strategy works
5. **Adjust** - Reset and try again if you took too much damage
6. **Victory** - Defeat all enemies without dying

## 💪 Challenge Progression

**Apprentice**: Learn to navigate around X-patterns
**Warrior**: Mix two enemy types, more complex paths
**Champion**: 4 enemies, requires careful planning
**Legendary**: All 5 enemy types, extreme difficulty, puzzle-like

## 🐛 Common Mistakes

❌ Walking into an enemy's hitbox accidentally
❌ Using wrong enemy name in ATTACK command
❌ Trying to move out of grid bounds
❌ Not checking for stacked damage from multiple enemies
❌ Ignoring visual hitbox indicators

## 🎓 Learning Progression

**Session 1:** Learn each enemy type's pattern
**Session 2:** Practice avoiding single enemies
**Session 3:** Navigate multiple enemies
**Session 4:** Master Legendary level

## 📝 Notes

- Hitboxes are **always active** (even before attacking)
- Each cell in a hitbox deals **10 damage** when you occupy it
- Grid bounds are **hard limits** (can't move outside)
- Visual indicators update **every command**
- No "safe" cells exist when demon is nearby!

---

**Difficulty Scale:** Apprentice ⭐ → Legendary ⭐⭐⭐⭐⭐

Good luck, Commander! 🎯