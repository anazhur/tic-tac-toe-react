import React, { useEffect } from "react";
import s from "./index.module.css";

export const Loader = ({ onFinish }) => {
  useEffect(() => {
    const timerId = setTimeout(() => {
      onFinish();
    }, 2000);
    return () => clearTimeout(timerId);
  }, [onFinish]);
  return (
    <div className={s.loader}>
      <div className={s.coin}></div>
    </div>
  );
};
