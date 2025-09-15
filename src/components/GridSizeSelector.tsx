import React from 'react';
import './GridSizeSelector.css';

interface GridSizeSelectorProps {
  currentSize: number;
  onSizeChange: (size: number) => void;
  disabled?: boolean;
}

const GridSizeSelector: React.FC<GridSizeSelectorProps> = ({ 
  currentSize, 
  onSizeChange, 
  disabled = false 
}) => {
  const sizes = [3, 4, 5, 6];

  return (
    <div className="grid-size-selector">
      <label className="selector-label">Grid Size:</label>
      <div className="size-buttons">
        {sizes.map(size => (
          <button
            key={size}
            className={`size-button ${currentSize === size ? 'active' : ''}`}
            onClick={() => onSizeChange(size)}
            disabled={disabled}
          >
            {size}x{size}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GridSizeSelector;