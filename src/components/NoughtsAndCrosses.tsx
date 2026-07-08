import { useState } from "react";

function checkWinner(board:any[]) {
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

  for (let line of lines) {
    const [a, b, c] = line;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },

  board: {
    width: "310px",
    margin: "20px auto",
    display: "grid",
    gridTemplateColumns: "repeat(3, 100px)",
    gap: "5px",
  },

  cell: {
    width: "100px",
    height: "100px",
    fontSize: "36px",
    cursor: "pointer",
  },

  restart: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "18px",
    cursor: "pointer",
  },
};


const NoughtsAndCrosses: React.FC = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);

  const winner = checkWinner(board);

  function handleClick(index:any) {
    // якщо клітинка вже зайнята або є переможець
    if (board[index] || winner) return;

    const newBoard = [...board];

    newBoard[index] = isX ? "X" : "O";

    setBoard(newBoard);
    setIsX(!isX);
  }

  function restartGame() {
    setBoard(Array(9).fill(null));
    setIsX(true);
  }

  return (
    <div style={styles.container}>
      <h1>Хрестики-Нулики</h1>

      <h2>
        {winner
          ? `Переможець: ${winner}`
          : `Хід: ${isX ? "X" : "O"}`}
      </h2>

      <div style={styles.board}>
        {board.map((cell, index) => (
          <button
            key={index}
            style={styles.cell}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      <button style={styles.restart} onClick={restartGame}>
        Почати заново
      </button>
    </div>
  );
}

export default NoughtsAndCrosses;