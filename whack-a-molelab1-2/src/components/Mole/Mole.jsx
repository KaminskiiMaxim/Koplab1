import React from 'react';
import './Mole.css';

const Mole = ({ isVisible, onClick }) => {
  return (
    <div className="mole-hole" onClick={onClick}>
      {isVisible && <div className="mole-character">🐭</div>}
    </div>
  );
};

export default Mole;