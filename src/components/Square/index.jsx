import React from 'react'
import s from "./index.module.css";
import { ICONS } from '../../constants/icons';

export const Square = ({value, onClick}) => {
const Icon = value ? ICONS[value] : null;

  return (
    <div className={s.square} onClick={onClick}> {Icon && <Icon className={s.icon} />}</div>
  )
}
