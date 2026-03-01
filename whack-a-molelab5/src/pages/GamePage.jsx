import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import { useDispatch, useSelector } from 'react-redux';
import { setLastScore } from '../store/gameSlice';
import Grid from '../components/Grid/Grid';
import Button from '../components/Button/Button';
import useGameLogic from '../hooks/useGameLogic';

const GamePage = ({ onFinish }) => {
  const { userId } = useParams();
  const dispatch = useDispatch();
  
  const settings = useSelector((state) => state.game.settings);

  const { score, timeLeft, moleIndex, isPlaying, startGame, stopGame, whackMole } = useGameLogic(settings);

  useEffect(() => {
    startGame();
    return () => stopGame();
  }, [userId]); 

  useEffect(() => {
    let timeoutId;
    
    if (timeLeft === 0 && !isPlaying) {
      dispatch(setLastScore(score));
      timeoutId = setTimeout(() => onFinish(), 1000);
    }

    return () => clearTimeout(timeoutId);
  }, [timeLeft, isPlaying, onFinish, score, dispatch]);

  return (
    <div className="page-container">
      <div className="stats">
        <h2>Рахунок: {score} 🐹</h2>
        <h3>Час: {timeLeft} с</h3>
      </div>
      
      <Grid activeMoleIndex={moleIndex} onWhack={whackMole} />
      
      <div style={{ marginTop: '20px' }}>
        <Button onClick={() => {
            dispatch(setLastScore(score));
            onFinish();
        }} className="danger-btn">
          Здатися
        </Button>
      </div>
    </div>
  );
};

export default GamePage;