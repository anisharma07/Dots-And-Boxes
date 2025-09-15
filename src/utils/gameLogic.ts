import type { Position, Line, Box, GameState, Player, LineDirection } from '../types/game';

// Generate a unique ID for lines and boxes
export const generateId = (type: 'line' | 'box', ...parts: (string | number)[]): string => {
  return `${type}_${parts.join('_')}`;
};

// Check if two positions are adjacent (for valid line connections)
export const arePositionsAdjacent = (pos1: Position, pos2: Position): boolean => {
  const dx = Math.abs(pos1.x - pos2.x);
  const dy = Math.abs(pos1.y - pos2.y);
  return (dx === 1 && dy === 0) || (dx === 0 && dy === 1);
};

// Get line direction
export const getLineDirection = (start: Position, end: Position): LineDirection => {
  if (start.y === end.y) return 'horizontal';
  return 'vertical';
};

// Initialize game state with empty grid
export const initializeGameState = (gridSize: number): GameState => {
  const lines = generateAllLines(gridSize);
  const boxes = generateAllBoxes(gridSize);
  
  const players: Player[] = [
    { id: 1, name: 'Player 1', color: '#e74c3c', score: 0 },
    { id: 2, name: 'Player 2', color: '#3498db', score: 0 }
  ];

  return {
    gridSize,
    lines,
    boxes,
    players,
    currentPlayerIndex: 0,
    gameStatus: 'playing'
  };
};

// Generate all possible lines for the grid
export const generateAllLines = (gridSize: number): Line[] => {
  const lines: Line[] = [];

  // Generate horizontal lines
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize - 1; col++) {
      const start: Position = { x: col, y: row };
      const end: Position = { x: col + 1, y: row };
      lines.push({
        id: generateId('line', 'h', row, col),
        start,
        end,
        isDrawn: false
      });
    }
  }

  // Generate vertical lines
  for (let row = 0; row < gridSize - 1; row++) {
    for (let col = 0; col < gridSize; col++) {
      const start: Position = { x: col, y: row };
      const end: Position = { x: col, y: row + 1 };
      lines.push({
        id: generateId('line', 'v', row, col),
        start,
        end,
        isDrawn: false
      });
    }
  }

  return lines;
};

// Generate all possible boxes for the grid
export const generateAllBoxes = (gridSize: number): Box[] => {
  const boxes: Box[] = [];

  for (let row = 0; row < gridSize - 1; row++) {
    for (let col = 0; col < gridSize - 1; col++) {
      const topLeft: Position = { x: col, y: row };
      
      boxes.push({
        id: generateId('box', row, col),
        topLeft,
        lines: {
          top: generateId('line', 'h', row, col),
          right: generateId('line', 'v', row, col + 1),
          bottom: generateId('line', 'h', row + 1, col),
          left: generateId('line', 'v', row, col)
        },
        isCompleted: false
      });
    }
  }

  return boxes;
};

// Check if a box is completed given current line states
export const isBoxCompleted = (box: Box, lines: Line[]): boolean => {
  const lineMap = new Map(lines.map(line => [line.id, line]));
  
  const topLine = lineMap.get(box.lines.top);
  const rightLine = lineMap.get(box.lines.right);
  const bottomLine = lineMap.get(box.lines.bottom);
  const leftLine = lineMap.get(box.lines.left);

  return !!(topLine?.isDrawn && rightLine?.isDrawn && bottomLine?.isDrawn && leftLine?.isDrawn);
};

// Find newly completed boxes after drawing a line
export const findNewlyCompletedBoxes = (
  lineId: string, 
  boxes: Box[], 
  lines: Line[]
): Box[] => {
  // Find boxes that contain this line
  const affectedBoxes = boxes.filter(box => 
    Object.values(box.lines).includes(lineId)
  );

  // Check which of these boxes are now completed but weren't before
  return affectedBoxes.filter(box => 
    !box.isCompleted && isBoxCompleted(box, lines)
  );
};

// Calculate screen coordinates for drawing
export const getScreenCoordinates = (
  position: Position, 
  cellSize: number, 
  offsetX: number, 
  offsetY: number
): { x: number; y: number } => {
  return {
    x: offsetX + position.x * cellSize,
    y: offsetY + position.y * cellSize
  };
};

// Check if game is finished
export const isGameFinished = (boxes: Box[]): boolean => {
  return boxes.every(box => box.isCompleted);
};

// Get winner
export const getWinner = (players: Player[]): Player | null => {
  const maxScore = Math.max(...players.map(p => p.score));
  const winners = players.filter(p => p.score === maxScore);
  
  // Return winner only if there's no tie
  return winners.length === 1 ? winners[0] : null;
};