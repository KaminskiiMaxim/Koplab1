import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { updateSettings } from '../store/gameSlice';
import Button from '../components/Button/Button';
import './SettingsPage.css';

const SettingsPage = ({ onBack }) => {
  const dispatch = useDispatch();
  
  const currentSettings = useSelector((state) => state.game.settings);

  const { register, handleSubmit } = useForm({
    defaultValues: currentSettings
  });

  const onSubmit = (data) => {
    const newSettings = {
      ...data,
      gameTime: Number(data.gameTime)
    };
    
    dispatch(updateSettings(newSettings));
    onBack();
  };

  return (
    <div className="page-container">
      <h1>Налаштування ⚙️</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="settings-form">
        <div className="form-group">
          <label>Ім'я гравця:</label>
          <input {...register("playerName")} placeholder="Введи ім'я" />
        </div>

        <div className="form-group">
          <label>Час гри (секунди):</label>
          <input type="number" {...register("gameTime")} />
        </div>

        <div className="form-group">
          <label>Швидкість крота:</label>
          <select {...register("difficulty")}>
            <option value="easy">Легко</option>
            <option value="medium">Нормально</option>
            <option value="hard">Важко</option>
          </select>
        </div>

        <div className="buttons-row">
          <Button type="button" onClick={onBack}>Назад</Button>
          <Button type="submit">Зберегти</Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;