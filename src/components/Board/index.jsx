import React, { useEffect, useState } from "react";
import s from "./index.module.css";
import { Square } from "../Square";

export const Board = ({playerSign}) => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(playerSign === "X");
  const [winner, setWinner] = useState(null);
  const computerSign = playerSign === "X" ? "O" : "X";

  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

    useEffect(() => {
    if(!isPlayerTurn && playerSign === "O") {
      setTimeout(() => computerMove(squares), 500)
    }
  }, [])

  const calculateWinner = (squares) => {
    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
        return squares[a];
    }
    return null;
  };

  const handleClick = (i) => {
    if (!isPlayerTurn || squares[i] || winner) return;

    const newSquares = [...squares];
    newSquares[i] = playerSign;
    setSquares(newSquares);
    setIsPlayerTurn(false);

    const gameWinner = calculateWinner(newSquares);
    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    setTimeout(() => computerMove(newSquares), 500);
  };

  const findWinningMove = (board, player) => {
    for (let [a, b, c] of lines) {
      const values = [board[a], board[b], board[c]];
      if (
        values.filter((v) => v === player).length === 2 &&
        values.includes(null)
      ) {
        if (board[a] === null) return a;
        if (board[b] === null) return b;
        if (board[c] === null) return c;
      }
    }
    return null;
  };

  const computerMove = (currentSquares) => {
    let move = findWinningMove(currentSquares, "O"); // пытаемся выиграть
    if (move === null) move = findWinningMove(currentSquares, "X"); // блокировка игрока
    if (move === null) {
      const emptyIndices = currentSquares
        .map((v, i) => (v === null ? i : null))
        .filter((i) => i !== null);
      move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    }

    const newSquares = [...currentSquares];
    newSquares[move] = computerSign;
    setSquares(newSquares);
    setIsPlayerTurn(true);

    const gameWinner = calculateWinner(newSquares);
    if (gameWinner) setWinner(gameWinner);
  };

  const isDraw = (squares) => {
  return squares.every(square => square !== null) && !calculateWinner(squares);
};

  return (
    <div>
      <h2>
         {winner
    ? winner === playerSign
      ? "You win!"
      : "You lose!"
    : isDraw(squares)
      ? "Draw!"
      : isPlayerTurn
        ? "Your turn"
        : "Computer's turn"}
      </h2>
      <div className={s.board}>
        {squares.map((value, i) => (
          <Square key={i} value={value} onClick={() => handleClick(i)} />
        ))}
      </div>
    </div>
  );
};
