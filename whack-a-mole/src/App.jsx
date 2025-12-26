import React, { useState } from 'react';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import ResultsPage from './pages/ResultsPage';
import './App.css';

function App() {
  //Стан view: 'start', 'game', 'results'
  const [view, setView] = useState('start');

  //функції для переключення
  const startGame = () => setView('game');
  const finishGame = () => setView('results');
  const restartGame = () => setView('start');

  return (
    <div className="App">
      {view === 'start' && <StartPage onStart={startGame} />}
      {view === 'game' && <GamePage onFinish={finishGame} />}
      {view === 'results' && <ResultsPage onRestart={restartGame} />}
    </div>
  );
}

export default App;