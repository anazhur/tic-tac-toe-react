import React, { useState } from "react";
import s from "./index.module.css";
import { Square } from "../Square";

export const Board = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],[3, 4, 5],[6, 7, 8],
      [0, 3, 6],[1, 4, 7],[2, 5, 8],
      [0, 4, 8],[2, 4, 6],
    ];
    for (let[a,b,c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
        return squares[a];
    }
    return null
  };

const handleClick = (index) => {
    if (!isPlayerTurn || squares[index] || winner) return;

    const newSquares = [...squares];
    newSquares[index] = "X";
    setSquares(newSquares);
    setIsPlayerTurn(false);

    const gameWinner = calculateWinner(newSquares);
    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    setTimeout(() => computerMove(newSquares), 500);
  }

  const computerMove = (currentSquares) => {
    const emptyIndices = currentSquares
      .map((v, i) => v === null ? i : null)
      .filter(i => i !== null);

    if (emptyIndices.length === 0) return;

    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    const newSquares = [...currentSquares];
    newSquares[randomIndex] = "O";

    setSquares(newSquares);
    setIsPlayerTurn(true);

    const gameWinner = calculateWinner(newSquares);
    if (gameWinner) setWinner(gameWinner);
  }


  return (
    <div>
       <h2>{winner ? `Winner: ${winner}` : isPlayerTurn ? "Your turn" : "Computer's turn"}</h2>
    <div className={s.board}>
      {squares.map((value, i) => (
        <Square key={i} value={value} onClick={() => handleClick(i)} />
      ))}
    </div>
    </div>
  );
};
