import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import Grid from '../components/Grid/Grid';
import Button from '../components/Button/Button';
import useGameLogic from '../hooks/useGameLogic';

const GamePage = ({ onFinish, settings }) => {
  const { userId } = useParams();
  
  const { score, timeLeft, moleIndex, isPlaying, startGame, stopGame, whackMole } = useGameLogic(settings);

  useEffect(() => {
    startGame();
    return () => stopGame();
  }, [userId]); 

  useEffect(() => {
    let timeoutId;
    
    if (timeLeft === 0 && !isPlaying) {
      timeoutId = setTimeout(() => onFinish(score), 1000);
    }

    return () => clearTimeout(timeoutId);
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