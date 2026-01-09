import { useMemo, useState } from 'react'

function App() {
  const [numbers] = useState([10, 20, 30])

  //   const total = numbers.reduce((acc, num) => acc + num, 0)

  const total = useMemo(() => numbers.reduce((acc, num) => acc + num, 0), [numbers])
  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useMemo:</strong> Think of it as 'use calculated value'
      </h1>

      <h2>Total: {total}</h2>
    </div>
  )
}

export default App
