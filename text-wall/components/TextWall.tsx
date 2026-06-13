'use client'

// TextWall.tsx — renders all text entries as absolutely-positioned spans.
// On mount it fetches existing entries, then subscribes to Supabase Realtime
// so every INSERT from any user appears instantly without a page refresh.

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { TextEntry } from '@/types'

// A colour palette so words stand out against the dark background
const COLORS = [
  '#ffffff', '#f472b6', '#60a5fa', '#34d399',
  '#fbbf24', '#a78bfa', '#f87171', '#2dd4bf',
]

function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

export default function TextWall() {
  const [entries, setEntries] = useState<TextEntry[]>([])

  useEffect(() => {
    // 1. Load whatever is already in the database
    const fetchExisting = async () => {
      const { data, error } = await supabase
        .from('text_entries')
        .select('*')
        .order('created_at', { ascending: true })
        .limit(300)

      if (!error && data) {
        setEntries(data)
      }
    }

    fetchExisting()

    // 2. Listen for new rows in real time
    const channel = supabase
      .channel('text_entries_realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'text_entries' },
        (payload) => {
          // Append the new entry — React will re-render with it visible
          setEntries((prev) => [...prev, payload.new as TextEntry])
        }
      )
      .subscribe()

    // Clean up the channel when the component unmounts
    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {entries.map((entry) => (
        <span
          key={entry.id}
          className="absolute select-none pointer-events-none font-bold whitespace-nowrap"
          style={{
            left: `${entry.x_position}%`,
            top: `${entry.y_position}%`,
            fontSize: `${entry.font_size}px`,
            transform: `rotate(${entry.rotation}deg)`,
            color: randomColor(),
            textShadow: '0 2px 12px rgba(0,0,0,0.7)',
            opacity: 0.92,
          }}
        >
          {entry.content}
        </span>
      ))}
    </div>
  )
}
