import { useState, useEffect } from 'react';

const useGameLogic = (initialTime = 30) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [moleIndex, setMoleIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startGame = () => {
    setScore(0);
    setTimeLeft(initialTime);
    setIsPlaying(true);
    setMoleIndex(null);
  };

  const stopGame = () => {
    setIsPlaying(false);
    setMoleIndex(null);
  };

  const whackMole = (index) => {
    if (index === moleIndex && isPlaying) {
      setScore((prev) => prev + 1);
      setMoleIndex(null);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const moleTimer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 9);
      setMoleIndex(randomIndex);
    }, 800);

    return () => clearInterval(moleTimer);
  }, [isPlaying]);

  return { score, timeLeft, moleIndex, isPlaying, startGame, stopGame, whackMole };
};

export default useGameLogic;