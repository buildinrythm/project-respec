import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Project Respec</h1>
    <div className="center-container">
      <textarea placeholder="Paste writing here." id="user-input"></textarea>
      <button>Submit</button>
    </div>
    </>
  )
}

export default App
