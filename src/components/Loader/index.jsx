import React, { useEffect } from "react";
import s from "./index.module.css";
import { ICONS } from "../../constants/icons";

export const Loader = ({ onFinish }) => {

  useEffect(() => {
    const timeout = setTimeout(() => {
      onFinish();
    }, 2000); // загрузка 2 секунды

    return () => clearTimeout(timeout);
  }, [onFinish]);

  return (
    <div className={s.loader}>
      <div className={s.coin}>
        <div className={s.front}><ICONS.X className={s.icon} /></div>
        <div className={s.back}><ICONS.O className={s.icon} /></div>
      </div>
    </div>
  );
};