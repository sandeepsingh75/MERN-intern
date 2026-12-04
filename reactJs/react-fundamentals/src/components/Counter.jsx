import React from 'react'
import useCustomHook from "../hooks/useCustomHook"

const Counter = () => {
    const {count, increment, decrement, reset} = useCustomHook();
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={increment} style={{margin:"5px"}}>inc</button>
      <button onClick={decrement}  style={{margin:"5px"}}>dec</button>
      <button onClick={reset}  style={{margin:"5px"}}>reset</button>
    </div>
  )
}

export default Counter
