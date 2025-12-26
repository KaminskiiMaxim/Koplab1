import React from 'react';
import Button from '../components/Button/Button';

const ResultsPage = ({ onRestart }) => {
  return (
    <div className="page-container">
      <h1>Гра закінчена!</h1>
      <h2>Твій результат: 0 очок</h2>
      <Button onClick={onRestart}>Грати знову</Button>
    </div>
  );
};

export default ResultsPage;