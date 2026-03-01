import React, { useState, useEffect } from 'react';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import SettingsPage from './pages/SettingsPage';
import Modal from './components/Modal/Modal';
import Button from './components/Button/Button';
import './App.css';

function App() {
  const [screen, setScreen] = useState('start');
  const [finalScore, setFinalScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('gameSettings');
    return saved ? JSON.parse(saved) : {
      playerName: 'Гравець',
      gameTime: 30,
      difficulty: 'medium'
    };
  });

  useEffect(() => {
    localStorage.setItem('gameSettings', JSON.stringify(settings));
  }, [settings]);

  const handleStart = () => {
    setScreen('game');
    setIsModalOpen(false);
  };
  
  const handleOpenSettings = () => setScreen('settings');
  
  const handleSaveSettings = (newSettings) => {
    const savedSettings = { ...newSettings, gameTime: Number(newSettings.gameTime) };
    setSettings(savedSettings);
    setScreen('start');
  };

  const handleFinish = (score) => {
    setFinalScore(score);
    setIsModalOpen(true);
  };

  const handleRestartLevel = () => {
    setIsModalOpen(false);
    setScreen('start'); 
    setTimeout(() => setScreen('game'), 0);
  };

  const handleGoMenu = () => {
    setIsModalOpen(false);
    setScreen('start');
  };

  return (
    <div className="App">
      {screen === 'start' && (
        <StartPage 
          onStart={handleStart} 
          onSettings={handleOpenSettings} 
          playerName={settings.playerName} 
        />
      )}

      {screen === 'settings' && (
        <SettingsPage 
          currentSettings={settings}
          onSave={handleSaveSettings}
          onBack={() => setScreen('start')}
        />
      )}
      
      {screen === 'game' && (
        <GamePage 
          onFinish={handleFinish} 
          settings={settings} 
        />
      )}

      <Modal isOpen={isModalOpen}>
        <h2>🏁 Гра закінчена!</h2>
        <p>Гравець: <b>{settings.playerName}</b></p>
        <p>Твій результат: <b>{finalScore}</b> 🐹</p>
        
        <div className="modal-buttons">
          <Button onClick={handleRestartLevel}>Грати знову</Button>
          <Button onClick={handleGoMenu} className="danger-btn">Меню</Button>
        </div>
      </Modal>
    </div>
  );
}

export default App;