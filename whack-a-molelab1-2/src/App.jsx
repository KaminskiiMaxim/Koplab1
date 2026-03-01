import React, { useState } from 'react';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import ResultsPage from './pages/ResultsPage';
import './App.css'; 

function App() {
  const [screen, setScreen] = useState('start');
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => setScreen('game');
  
  const handleFinish = (score) => {
    setFinalScore(score);
    setScreen('results');
  };
  
  const handleRestart = () => setScreen('start');

  return (
    <div className="App">
      {screen === 'start' && <StartPage onStart={handleStart} />}
      {screen === 'game' && <GamePage onFinish={handleFinish} />}
      {screen === 'results' && (
        <ResultsPage score={finalScore} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;