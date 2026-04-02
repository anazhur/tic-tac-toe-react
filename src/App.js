import React, { useState } from "react";
import "./App.css";
import { Board } from "./components/Board";
import { Loader } from "./components/Loader";

function App() {
  const [loadingFinished, setLoadingFinished] = useState(false);
  const [playerSign, setPlayerSign] = useState(null);

  if (!loadingFinished) {
    return <Loader onFinish={() => setLoadingFinished(true)} />;
  }

  if (!playerSign) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Choose your side:</h2>
        <button onClick={() => setPlayerSign("X")}>X</button>
        <button onClick={() => setPlayerSign("O")}>O</button>
        <button onClick={() => setPlayerSign(Math.random() > 0.5 ? "X" : "O")}>
          Random
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      <Board playerSign={playerSign}/>
    </div>
  );
}

export default App;
