import React, { useState } from 'react';

const initialBoard = Array(8).fill(null).map(() => Array(8).fill(0));
initialBoard[3][3] = 1; // White
initialBoard[3][4] = 2; // Black
initialBoard[4][3] = 2; // Black
initialBoard[4][4] = 1; // White

const directions = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1], [1, 0], [1, 1]
];

function OthelloGame() {
  const [board, setBoard] = useState(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState(2); // 2 for Black, 1 for White
  const [winner, setWinner] = useState(null);

  const isValidMove = (r, c, player) => {
    if (board[r][c] !== 0) return false;

    for (const [dr, dc] of directions) {
      let foundOpponent = false;
      let newR = r + dr;
      let newC = c + dc;

      while (newR >= 0 && newR < 8 && newC >= 0 && newC < 8) {
        if (board[newR][newC] === 0) break;
        if (board[newR][newC] === player) {
          if (foundOpponent) return true;
          break;
        }
        foundOpponent = true;
        newR += dr;
        newC += dc;
      }
    }
    return false;
  };

  const flipPieces = (r, c, player, currentBoard) => {
    const newBoard = currentBoard.map(row => [...row]);
    newBoard[r][c] = player;

    for (const [dr, dc] of directions) {
      let foundOpponent = false;
      let newR = r + dr;
      let newC = c + dc;
      const piecesToFlip = [];

      while (newR >= 0 && newR < 8 && newC >= 0 && newC < 8) {
        if (newBoard[newR][newC] === 0) break;
        if (newBoard[newR][newC] === player) {
          if (foundOpponent) {
            piecesToFlip.forEach(([flipR, flipC]) => {
              newBoard[flipR][flipC] = player;
            });
          }
          break;
        }
        foundOpponent = true;
        piecesToFlip.push([newR, newC]);
        newR += dr;
        newC += dc;
      }
    }
    return newBoard;
  };

  const handleClick = (r, c) => {
    if (winner) return;

    if (isValidMove(r, c, currentPlayer)) {
      const newBoard = flipPieces(r, c, currentPlayer, board);
      setBoard(newBoard);
      const nextPlayer = currentPlayer === 1 ? 2 : 1;
      
      if (!hasValidMoves(nextPlayer, newBoard)) {
        if (!hasValidMoves(currentPlayer, newBoard)) {
          endGame(newBoard);
          return;
        }
      }
      setCurrentPlayer(nextPlayer);
    }
  };

  const hasValidMoves = (player, currentBoard) => {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (isValidMove(r, c, player)) {
          return true;
        }
      }
    }
    return false;
  };

  const endGame = (finalBoard) => {
    let blackCount = 0;
    let whiteCount = 0;
    finalBoard.forEach(row => {
      row.forEach(cell => {
        if (cell === 1) whiteCount++;
        if (cell === 2) blackCount++;
      });
    });

    if (blackCount > whiteCount) setWinner('Black wins!');
    else if (whiteCount > blackCount) setWinner('White wins!');
    else setWinner('It\'s a tie!');
  };

  return (
    <div className="othello-game">
      <h1>Othello</h1>
      {winner && <h2>{winner}</h2>}
      <div className="board">
        {board.map((row, r) => (
          <div key={r} className="board-row">
            {row.map((cell, c) => (
              <div
                key={c}
                className={`cell ${cell === 1 ? 'white' : cell === 2 ? 'black' : ''} ${isValidMove(r, c, currentPlayer) ? 'valid-move' : ''}`}
                onClick={() => handleClick(r, c)}
              >
                {cell !== 0 && <div className="disk"></div>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OthelloGame;
