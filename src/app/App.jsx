import { useState } from 'react'

function FriendForm() {
  const [friend, setFriend] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    console.log(friend)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={friend}
        onChange={e => setFriend(e.target.value)}
        placeholder="Enter friend's name"
      />
      <button type="submit">Submit</button>
    </form>
  )
}

function Friend({ friend }) {
  return <p>{friend}</p>
}
export default function App() {
  const [friends, setFriends] = useState([])

  const [friend, setFriend] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    console.log(friend)

    if (!friend) return

    setFriends([...friends, { friend, id: crypto.randomUUID() }])
    setFriend('')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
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

      <div className="mt-6 max-w-sm mx-auto space-y-2">
        {friends.map(friend => (
          <Friend
            key={friend.id}
            friend={friend.friend}
          />
        ))}
      </div>
    </div>
  )
}
