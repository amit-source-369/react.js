import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './features/counterSlice'

const App = () => {
  const dispatch = useDispatch()
  const showCount = useSelector((state) => state.counter.value)
  console.log(showCount);
  const [num, setNum] = useState(5)

  return (
    <div>
      <h1>{showCount}</h1>

      <button
      onClick={() => {
        dispatch(increment())
      }}
      >Increment</button>
      <button
      onClick={() => {
        dispatch(decrement())
      }}
      >Decrement</button>

      <input 
      value={num}
      className='bg-white text-black'
      type="number"
      onChange={(e) => {
        setNum(e.target.value)
      }}
      />

      <button onClick={() => {dispatch(incrementByAmount(Number(num)))}}
      >Increment by {num}</button>
    </div>
  )
}

export default App
