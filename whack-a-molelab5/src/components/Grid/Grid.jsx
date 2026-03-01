import React from 'react';
import Mole from '../Mole/Mole';
import styles from './Grid.module.css';

const Grid = ({ activeMoleIndex, onWhack }) => {
  const holes = Array.from({ length: 9 });

  return (
    <div className={styles.grid}>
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