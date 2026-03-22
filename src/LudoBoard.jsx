import { useState } from "react";

export default function LudoBoard() {

  let [moves, setMoves] = useState({
    blue: 0,
    yellow: 0,
    green: 0,
    red: 0
  });

  let [arr, setArr] = useState(["no moves"]); // fixed name

  let updateBlue = () => {
    // setMoves((prevMoves) => {
    //   return { ...prevMoves, blue: prevMoves.blue + 1 };
    // });

    // setArr((prevArr) => [...prevArr, "blue moves"]); // fixed update
    setArr([...arr,"blue moves"]) ;
    console.log(arr) ;
  };

  let updateYellow = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, yellow: prevMoves.yellow + 1 };
    });
  };

  let updateGreen = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, green: prevMoves.green + 1 };
    });
  };

  let updateRed = () => {
    setMoves((prevMoves) => {
      return { ...prevMoves, red: prevMoves.red + 1 };
    });
  };

  return (
    <div>
      <p>Game Begins</p>
      <p>{arr.join(", ")}</p> {/* better display */}
      
      <div className="board">

        <p>Blue move = {moves.blue}</p>
        <button
          onClick={updateBlue}
          style={{ backgroundColor: "blue", color: "white" }}
        >
          +1
        </button>

        <p>Yellow move = {moves.yellow}</p>
        <button
          onClick={updateYellow}
          style={{ backgroundColor: "yellow", color: "black" }}
        >
          +1
        </button>

        <p>Green move = {moves.green}</p>
        <button
          onClick={updateGreen}
          style={{ backgroundColor: "green", color: "white" }}
        >
          +1
        </button>

        <p>Red move = {moves.red}</p>
        <button
          onClick={updateRed}
          style={{ backgroundColor: "red", color: "white" }}
        >
          +1
        </button>

      </div>
    </div>
  );
}