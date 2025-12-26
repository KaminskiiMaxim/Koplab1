import React from 'react';
import Mole from '../Mole/Mole';
import './Grid.css';

const Grid = () => {
  // Поки що масив-заглушку з 9 елементів
  const holes = Array.from({ length: 9 });

  return (
    <div className="game-grid">
      {holes.map((_, index) => (
        //Для прикладу: показуємо крота тільки в 5-му осередку (індекс 4)
        <Mole key={index} isVisible={index === 4} onClick={() => console.log('Bam!')} />
      ))}
    </div>
  );
};

export default Grid;