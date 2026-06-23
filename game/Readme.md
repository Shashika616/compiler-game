# Compiler Game Engine - UI Redesign

A professional, modern interface for a script-based tactical puzzle game built with compiler architecture (lexer → parser → semantic analysis → executor).

## 🎨 Design Philosophy

The redesign follows a **modern IDE + Game UI hybrid** aesthetic that reflects the technical nature of the project:

### Key Design Principles Applied

1. **Two-Column Layout** - Code editor on the left, game board on the right for simultaneous visual feedback
2. **Dark Professional Theme** - Developer-friendly dark mode with blue accents for a polished technical feel
3. **Clear Information Hierarchy** - Organized sections with proper typography and spacing
4. **Accessibility First** - WCAG AA contrast ratios, keyboard navigation, reduced motion support
5. **Responsive Design** - Adapts gracefully from desktop to tablet to mobile
6. **Visual Feedback** - Interactive states for buttons, hover effects on game cells, real-time error display

### Design Tokens

**Color System:**
- Primary Background: `#0f172a` (Dark blue-slate)
- Secondary Background: `#1e293b` (Lighter slate)
- Accent Color: `#3b82f6` (Bright blue)
- Danger/Enemy: `#ef4444` (Red)

**Typography:**
- Display/Headings: Inter, -apple-system, Segoe UI
- Body Text: System sans-serif stack
- Code/Monospace: Fira Code, Monaco, Menlo

**Spacing Scale:**
- Consistent 8px base unit with 1.5x multipliers (sm, md, lg, xl, 2xl)
- Proper padding/margins between sections
- 12px minimum border radius for modern appearance

## 📋 Features

### Code Editor
- **Syntax highlighting ready** - Monospace font with proper line breaks
- **Line number tracking** - Auto-updating line numbers on the left
- **Keyboard shortcuts** - Cmd/Ctrl+Enter to compile and run
- **Error display** - Real-time compilation errors with clear messaging

### Game Board
- **8×8 Tactical Grid** - Clean, interactive grid with hover effects
- **Live Stats** - Player HP, enemy count, and current position
- **Visual Indicators** - Blue circle for player, red triangles for enemies
- **Legend** - Clear identification of game elements

### Controls
- **Compile & Run** - Primary action button with play icon
- **Reset Game** - Restore initial game state

## 🎮 Command Syntax

```
MOVE <direction> <steps>    # Move in NORTH, SOUTH, EAST, or WEST
TURN <direction>            # Face a direction without moving
ATTACK <enemy_id>           # Attack adjacent enemy (enemy1, enemy2, etc.)
```

Each command must end with a semicolon (`;`)

### Example Script
```
MOVE NORTH 2;
ATTACK enemy1;
TURN EAST;
MOVE EAST 1;
```

## 🏗️ Architecture

### File Structure
```
├── index.html              # HTML structure
├── style.css              # All styling with CSS variables
├── main.js                # UI logic and event handling
└── compiler/
    ├── lexer.js           # Tokenization
    ├── parser.js          # AST generation
    ├── semantic.js        # Semantic validation
    ├── executor.js        # Command execution
    └── state.js           # Game state management
```

### Compilation Pipeline
1. **Lexer** - Converts code string → tokens
2. **Parser** - Converts tokens → Abstract Syntax Tree (AST)
3. **Semantic Analysis** - Validates AST against game rules
4. **Executor** - Executes validated commands and updates game state
5. **Renderer** - Updates UI with new game state

## ✨ UI/UX Improvements

### Visual Design
- ✅ Professional dark theme with tech aesthetic
- ✅ Consistent spacing and alignment
- ✅ Modern typography with proper hierarchy
- ✅ Smooth transitions (150-250ms) for interactions
- ✅ Shadows and borders for depth perception

### Accessibility
- ✅ 4.5:1 minimum contrast ratio (WCAG AA)
- ✅ Visible focus states on all interactive elements
- ✅ Keyboard navigation support
- ✅ Reduced motion support
- ✅ Semantic HTML structure
- ✅ Light mode alternative (auto-detects system preference)

