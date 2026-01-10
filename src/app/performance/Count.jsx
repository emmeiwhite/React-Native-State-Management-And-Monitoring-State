import { useState } from 'react'
export default function Count() {
  const [count, setCount] = useState(0)
  function handleCount() {
    setCount(prev => prev + 1)
  }
  return (
    <button
      className="border px-3 py-1 rounded-2xl"
      onClick={handleCount}>
      Count {count}
    </button>
  )
}
