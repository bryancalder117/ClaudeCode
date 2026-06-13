'use client'

// TextForm.tsx — the input bar at the bottom of the screen.
// When submitted, it picks random position/size/rotation and saves to Supabase.
// Supabase Realtime will broadcast the insert to every open browser tab.

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function TextForm() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    setLoading(true)
    setError('')

    // Generate random display properties
    const entry = {
      content: text.trim(),
      x_position: Math.random() * 80,          // 0–80 % from left
      y_position: Math.random() * 80,          // 0–80 % from top
      font_size: Math.floor(Math.random() * 37) + 12, // 12–48 px
      rotation: (Math.random() - 0.5) * 60,   // -30 to +30 degrees
    }

    const { error: insertError } = await supabase
      .from('text_entries')
      .insert(entry)

    if (insertError) {
      setError('Could not send — check your Supabase config.')
      console.error(insertError)
    } else {
      setText('')
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something and press Add..."
          maxLength={120}
          className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/60 transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="px-6 py-2 bg-white text-black font-semibold rounded-lg disabled:opacity-40 hover:bg-white/90 transition-colors"
        >
          {loading ? 'Sending…' : 'Add'}
        </button>
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
    </form>
  )
}
