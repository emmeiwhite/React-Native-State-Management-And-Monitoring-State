import { useState } from 'react'

function FriendList() {
  const [friends, setFriends] = useState(['Emmei', 'Jack', 'John'])

  return (
    <ul>
      {friends.map(friend => {
        return <li>{friend}</li>
      })}
    </ul>
  )
}

function Count() {
  const [count, setCount] = useState(10) // Scalar Data. Know that UI=f(state)

  function handleCount() {
    setCount(prev => prev + 1)
  }

  return (
    <div className="mb-3">
      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen px-4 md:px-5">
      <h1 className="text-xl mb-5 font-inter font-semibold">Frontend Architecture Bootstrapped</h1>

      <div className="">
        <Count />

        <FriendList />
      </div>
    </div>
  )
}

export default App
