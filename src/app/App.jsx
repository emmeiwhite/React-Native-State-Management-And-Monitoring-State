import { useState } from 'react'
import { memo } from 'react'

function Friend({ friend }) {
  return <p>{friend}</p>
}

const FriendList = memo(function ({ friends }) {
  return (
    <div className="mt-6 max-w-sm mx-auto space-y-2">
      {friends.map(friend => (
        <Friend
          key={friend.id}
          friend={friend.name}
        />
      ))}
    </div>
  )
})

export default function App() {
  const [count, setCount] = useState(0)
  const [friends] = useState([
    { id: 1, name: 'Ayaan', age: 24 },
    { id: 2, name: 'Zara', age: 22 },
    { id: 3, name: 'Imran', age: 28 }
  ])

  function handleCount() {
    setCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>

      <FriendList friends={friends} />
    </div>
  )
}
