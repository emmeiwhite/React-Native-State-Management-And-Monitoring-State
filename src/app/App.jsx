import { useCallback, useMemo, useState } from 'react'

// Generic Component SortedList which sorts a list of strings and compiles them

function PeopleList({ list }) {
  return (
    <div>
      {list.map(person => (
        <Person name={person} />
      ))}
    </div>
  )
}

function Person({ name }) {
  console.log('Person renders')
  return <p>{name}</p>
}

function App() {
  const [friends] = useState(['immu', 'yang', 'tufu', 'bill'])

  const [count, setCount] = useState(0)

  function handleCount() {
    setCount(prev => prev + 1)
  }

  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>Performance Optimizations</strong>
      </h1>

      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>

      <PeopleList list={friends} />
    </div>
  )
}

export default App
