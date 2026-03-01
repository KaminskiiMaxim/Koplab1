import React from 'react';
import Button from '../components/Button/Button';

const ResultsPage = ({ score, onRestart }) => {
  return (
    <div className="page-container">
      <h1>Гру закінчено!</h1>
      <h2>Твій результат: {score} очок</h2>
      <p>{score > 10 ? 'Ти справжній майстер!' : 'Можна краще :)'}</p>
      
      <Button onClick={onRestart}>Спробувати ще раз</Button>
    </div>
  );
};

export default ResultsPage;