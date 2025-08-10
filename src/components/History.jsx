export default function History({moves, jumpTo}) {

  return <div className= "bg-gray-100 border border-black p-4 flex     flex-col h-96 mt-6">
    {/* <h3 className="text-base font-semi-bold text-gray-800 mb-2">History Langkah</h3> */}
    <div className="overflow-y-auto max-h-80">
      <ul className="space-y-2">
        {moves.map((move, index) => (
          <li key={index}>
            <button onClick={()=> jumpTo(index)} 
              className="w-full bg-white text-left p-2 rounded shadow-sm hover:bg-gray-50 cursor-pointer"
            >
              {index > 0 ? 'Go to move #' + index : 'Go to game start'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>;
}