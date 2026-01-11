import { useEffect, useState } from 'react'

function StopWatch() {
  const [time, setTime] = useState(0)

  // DOM Manipulation in useEffect
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000)

    // Cleanup Function
    return () => {
      clearInterval(interval)
    }
  }, [])
  return (
    <div>
      <p>
        Time : <strong>{time}</strong>
      </p>
    </div>
  )
}

export default function App() {
  const [names, setNames] = useState([])

  useEffect(() => {
    fetch('/list.json')
      .then(response => response.json())
      .then(data => setNames(data))
  }, [])

  const [selectedNameDetails, setSelectedNameDetails] = useState(null)

  function onSelectNameChange(name) {
    fetch(`/${name}.json`)
      .then(response => response.json())
      .then(data => setSelectedNameDetails(data))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <StopWatch />

      <div className="flex gap-4 mb-5">
        {names.map(name => (
          <button
            className="border px-2 py-1 rounded"
            onClick={() => onSelectNameChange(name)}
            key={name}>
            {name}
          </button>
        ))}
      </div>

      <p>
        <strong>Selected Name: </strong> {JSON.stringify(selectedNameDetails)}
      </p>
    </div>
  )
}