### Responsiveness
- ✅ Desktop (1600px+) - Full two-column layout
- ✅ Tablet (1200px) - Two columns with adjusted sizing
- ✅ Mobile (768px) - Stacked single-column layout
- ✅ Small Mobile (< 768px) - Compact grid and controls

## 🚀 How to Use

1. **Write your script** in the code editor on the left
2. **Click "Compile & Run"** or press Cmd/Ctrl+Enter
3. **Watch the game board** update in real-time
4. **Check for errors** in the error panel if compilation fails
5. **Reset the game** to try again

### Example Workflow
```
1. Start with: MOVE NORTH 2; ATTACK enemy1;
2. Hit "Compile & Run"
3. Player moves up 2 squares and defeats enemy1
4. Check the stats bar - 1 enemy remaining
5. Click "Reset Game" to start over
```

## 🔧 Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
  --accent-primary: #3b82f6;    /* Change primary blue */
  --accent-danger: #ef4444;     /* Change red for enemies */
  --bg-primary: #0f172a;        /* Change main background */
}
```

### Fonts
Replace font families in CSS variables:
```css
--font-mono: 'Monaco', monospace;
--font-display: 'Helvetica Neue', sans-serif;
```

### Grid Size
In `compiler/state.js`:
```javascript
export const GRID_SIZE = 16;  // Change from 8 to 16
```

## 🎯 Design Decisions

### Why Two-Column Layout?
- **Cognitive Load** - See code and results simultaneously
- **Professional Feel** - Mirrors IDE/development tools
- **Space Efficiency** - Makes use of wide displays
- **Responsive** - Stacks naturally on smaller screens

### Why Dark Theme?
- **Eye Comfort** - Easier on eyes during extended use
- **Tech Aesthetic** - Aligns with developer tools
- **Modern** - Current design trend with good contrast
- **Light Mode Support** - Automatically respects system preference

### Why These Colors?
- **Blue (#3b82f6)** - Trust, technology, focus (primary accent)
- **Red (#ef4444)** - Danger, enemies, clear visual distinction
- **Slate grays** - Neutral, professional, high contrast

## 📱 Responsive Behavior

The interface adapts gracefully:

| Breakpoint | Changes |
|-----------|---------|
| 1200px | Adjust grid cell size, maintain two columns |
| 768px | Stack to single column, reduce padding |
| < 768px | Optimized for mobile, compact controls |

## ♿ Accessibility Features

- **Color Contrast** - All text meets WCAG AA standards
- **Focus Indicators** - 2px blue outline on interactive elements
- **Keyboard Shortcuts** - Cmd/Ctrl+Enter to run
- **Reduced Motion** - Respects `prefers-reduced-motion`
- **Light Mode** - Auto-switches based on system preference
- **Touch Targets** - Buttons are 44×44px minimum

## 🐛 Error Handling

Errors are displayed in a dedicated error panel with:
- Clear error message
- Error type (Lexical, Syntax, Semantic)
- Guidance on what went wrong

Example errors:
- `Lexical Error: Invalid character '!'`
- `Syntax Error: Expected direction`
- `Semantic Error: Enemy 'enemy3' does not exist`
- `Semantic Error: Enemy 'enemy1' not in range`

## 🎓 Learning Resources

**Compiler Concepts:**
- Lexical Analysis (Tokenization)
- Syntax Analysis (Parsing)
- Semantic Analysis (Validation)
- Code Generation/Execution

**Game Concepts:**
- Grid-based movement
- Distance-based combat
- State management
- Real-time rendering

## 📝 Notes

- All underlying compiler functionality remains unchanged
- Focus on UI/UX while preserving code architecture
- Professional appearance suitable for portfolio or presentation
- Clean, maintainable CSS with design tokens
- Fully responsive and accessible

---

**Version:** 2.0 (UI Redesign)
**Last Updated:** 2026
**Status:** Production Ready ✨