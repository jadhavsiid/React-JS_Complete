import { useState } from 'react';
import './App.css'

function App() {

  // let counter = 15
  
  // State in react
  const[counter, setCounter] = useState(15)

  const addValue = () =>{
    // counter++
    // console.log(counter);

    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)

    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
    setCounter((prevCounter) => prevCounter + 1)
  }

  const removeValue = () =>{
    setCounter(counter - 1)
  }
  return (
    <>
    <h1>React course with siddhesh {counter}</h1>
    <h2>Counter Value: {counter}</h2>
    <button onClick={addValue}>Add Value</button>{" "}
    <button onClick={removeValue}>Remove Value</button>
    <p>footer: {counter}</p>
    </>
  )
}

export default App
