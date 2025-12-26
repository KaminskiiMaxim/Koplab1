import React from 'react';
import Button from '../components/Button/Button';

const StartPage = ({ onStart }) => {
  return (
    <div className="page-container">
      <h1>Whack-a-Mole 🔨</h1>
      <p>Правила: бий кротів, отримуй очки!</p>
      <Button onClick={onStart}>Почати гру</Button>
    </div>
  );
};

export default StartPage;