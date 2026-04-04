import { useState, useEffect } from "react";
import s from "./index.module.css";
import { Square } from "../Square";
import { ResultModal } from "../ResultModal";

export const Board = ({ playerSign, onBackToSelect }) => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(playerSign === "X");
  const [winner, setWinner] = useState(null);
  const [winnerInfo, setWinnerInfo] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
    if (playerSign === "O") {
      setTimeout(() => {
        computerMove(squares);
      }, 500);
    }
  }, [playerSign]);

  const calculateWinner = (squares) => {
    for (let line of lines) {
      const [a, b, c] = line;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { winner: squares[a], line };
      }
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
      setWinner(gameWinner.winner);
      setWinnerInfo(gameWinner);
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
    let move = findWinningMove(currentSquares, computerSign);
    if (move === null) move = findWinningMove(currentSquares, playerSign);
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
    if (gameWinner) {
      setWinner(gameWinner.winner);
      setWinnerInfo(gameWinner);
    }
  };

  const isDraw = squares.every((s) => s !== null) && !winner;

  const handleRestart = () => {
    setSquares(Array(9).fill(null));
    setWinner(null);
    setWinnerInfo(null);
    setShowModal(false);

    setIsPlayerTurn(playerSign === "X");

    if (playerSign === "O") {
      setTimeout(() => computerMove(Array(9).fill(null)), 500);
    }
  };

  useEffect(() => {
    if (winner || isDraw) {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [winner, isDraw]);

  return (
    <>
    <div className={`${s.wrapper} ${showModal ? s.blurred : ""}`}>
      <h2>{isPlayerTurn ? "Your turn" : "Computer's turn"}</h2>

      <div className={s.board}>
        <div className={`${s.line} ${s.lineVertical1}`}></div>
        <div className={`${s.line} ${s.lineVertical2}`}></div>
        <div className={`${s.line} ${s.lineHorizontal1}`}></div>
        <div className={`${s.line} ${s.lineHorizontal2}`}></div>

        {squares.map((value, i) => (
          <Square
            key={i}
            value={value}
            onClick={() => handleClick(i)}
            playerSign={playerSign}
            i={i}
            winningCells={winnerInfo?.line || []}
          />
        ))}
      </div>
    </div>
          {showModal && (
        <ResultModal
          winner={winner}
          isDraw={isDraw}
          playerSign={playerSign}
          onRestart={handleRestart}
          onBack={onBackToSelect}
        />
      )}
    </>
  );
};
