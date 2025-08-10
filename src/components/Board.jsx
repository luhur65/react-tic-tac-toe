// import { useState } from 'react'
import Square from './Square';
import Status from './Status';

export default function Board({xIsNext, squares, onPlay}) {

  // const [squares, setSquares] = useState(Array(9).fill(null));
  // const [xIsNext, setXIsNext] = useState(true);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return; // agar kotak yg sudah terisi tidak ditimpa;
    const nextSquare = squares.slice();

    nextSquare[i] = (xIsNext) ? 'X' : 'O';

    onPlay(nextSquare); 
    
  }

  const winner = calculateWinner(squares);
  let status = '';

  if(winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next Player: ' + (xIsNext ? 'X':'O');
  }

  return <div>
    <Status text={status}/>
    <div className="flex items-center justify-center">
      <div className="grid grid-cols-3 grid-rows-3 gap-0 w-96 h-96 bg-gray-200">
        {squares.map((square, i) => (
          <Square key={i} value={square} onSquareClick={() => handleClick(i)}/>
        ))}
      </div>
    </div>
  </div>;
}

const calculateWinner = (squares) => {

  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];

  for (let index = 0; index < lines.length; index++) {
    const [a,b,c] = lines[index];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
    
  }

  return false;

}