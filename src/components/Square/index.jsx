import React from 'react'
import s from "./index.module.css";

export const Square = ({value, onClick}) => {
  return (
    <div className={s.square} onClick={onClick}>{value}</div>
  )
}
