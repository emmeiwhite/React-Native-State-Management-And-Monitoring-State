## Layout vs Pages

- Layout owns shared UI
- Page only own content

## State Management (From Native Hooks to 3rd party libraries to Server State Management)

1. useState(): Native hook to manage state

- State is associated/coupled with particular instance of the component. So each instance of component independently manages its local state.

2. onChange={e => setNewFriend(e.target.value)} : Sets newFriend state value to the last thing present in the text field or the last state of the text field.

3. Multiple setters are batched from React-17
