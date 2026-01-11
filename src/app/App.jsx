import { useEffect, useState } from 'react'

export default function App() {
  const [names, setNames] = useState([])

  useEffect(() => {
    fetch('/list.json')
      .then(response => response.json())
      .then(data => setNames(data))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1>
        <strong>useEffect:</strong> Fetching data for now
      </h1>

      <p>{names.join(' , ')}</p>
    </div>
  )
}
