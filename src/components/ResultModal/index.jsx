import React from 'react'
import s from "./index.module.css";

export const ResultModal = ({winner, isDraw, playerSign, onRestart, onBack}) => {
  return (
    <div className={s.overlay}>
        <div className={s.modal}>
            <h2>
            {winner ? winner === playerSign ? "You win!"
              : "You lose!"
            : "Draw!"}
            </h2>
            <div className={s.modal_btn}>
            <div className={s.btn} onClick={onRestart}>Restart</div>
            <div className={s.btn} onClick={onBack}>Switch side</div>
            </div>
        </div>
    </div>
  )
}
