import React from 'react';
import s from "./index.module.css";
import { ICONS } from '../../constants/icons';

export const Square = ({ value, onClick, playerSign, i, winningCells }) => {
  const Icon = value ? ICONS[value] : ICONS[playerSign];
  const isGhost = !value;
  const isWinner = winningCells.includes(i);
  return (
    <div 
      className={`${s.square} ${isWinner ? s.winner : ''}`} 
      onClick={onClick}
    >
      {Icon && (
        <Icon
          className={`${s.icon} ${isGhost ? s.ghost : ''}`}
        />
      )}
    </div>
  );
};