import type { Board } from '../utils/winner'

export type Difficulty = 'easy' | 'medium' | 'hard'

// Empty on your laptop (Vite proxy handles it). On Vercel it is the Render address.
const API = import.meta.env.VITE_API_URL ?? ''

export async function fetchAiMove(board: Board, difficulty: Difficulty): Promise<number> {
  const res = await fetch(`${API}/api/game/move`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ board, difficulty }),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error ?? 'Failed to get AI move')
  }

  const data = await res.json()
  return data.move as number
}

export async function fetchCommentary(board: Board, aiMove: number): Promise<string> {
  const res = await fetch(`${API}/api/game/commentary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ board, aiMove }),
  })

  if (!res.ok) return ''

  const data = await res.json()
  return data.text ?? ''
}

export async function fetchHint(board: Board): Promise<{ move: number; explanation: string }> {
  const res = await fetch(`${API}/api/game/hint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ board }),
  })

  if (!res.ok) throw new Error('Failed to get hint')

  return res.json()
}
