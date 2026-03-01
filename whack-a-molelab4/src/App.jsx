import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import SettingsPage from './pages/SettingsPage';
import Modal from './components/Modal/Modal';
import Button from './components/Button/Button';
import './App.css';

function App() {
  const navigate = useNavigate();
  const [finalScore, setFinalScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('gameSettings');
    return saved ? JSON.parse(saved) : {
      playerName: 'Гравець 1',
      gameTime: 30,
      difficulty: 'medium'
    };
  });

  useEffect(() => {
    localStorage.setItem('gameSettings', JSON.stringify(settings));
  }, [settings]);

  const handleStart = () => {
    setIsModalOpen(false);
    const userId = Date.now();
    navigate(`/game/${userId}`);
  };

  const handleOpenSettings = () => {
    setIsModalOpen(false);
    navigate('/settings');
  };
  
  const handleSaveSettings = (newSettings) => {
    const savedSettings = { ...newSettings, gameTime: Number(newSettings.gameTime) };
    setSettings(savedSettings);
    navigate('/'); 
  };

  const handleFinish = (score) => {
    setFinalScore(score);
    setIsModalOpen(true);
  };

  const handleRestartLevel = () => {
    setIsModalOpen(false);
    const newUserId = Date.now();
    navigate(`/game/${newUserId}`); 
  };

  const handleGoMenu = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  return (
    <div className="App">
      <Routes>
        <Route 
          path="/" 
          element={
            <StartPage 
              onStart={handleStart} 
              onSettings={handleOpenSettings} 
              playerName={settings.playerName} 
            />
          } 
        />
        <Route 
          path="/settings" 
          element={
            <SettingsPage 
              currentSettings={settings}
              onSave={handleSaveSettings}
              onBack={() => navigate('/')}
            />
          } 
        />
        <Route 
          path="/game/:userId" 
          element={
            <GamePage 
              onFinish={handleFinish} 
              settings={settings} 
            />
          } 
        />
      </Routes>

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