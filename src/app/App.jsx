import { useMemo, useState } from 'react'

function App() {
  const [numbers] = useState([10, 20, 30])

  //   const total = numbers.reduce((acc, num) => acc + num, 0)

  // First usecase: when doing expensive calculations to generate values to avoid the CPU from processing the result on each render
  const total = useMemo(() => numbers.reduce((acc, num) => acc + num, 0), [numbers])

  // Second usecase:   useMemo to store calculations when an array or an object is created, because these are both expensive operations to be run each time.

  const [friends] = useState(['immu', 'yang', 'tufu', 'bill'])

  const sortedFriends = useMemo(() => [...friends].sort(), [friends])

  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useMemo:</strong> Think of it as 'use calculated value'
      </h1>

      <h2>Total: {total}</h2>

      <ul>
        {sortedFriends.map(friend => (
          <li>{friend}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
