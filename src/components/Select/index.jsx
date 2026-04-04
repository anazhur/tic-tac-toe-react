import React, { useState } from "react";
import s from "./index.module.css";
import { ICONS } from "../../constants/icons";

export const Select = ({ onSelect }) => {
  const XIcon = ICONS.X;
  const OIcon = ICONS.O;

  const [hovered, setHovered] = useState(null);

  return (
    <div className={s.selectScreen}>
      
      {/* ФОН */}
      <div className={s.bgIcons}>
        <div className={s.left}>
          <XIcon
            className={`${s.bgIcon} ${
              hovered === "X" ? s.active : ""
            }`}
          />
        </div>

        <div className={s.right}>
          <OIcon
            className={`${s.bgIcon} ${
              hovered === "O" ? s.active : ""
            }`}
          />
        </div>
      </div>

      {/* КОНТЕНТ */}
      <div className={s.container}>
        <h2>Choose your side:</h2>

        <div className={s.buttons}>
          
          <div
            className={s.btn}
            onMouseEnter={() => setHovered("X")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect("X")}
          >
            Play <XIcon />
          </div>

          <div
            className={s.btn}
            onClick={() =>
              onSelect(Math.random() > 0.5 ? "X" : "O")
            }
          >
            Random
          </div>

          <div
            className={s.btn}
            onMouseEnter={() => setHovered("O")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect("O")}
          >
            Play <OIcon />
          </div>

        </div>
      </div>
    </div>
  );
};