// Shape of a single row from the text_entries table in Supabase
export interface TextEntry {
  id: string
  content: string
  x_position: number   // 0–85  (percent from left)
  y_position: number   // 0–85  (percent from top)
  font_size: number    // 12–48 (px)
  rotation: number     // -30–30 (degrees)
  created_at: string
}
