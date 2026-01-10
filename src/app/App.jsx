import { useState } from 'react'

// Component-1: FriendForm
function FriendForm({ onAddFriend }) {
  const [friend, setFriend] = useState('')

  const handleSubmit = e => {
    e.preventDefault()

    if (!friend) return

    onAddFriend(friend)
    setFriend('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 max-w-sm mx-auto">
      <input
        type="text"
        value={friend}
        onChange={e => setFriend(e.target.value)}
        placeholder="Enter friend's name"
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm 
                 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white
                 hover:bg-blue-700 active:scale-[0.98] transition">
        Add Friend
      </button>
    </form>
  )
}

// Component-2: FriendList
function FriendList({ friends }) {
  return (
    <div className="mt-6 max-w-sm mx-auto space-y-2">
      {friends.map(friend => (
        <Friend
          key={friend.id}
          friend={friend.friend}
        />
      ))}
    </div>
  )
}
function Friend({ friend }) {
  return <p>{friend}</p>
}

export default function App() {
  const [friends, setFriends] = useState([])

  // Passed down as functional prop --- Kind of child to parent communication
  const onAddFriend = friend => {
    if (!friend) return
    setFriends([...friends, { friend, id: crypto.randomUUID() }])
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <FriendForm onAddFriend={onAddFriend} />
      <FriendList friends={friends} />
    </div>
  )
}
