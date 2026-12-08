import { describe, it, expect } from 'vitest'
import { calculateWinner, isDraw, type Board } from './winner'

describe('calculateWinner', () => {
  it('detects a row win', () => {
    const board: Board = ['X', 'X', 'X', null, 'O', 'O', null, null, null]
    expect(calculateWinner(board)?.winner).toBe('X')
  })

  it('detects a diagonal win', () => {
    const board: Board = ['O', 'X', null, 'X', 'O', null, null, null, 'O']
    expect(calculateWinner(board)?.winner).toBe('O')
  })

  it('returns null when no winner', () => {
    expect(calculateWinner(Array(9).fill(null))).toBeNull()
  })
})

describe('isDraw', () => {
  it('detects a draw', () => {
    const board: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(isDraw(board)).toBe(true)
  })
})