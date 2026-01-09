import { useReducer } from 'react'

function App() {
  const [state, dispatch] = useReducer(
    (state, action) => {
      if (action.type === 'SET_FRIEND') {
        return { ...state, friend: action.payload }
      }

      if (action.type === 'ADD_FRIEND') {
        if (!state.friend) return state // Guard check
        return {
          ...state,
          friendList: [...state.friendList, state.friend],
          friend: ''
        }
      }
    },
    {
      friend: '',
      friendList: []
    }
  )
  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useReducer:</strong> To manage complex React State
      </h1>

      {/* Add Input field - Controlled input with useReducer now in mind */}
      <ul>
        {state.friendList.map(friend => {
          return <li>{friend}</li>
        })}
      </ul>
      <input
        type="text"
        placeholder="add friend"
        className="border rounded px-2 py-1"
        onChange={e => dispatch({ type: 'SET_FRIEND', payload: e.target.value })}
      />

      <button
        onClick={() => dispatch({ type: 'ADD_FRIEND' })}
        className="border px-2 py-1 rounded">
        Add Friend
      </button>
    </div>
  )
}

export default App
