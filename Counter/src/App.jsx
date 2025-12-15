import { useState } from 'react'

function App() {
  const [count,setCount]=useState(0);

  return (
    <>
      <h1>Counter</h1>
      <h2>Count is {count}</h2>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={()=>setCount(count-1)} disabled={count==0}>-</button>
      <button onClick={()=>setCount(0)} disabled={count==0} >Reset</button>

      
    </>
  )
}

export default App
