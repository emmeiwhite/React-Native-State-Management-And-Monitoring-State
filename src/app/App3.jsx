import { useMemo, useState } from 'react'

function App() {
  const [numbers] = useState([10, 20, 30])

  //   const total = numbers.reduce((acc, num) => acc + num, 0)

  // First usecase: when doing expensive calculations to generate values to avoid the CPU from processing the result on each render
  const total = useMemo(() => numbers.reduce((acc, num) => acc + num, 0), [numbers])

  // Second usecase:   useMemo to store calculations when an array or an object is created, because these are both expensive operations to be run each time.

  const [friends] = useState(['immu', 'yang', 'tufu', 'bill'])

  const sortedFriends = useMemo(() => [...friends].sort(), [friends])

  // When to not use useMemo: For simple calculations:

  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)

  // Derived State , useMemo overhead to be used for small operations
  // let sum = useMemo(() => num1 + num2, [num1, num2])

  let sum = num1 + num2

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

      <div className="mt-5 w-96 flex justify-between">
        <button
          className="border px-2 py-1 rounded"
          onClick={() => setNum1(prev => prev + 1)}>
          Number1: {num1}
        </button>
        <button
          className="border px-2 py-1 rounded"
          onClick={() => setNum2(prev => prev + 1)}>
          Number2: {num2}
        </button>
      </div>

      <h2>Total: {sum}</h2>
    </div>
  )
}

export default App
