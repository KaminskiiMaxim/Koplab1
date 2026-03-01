import { createSlice } from '@reduxjs/toolkit';

const loadSettings = () => {
  const saved = localStorage.getItem('gameSettings');
  return saved ? JSON.parse(saved) : {
    playerName: 'Гравець',
    gameTime: 30,
    difficulty: 'medium'
  };
};

const initialState = {
  settings: loadSettings(),
  lastScore: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    updateSettings: (state, action) => {
      state.settings = action.payload;
      localStorage.setItem('gameSettings', JSON.stringify(action.payload));
    },
    setLastScore: (state, action) => {
      state.lastScore = action.payload;
    }
  },
});

export const { updateSettings, setLastScore } = gameSlice.actions;
export default gameSlice.reducer;