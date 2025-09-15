# Dots and Boxes Game

A classic Dots and Boxes game built with React and TypeScript using Vite.

## How to Play

1. **Objective**: Complete more boxes than your opponent by drawing lines between dots.

2. **Gameplay**: 
   - Players take turns clicking on the lines between dots to draw them
   - When a player completes a box (all 4 sides), they earn a point and get another turn
   - The game ends when all possible boxes are completed
   - The player with the most boxes wins!

3. **Rules**:
   - Click on any undrawn line to draw it
   - If you complete a box, you get another turn
   - If you don't complete a box, it becomes the other player's turn

## Features

- ✅ Interactive game board with dots and lines
- ✅ Two-player gameplay with turn management
- ✅ Real-time score tracking
- ✅ Box completion detection and scoring
- ✅ Winner determination
- ✅ Game reset functionality
- ✅ Responsive design
- ✅ Visual feedback for current player and completed boxes

## Technical Features

- **React** with TypeScript for type safety
- **SVG-based** rendering for crisp graphics
- **State management** with React hooks
- **CSS animations** and hover effects
- **Responsive design** for mobile and desktop

## Development

### Prerequisites
- Node.js 20.19+ or 22.12+ (works with 18.19+ but with warnings)
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── GameBoard.tsx     # Main game component
│   └── GameBoard.css     # Game styling
├── types/
│   └── game.ts          # TypeScript interfaces
├── utils/
│   └── gameLogic.ts     # Game logic functions
├── App.tsx              # Root component
├── App.css              # App styling
├── index.css            # Global styles
└── main.tsx             # Entry point
```

## Game Logic

The game uses a mathematical approach to track the state:

1. **Grid System**: Uses a coordinate system where dots are positioned at integer coordinates
2. **Line Management**: Lines are tracked between adjacent dots with unique IDs
3. **Box Detection**: Boxes are formed by checking if all 4 surrounding lines are drawn
4. **Turn Logic**: Players get extra turns when they complete boxes
5. **Win Condition**: Game ends when all boxes are completed

## Customization

You can customize the game by modifying:

- **Grid Size**: Change the `gridSize` prop in `App.tsx` (default: 4x4)
- **Colors**: Modify player colors in `gameLogic.ts`
- **Styling**: Update CSS files for different visual themes
- **Cell Size**: Adjust `cellSize` in `GameBoard.tsx` for larger/smaller boards

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# Dots-And-Boxes
# Dots-And-Boxes
