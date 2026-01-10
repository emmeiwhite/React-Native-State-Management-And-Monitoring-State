import { useCallback, useMemo, useState } from 'react'

// Generic Component SortedList which sorts a list of strings and compiles them

function SortedList({ list, sortFunc }) {
  const sortedList = useMemo(() => {
    console.log('SortedList render')
    return [...list].sort(sortFunc)
  }, [list, sortFunc])
  return <div>{sortedList.join(',')}</div>
}

function App() {
  const [friends] = useState(['immu', 'yang', 'tufu', 'bill'])

  const [count, setCount] = useState(10)

  function handleCount() {
    setCount(prev => prev + 1)
  }

  // useCallback:
  const sortFunc = useCallback((a, b) => a.localeCompare(b) * -1, [])

  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useCallback:</strong>
      </h1>

      {/* Now SortedList will only re-render, either when list changes or when sortFunc changes */}
      <SortedList
        list={friends}
        sortFunc={sortFunc}
      />

      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>
    </div>
  )
}

export default App
