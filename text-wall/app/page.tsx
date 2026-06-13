// page.tsx — root page of the app.
// TextWall fills the entire screen; TextForm sits pinned to the bottom.

import TextWall from '@/components/TextWall'
import TextForm from '@/components/TextForm'

export default function Home() {
  return (
    // Black full-screen canvas
    <main className="relative w-screen h-screen bg-black overflow-hidden">

      {/* All the floating text lives here */}
      <TextWall />

      {/* Frosted input bar pinned to the bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 bg-black/60 backdrop-blur-md border-t border-white/10">
        <div className="max-w-2xl mx-auto">
          {/* Heading */}
          <p className="text-white/40 text-xs text-center mb-2 tracking-widest uppercase">
            Real-time Text Wall — type anything
          </p>
          <TextForm />
        </div>
      </div>
    </main>
  )
}
