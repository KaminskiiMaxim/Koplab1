import React from 'react';
import Grid from '../components/Grid/Grid';
import Button from '../components/Button/Button';

const GamePage = ({ onFinish }) => {
  return (
    <div className="page-container">
      <div className="stats">
        <h2>Рахунок: 0</h2>
        <h3>Время: 30с</h3>
      </div>
      
      <Grid />
    
      <Button onClick={onFinish} className="danger-btn">Завершити гру</Button>
    </div>
  );
};

export default GamePage;