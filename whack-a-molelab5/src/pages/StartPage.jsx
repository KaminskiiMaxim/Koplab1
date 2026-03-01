import React from 'react';
import Button from '../components/Button/Button';

const StartPage = ({ onStart, onSettings, playerName }) => {
  return (
    <div className="page-container">
      <h1>Лупни Крота 🐹</h1>
      <h2>Привіт, {playerName}!</h2>
      <p>Правила прості: бачиш крота - бий по ньому!</p>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <Button onClick={onStart}>Почати гру</Button>
        <Button onClick={onSettings} className="secondary-btn">Налаштування</Button>
      </div>
    </div>
  );
};

export default StartPage;