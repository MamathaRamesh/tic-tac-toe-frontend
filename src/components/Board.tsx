import Square from './Square'
import type { Board as BoardType } from '../utils/winner'

type Props = {
  board: BoardType
  onSquareClick: (index: number) => void
  winningLine: number[]
  disabled: boolean
}

export default function Board({ board, onSquareClick, winningLine, disabled }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {board.map((value, i) => (
        <Square
          key={i}
          value={value}
          onClick={() => onSquareClick(i)}
          highlight={winningLine.includes(i)}
          disabled={disabled || value !== null}
        />
      ))}
    </div>
  )
}