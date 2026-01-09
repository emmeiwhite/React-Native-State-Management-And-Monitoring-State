import { useReducer } from 'react'

function App() {
  const [state, dispatch] = useReducer(
    (state, action) => {
      if (action.type === 'SET_FRIEND') {
        return { ...state, friend: action.payload }
      }
    },
    {
      friend: ''
    }
  )
  return (
    <div className="px-4 md:px-5">
      <h1>
        <strong>useReducer:</strong> To manage complex React State
      </h1>

      {/* Add Input field - Controlled input with useReducer now in mind */}

      <input
        type="text"
        placeholder="add friend"
        className="border rounded px-2 py-1"
        onChange={e => dispatch({ type: 'SET_FRIEND', payload: e.target.value })}
      />
    </div>
  )
}

export default App
