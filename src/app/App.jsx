import { useMemo, useState } from 'react'

// Generic Component SortedList which sorts a list of strings and compiles them

function SortedList({ list }) {
  const sortedList = useMemo(() => {
    return [...list].sort()
  }, [list])
  return <div>{sortedList.join(',')}</div>
}

function App() {
  const [friends] = useState(['immu', 'yang', 'tufu', 'bill'])

  const [count, setCount] = useState(10)

  function handleCount() {
    setCount(prev => prev + 1)
  }

  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useCallback:</strong>
      </h1>

      <SortedList list={friends} />

      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>
    </div>
  )
}

export default App
