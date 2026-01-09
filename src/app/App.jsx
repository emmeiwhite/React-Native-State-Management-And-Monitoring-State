import { useState } from 'react'

function FriendList() {
  const [friends, setFriends] = useState(['Emmei', 'Jack', 'John'])

  const [newFriend, setNewFriend] = useState(() => 'Rouf')

  function handleAddFriend() {
    if (!newFriend) return

    // Batching in React-17 onwards
    setFriends([...friends, newFriend])
    setNewFriend('')
  }

  return (
    <div>
      <ul>
        {friends.map(friend => {
          return <li>{friend}</li>
        })}
      </ul>

      {/* Task: Add new friend */}
      <input
        type="text"
        name={newFriend}
        onChange={e => setNewFriend(e.target.value)}
        placeholder="add new friend"
        className="border rounded px-2 py-1"
      />

      <button
        onClick={handleAddFriend}
        className="border px-2 py-1 rounded">
        Add Friend
      </button>
    </div>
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
