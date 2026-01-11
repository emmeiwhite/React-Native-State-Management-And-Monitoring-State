import { useEffect, useState } from 'react'

export default function App() {
  const [names, setNames] = useState([])

  useEffect(() => {
    fetch('/list.json')
      .then(response => response.json())
      .then(data => setNames(data))
  }, [])

  const [selectedName, setSelectedName] = useState(null)
  const [selectedNameDetails, setSelectedNameDetails] = useState(null)

  useEffect(() => {
    if (selectedName) {
      fetch(`/${selectedName}.json`)
        .then(response => response.json())
        .then(data => setSelectedNameDetails(data))
    }
  }, [selectedName])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1>
        <strong>useEffect:</strong> Fetching data for now
      </h1>

      <div className="flex gap-4 mb-5">
        {names.map(name => (
          <button
            className="border px-2 py-1 rounded"
            onClick={() => setSelectedName(name)}
            key={name}>
            {name}
          </button>
        ))}
      </div>

      <p>Selected Name : {JSON.stringify(selectedNameDetails)}</p>
    </div>
  )
}
