import { useState } from 'react'
import GameBoard from './components/GameBoard'
import GridSizeSelector from './components/GridSizeSelector'
import './App.css'

function App() {
  const [gridSize, setGridSize] = useState(4)
  const [gameKey, setGameKey] = useState(0) // Force re-render when grid size changes

  const handleGridSizeChange = (newSize: number) => {
    setGridSize(newSize)
    setGameKey(prev => prev + 1) // Reset the game board
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dots and Boxes Game</h1>
        <p className="app-subtitle">Click lines between dots to form boxes and score points!</p>
      </header>
      <main className="game-container">
        <GridSizeSelector 
          currentSize={gridSize}
          onSizeChange={handleGridSizeChange}
        />
        <GameBoard 
          key={gameKey}
          gridSize={gridSize} 
        />
      </main>
    </div>
  )
}

export default App
