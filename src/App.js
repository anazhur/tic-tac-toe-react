import React, { useEffect, useState } from "react";
import "./App.css";
import { Board } from "./components/Board";
import { Loader } from "./components/Loader";
import { Select } from "./components/Select";
import { THEME } from "./constants/icons";

function App() {
  const [loadingFinished, setLoadingFinished] = useState(false);
  const [playerSign, setPlayerSign] = useState(null);
const [theme, setTheme] = useState(() => {
  return localStorage.getItem("theme") || "light";
});

  const LightIcon = THEME.light;
  const DarkIcon = THEME.dark;

  const handleBackToSelect = () => setPlayerSign(null);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="App">

      <div
        className="switcher"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? <DarkIcon /> : <LightIcon />}
      </div>

      {!loadingFinished && (
        <Loader onFinish={() => setLoadingFinished(true)} />
      )}

      {loadingFinished && !playerSign && (
        <Select onSelect={setPlayerSign} />
      )}

      {loadingFinished && playerSign && (
        <Board
          playerSign={playerSign}
          onBackToSelect={handleBackToSelect}
        />
      )}

    </div>
  );
}

export default App;