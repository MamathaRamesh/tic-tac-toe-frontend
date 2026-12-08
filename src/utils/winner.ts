export type Player = 'X' | 'O'
export type Cell = Player | null
export type Board = Cell[]

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
]

export function calculateWinner(board: Board): { winner: Player; line: number[] } | null {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, line: [a, b, c] }
    }
  }
  return null
}

export function isDraw(board: Board): boolean {
  return board.every(Boolean) && !calculateWinner(board)
}