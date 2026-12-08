import type { Cell } from '../utils/winner'

type Props = {
  value: Cell
  onClick: () => void
  highlight: boolean
  disabled: boolean
}

export default function Square({ value, onClick, highlight, disabled }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`h-24 w-24 rounded-lg border-2 text-4xl font-bold transition
        ${highlight ? 'border-green-500 bg-green-100 text-green-700' : 'border-slate-300 bg-white'}
        ${value === 'X' ? 'text-blue-600' : value === 'O' ? 'text-rose-600' : ''}
        ${!disabled && !value ? 'hover:bg-slate-100' : ''}`}
    >
      {value}
    </button>
  )
}