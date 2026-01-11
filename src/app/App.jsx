import { useEffect, useRef } from 'react'

export default function App() {
  const inputRef = useRef(null)
  // Task: set focus when the App loads.

  useEffect(() => {
    inputRef.current.focus()
  }, [])
  return (
    <div className="min-h-screen bg-gray-50 p-4 ">
      <input
        type="text"
        placeholder="set focus bro"
        className="border px-2 py-1 rounded-2xl"
        ref={inputRef}
      />
    </div>
  )
}
