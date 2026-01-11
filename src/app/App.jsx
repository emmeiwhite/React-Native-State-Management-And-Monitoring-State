import { useState, useCallback } from 'react'
import { memo } from 'react'

function Friend({ friend, removeFriend }) {
  return (
    <div className="flex gap-5">
      <p>{friend.name}</p>
      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={() => removeFriend(friend.id)}>
        Delete
      </button>
    </div>
  )
}

// FriendList is memoized component, but then why is FriendList re-rendering on count changes. The reason is removeFriend function gets created on each re-render of the App Component whenever count updates its state and a new reference is allocated to it. For this reason FriendList sees a new removeFriend reference each time and hence calls it.

const FriendList = memo(function ({ friends, removeFriend }) {
  return (
    <div className="mt-6 max-w-sm mx-auto space-y-2">
      {friends.map(friend => (
        <Friend
          key={friend.id}
          friend={friend}
          removeFriend={removeFriend}
        />
      ))}
    </div>
  )
})

export default function App() {
  const [count, setCount] = useState(0)
  const [friends, setFriends] = useState([
    { id: 1, name: 'Ayaan', age: 24 },
    { id: 2, name: 'Zara', age: 22 },
    { id: 3, name: 'Imran', age: 28 }
  ])

  function handleCount() {
    setCount(prev => prev + 1)
  }

  // Get re-created each time that the component re-renders from count state updates, and we will stop that with useCallback book

  const removeFriend = useCallback(id => {
    setFriends(prevFriends => prevFriends.filter(friend => friend.id !== id))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <button
        className="border px-3 py-1 rounded-2xl"
        onClick={handleCount}>
        Count {count}
      </button>

      <FriendList
        friends={friends}
        removeFriend={removeFriend}
      />
    </div>
  )
}
