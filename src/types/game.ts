// Position represents a dot on the grid
export interface Position {
  x: number;
  y: number;
}

// Line represents a connection between two adjacent dots
export interface Line {
  id: string;
  start: Position;
  end: Position;
  isDrawn: boolean;
  ownedBy?: Player;
}

// Box represents a square formed by four lines
export interface Box {
  id: string;
  topLeft: Position;
  lines: {
    top: string;    // Line ID
    right: string;  // Line ID
    bottom: string; // Line ID
    left: string;   // Line ID
  };
  isCompleted: boolean;
  ownedBy?: Player;
}

// Player information
export interface Player {
  id: number;
  name: string;
  color: string;
  score: number;
}

// Game state
export interface GameState {
  gridSize: number;  // Number of dots per row/column (e.g., 4x4 grid)
  lines: Line[];
  boxes: Box[];
  players: Player[];
  currentPlayerIndex: number;
  gameStatus: 'waiting' | 'playing' | 'finished';
  winner?: Player | null;
}

// Line direction for easier line identification
export type LineDirection = 'horizontal' | 'vertical';

// Line orientation helper
export interface LineOrientation {
  direction: LineDirection;
  row?: number;  // For horizontal lines
  col?: number;  // For vertical lines
  index: number; // Position index along the direction
}

// Helper type for line coordinates
export interface LineCoordinates {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

// Game actions for game logic
export type GameAction = 
  | { type: 'DRAW_LINE'; lineId: string }
  | { type: 'NEXT_TURN' }
  | { type: 'RESET_GAME' }
  | { type: 'SET_GRID_SIZE'; size: number };