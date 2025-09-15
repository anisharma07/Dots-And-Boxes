import React, { useState, useCallback } from 'react';
import type { GameState } from '../types/game';
import { initializeGameState, findNewlyCompletedBoxes, isGameFinished, getWinner } from '../utils/gameLogic';
import './GameBoard.css';

interface GameBoardProps {
  gridSize?: number;
}

const GameBoard: React.FC<GameBoardProps> = ({ gridSize = 4 }) => {
  const [gameState, setGameState] = useState<GameState>(() => initializeGameState(gridSize));
  
  const cellSize = 60; // Size of each cell in pixels
  const dotRadius = 4;
  const boardPadding = 40;

  // Calculate board dimensions
  const boardWidth = (gridSize - 1) * cellSize + 2 * boardPadding;
  const boardHeight = (gridSize - 1) * cellSize + 2 * boardPadding;

  const handleLineClick = useCallback((lineId: string) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prevState => {
      const line = prevState.lines.find(l => l.id === lineId);
      if (!line || line.isDrawn) return prevState;

      // Draw the line
      const updatedLines = prevState.lines.map(l =>
        l.id === lineId 
          ? { ...l, isDrawn: true, ownedBy: prevState.players[prevState.currentPlayerIndex] }
          : l
      );

      // Check for newly completed boxes
      const newlyCompletedBoxes = findNewlyCompletedBoxes(lineId, prevState.boxes, updatedLines);
      
      // Update boxes and player scores
      let updatedBoxes = prevState.boxes;
      let updatedPlayers = [...prevState.players];
      
      if (newlyCompletedBoxes.length > 0) {
        const currentPlayer = prevState.players[prevState.currentPlayerIndex];
        
        updatedBoxes = prevState.boxes.map(box => {
          if (newlyCompletedBoxes.some(newBox => newBox.id === box.id)) {
            return { ...box, isCompleted: true, ownedBy: currentPlayer };
          }
          return box;
        });

        // Update current player's score
        updatedPlayers[prevState.currentPlayerIndex] = {
          ...currentPlayer,
          score: currentPlayer.score + newlyCompletedBoxes.length
        };
      }

      // Check if game is finished
      const gameFinished = isGameFinished(updatedBoxes);
      const winner = gameFinished ? getWinner(updatedPlayers) : undefined;

      // Determine next player (if player completed boxes, they get another turn)
      const nextPlayerIndex = newlyCompletedBoxes.length > 0 && !gameFinished
        ? prevState.currentPlayerIndex
        : (prevState.currentPlayerIndex + 1) % prevState.players.length;

      return {
        ...prevState,
        lines: updatedLines,
        boxes: updatedBoxes,
        players: updatedPlayers,
        currentPlayerIndex: nextPlayerIndex,
        gameStatus: gameFinished ? 'finished' : 'playing',
        winner
      };
    });
  }, [gameState.gameStatus]);

  const resetGame = () => {
    setGameState(initializeGameState(gridSize));
  };

  const renderDots = () => {
    const dots = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const x = boardPadding + col * cellSize;
        const y = boardPadding + row * cellSize;
        
        dots.push(
          <circle
            key={`dot_${row}_${col}`}
            cx={x}
            cy={y}
            r={dotRadius}
            className="dot"
          />
        );
      }
    }
    return dots;
  };

  const renderLines = () => {
    return gameState.lines.map(line => {
      const x1 = boardPadding + line.start.x * cellSize;
      const y1 = boardPadding + line.start.y * cellSize;
      const x2 = boardPadding + line.end.x * cellSize;
      const y2 = boardPadding + line.end.y * cellSize;

      return (
        <line
          key={line.id}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          className={`line ${line.isDrawn ? 'drawn' : 'available'}`}
          style={{
            stroke: line.isDrawn ? line.ownedBy?.color : '#ddd',
            strokeWidth: line.isDrawn ? 3 : 2,
            cursor: line.isDrawn ? 'default' : 'pointer'
          }}
          onClick={() => handleLineClick(line.id)}
        />
      );
    });
  };

  const renderBoxes = () => {
    return gameState.boxes.map(box => {
      if (!box.isCompleted) return null;

      const x = boardPadding + box.topLeft.x * cellSize + 5;
      const y = boardPadding + box.topLeft.y * cellSize + 5;
      const size = cellSize - 10;

      return (
        <rect
          key={box.id}
          x={x}
          y={y}
          width={size}
          height={size}
          fill={box.ownedBy?.color || '#ccc'}
          fillOpacity={0.3}
          className="completed-box"
        />
      );
    });
  };

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <div className="game-board-container">
      <div className="game-info">
        <div className="players-info">
          {gameState.players.map((player, index) => (
            <div 
              key={player.id} 
              className={`player-info ${index === gameState.currentPlayerIndex ? 'current' : ''}`}
            >
              <div 
                className="player-color" 
                style={{ backgroundColor: player.color }}
              ></div>
              <span className="player-name">{player.name}</span>
              <span className="player-score">{player.score}</span>
            </div>
          ))}
        </div>
        
        {gameState.gameStatus === 'playing' && (
          <div className="current-turn">
            Current turn: <span style={{ color: currentPlayer.color }}>{currentPlayer.name}</span>
          </div>
        )}
        
        {gameState.gameStatus === 'finished' && (
          <div className="game-finished">
            {gameState.winner ? (
              <div className="winner">
                🎉 <span style={{ color: gameState.winner.color }}>{gameState.winner.name}</span> wins!
              </div>
            ) : (
              <div className="tie">It's a tie!</div>
            )}
          </div>
        )}
      </div>

      <div className="game-board">
        <svg 
          width={boardWidth} 
          height={boardHeight}
          className="game-svg"
        >
          {renderBoxes()}
          {renderLines()}
          {renderDots()}
        </svg>
      </div>

      <div className="game-controls">
        <button onClick={resetGame} className="reset-button">
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameBoard;