import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello from Esther’s React App 🚀</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          You clicked {count} times
        </button>
      </div>
      <p>Welcome to my first deployed React app with Nginx on Ubuntu 🎉</p>
    </>
  )
}

export default App

