## Layout vs Pages

- Layout owns shared UI
- Page only own content

## State Management (From Native Hooks to 3rd party libraries to Server State Management)

1. useState(): Native hook to manage state

- State is associated/coupled with particular instance of the component. So each instance of component independently manages its local state.

- onChange={e => setNewFriend(e.target.value)} : Sets newFriend state value to the last thing present in the text field or the last state of the text field.

- Multiple setters are batched from React-17

2. useReducer(): Another Native way to store state in connection with a component,just like useState()

- useReducer() is a nice way of managing more complex state

## Three hooks to Observe/Monitor state: useMemo(), useCallback() and useEffect()

1. useMemo(): Think of it as 'use calculated value'.

Imagine we are calculating a value from a list of number array ([10, 20, 30]), Assume finding sum with reduce function:

const total = numbers.reduce((acc, num)=>acc+num,0)

The total will be calculated each time the component re-renders.
Now, imagine that the array is really large with 1000's of values. In that case doing calculations each time on re-render is a costly operation. This is where useMemo() comes to rescue.

With useMemo(), the operation is only performed when the values in the array change, otherwise the function is ignored.

useMemo(()=>numbers.reduce((acc, num)=>acc+num,0),[numbers]);

- useMemo() takes the function and that fxn does the calculation and the list of dependencies in an array. Dependency Array should be what we are calculating from.

Now, the function will only run when the dependecy array changes.

Question) When to use useMemo() and when not to use:
We use useMemo() for:

1. Expensive Scalar calculations
2. Whencalculating and returning Arrays/objects because React compares Arrays and Objects by References. So its important to stabilize them. For examples sorting array on each render would be considered as an Expensive calculation.

When not to use:

1. For simple scalar calculations, such as additing two numbers. It will be an overhead

2. useCallback(): It memoizes function references. And is used only when there is a memoized child component to which a functional prop is passed!

3. useEffect(): Manages our side-effects - API calls, DOM manipulations, localStorage access etc

4. useRef(): useRef preserves values between re-renders but does not trigger a re-render itself. Used for:
   a) Getting reference to an HTML element.
   b) Maintaining state which doesn't trigger a re-render but is preserved
