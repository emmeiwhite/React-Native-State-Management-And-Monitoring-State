import { useState } from 'react'
import Count from './performance/Count'

function PeopleList({ list }) {
  return (
    <div>
      {list.map(person => (
        <Person
          name={person}
          key={person}
        />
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

  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>Performance Optimizations</strong>
      </h1>

      <Count />
      <PeopleList list={friends} />

      {/* Challenge */}
    </div>
  )
}

export default App
