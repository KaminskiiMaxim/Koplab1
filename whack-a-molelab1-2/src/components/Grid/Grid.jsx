import React from 'react';
import Mole from '../Mole/Mole';
import './Grid.css';

const Grid = ({ activeMoleIndex, onWhack }) => {
  const holes = Array.from({ length: 9 });

  return (
    <div className="game-grid">
      {holes.map((_, index) => (
        <Mole 
          key={index} 
          isVisible={index === activeMoleIndex} 
          onClick={() => onWhack(index)}
        />
      ))}
    </div>
  );
};

export default Grid;