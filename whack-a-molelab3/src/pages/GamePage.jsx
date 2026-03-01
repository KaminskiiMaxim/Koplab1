import React, { useEffect } from 'react';
import Grid from '../components/Grid/Grid';
import Button from '../components/Button/Button';
import useGameLogic from '../hooks/useGameLogic';

const GamePage = ({ onFinish, settings }) => {
const { score, timeLeft, moleIndex, isPlaying, startGame, stopGame, whackMole } = useGameLogic(settings);

  useEffect(() => {
    startGame();
    return () => stopGame();
  }, []);

  useEffect(() => {
    if (timeLeft === 0 && !isPlaying) {
      setTimeout(() => onFinish(score), 1000);
    }
  }, [timeLeft, isPlaying, onFinish, score]);

  return (
    <div className="page-container">
      <div className="stats">
        <h2>Рахунок: {score} 🐹</h2>
        <h3>Час: {timeLeft} с</h3>
      </div>
    
      <Grid activeMoleIndex={moleIndex} onWhack={whackMole} />
      
      <div style={{ marginTop: '20px' }}>
        <Button onClick={() => onFinish(score)} className="danger-btn">
          Здатися
        </Button>
      </div>
    </div>
  );
};

export default GamePage;