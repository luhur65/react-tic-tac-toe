// import { useState } from 'react'

import { useState } from "react";
import Board from "./components/Board";
import Header from "./components/Header";
import History from "./components/History";

function App() {

  // const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    // setXIsNext(nextMove % 2 === 0);

  }

  function handlePlay(nextSquares) {

    // setHistory([...history, nextSquares]);
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    // setXIsNext(!xIsNext);

  }

  return <>
    <Header/>
    <div className="flex gap-4 items-stretch justify-center">
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      <History moves={history} jumpTo={jumpTo}/>
    </div>
  </>;
}

export default App
