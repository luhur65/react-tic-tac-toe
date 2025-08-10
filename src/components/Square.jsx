export default function Square({value, onSquareClick}) {

  return <button onClick={onSquareClick} className="border border-black w-32 h-32 font-bold text-8xl cursor-pointer">{value}</button>
}