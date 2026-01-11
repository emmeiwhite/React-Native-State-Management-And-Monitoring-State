import { useEffect, useRef, useState } from 'react'

export default function App() {
  const inputRef = useRef(null)
  // Task: set focus when the App loads.

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  //   const refId = useRef(1)
  const [friends, setFriends] = useState([
    { id: 1, name: 'Immi' },
    { id: 2, name: 'Roufi' }
  ])
  function onAddFriend() {
    if (!inputRef.current.value) return

    setFriends([...friends, { id: crypto.randomUUID(), name: inputRef.current.value }])
    inputRef.current.value = ''
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 ">
      <div>
        {/* -- UnControlled Inputs -- */}
        <input
          type="text"
          placeholder="set focus bro"
          className="border px-2 py-1 rounded-2xl"
          ref={inputRef}
        />

        <button
          className="border px-3 py-1 rounded-xl"
          onClick={onAddFriend}>
          Add Friend
        </button>
      </div>

      <div>
        {friends.map(friend => (
          <p key={friend.id}>{friend.name}</p>
        ))}
      </div>
    </div>
  )
}
