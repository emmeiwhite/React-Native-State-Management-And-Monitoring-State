import { useState } from 'react'

function Count() {
  const [count, setCount] = useState(10)

  function handleCount() {
    setCount(prev => prev + 1)
  }

  return (
    <div className="mb-3">
      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen px-4 md:px-5">
      <h1 className="text-xl font-inter font-semibold">Frontend Architecture Bootstrapped</h1>

      <div className="">
        <Count />
        <Count />
        <Count />
        <Count />
        <Count />
      </div>
    </div>
  )
}

export default App
