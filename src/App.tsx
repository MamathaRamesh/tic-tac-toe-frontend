import { useState } from 'react'
import Board from './components/Board'
import { calculateWinner, isDraw, type Board as BoardType } from './utils/winner'
import { fetchAiMove, fetchCommentary, fetchHint, type Difficulty } from './api/gameApi'

const emptyBoard = (): BoardType => Array(9).fill(null)

export default function App() {
  const [board, setBoard] = useState<BoardType>(emptyBoard())
  const [difficulty, setDifficulty] = useState<Difficulty>('hard')
  const [thinking, setThinking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [commentary, setCommentary] = useState('')
  const [hint, setHint] = useState<{ move: number; explanation: string } | null>(null)
  const [hintLoading, setHintLoading] = useState(false)

  const result = calculateWinner(board)
  const draw = isDraw(board)
  const gameOver = !!result || draw

  async function handleClick(index: number) {
    if (board[index] || gameOver || thinking) return

    const afterHuman = [...board]
    afterHuman[index] = 'X'
    setBoard(afterHuman)
    setError(null)
    setHint(null)

    if (calculateWinner(afterHuman) || isDraw(afterHuman)) return

    setThinking(true)
    try {
      const move = await fetchAiMove(afterHuman, difficulty)
      const afterAi = [...afterHuman]
      afterAi[move] = 'O'
      setBoard(afterAi)
      fetchCommentary(afterAi, move).then(setCommentary) // runs in the background
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setThinking(false)
    }
  }

  async function handleHint() {
    if (gameOver || thinking) return
    setHintLoading(true)
    try {
      setHint(await fetchHint(board))
    } catch {
      setError('Could not get a hint')
    } finally {
      setHintLoading(false)
    }
  }

  function reset() {
    setBoard(emptyBoard())
    setThinking(false)
    setError(null)
    setCommentary('')
    setHint(null)
  }

  const status = result
    ? result.winner === 'X' ? 'You win!' : 'AI wins'
    : draw
      ? "It's a draw"
      : thinking
        ? 'AI is thinking...'
        : 'Your turn (X)'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-slate-50">
      <h1 className="text-3xl font-bold">Tic Tac Toe vs AI</h1>

      <label className="flex items-center gap-2 text-sm">
        Difficulty
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          className="rounded border border-slate-300 bg-white px-2 py-1"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </label>

      <p className="text-lg">{status}</p>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <Board
        board={board}
        onSquareClick={handleClick}
        winningLine={result?.line ?? []}
        disabled={gameOver || thinking}
      />

      {commentary && (
        <p className="max-w-sm text-center text-sm italic text-slate-600">AI: {commentary}</p>
      )}

      {hint && (
        <p className="max-w-sm text-center text-sm text-emerald-700">
          Try square {hint.move + 1}. {hint.explanation}
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleHint}
          disabled={gameOver || thinking || hintLoading}
          className="rounded-lg border border-slate-400 px-4 py-2 hover:bg-slate-100 disabled:opacity-50"
        >
          {hintLoading ? 'Thinking...' : 'Hint'}
        </button>
        <button onClick={reset} className="rounded-lg bg-slate-800 px-4 py-2 text-white hover:bg-slate-700">
          New game
        </button>
      </div>
    </main>
  )
}