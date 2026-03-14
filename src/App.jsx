import { useState } from 'react'
    import './App.css'

    function App() {
      const [count, setCount] = useState(0)

      const increment = () => setCount(c => c + 1)
      const decrement = () => setCount(c => c - 1)
      const reset = () => setCount(0)

      return (
        <div className="counter-card">
          <h1 className="title">Counter</h1>
          <div className="count-display">{count}</div>
          <div className="buttons">
            <button className="btn decrement" onClick={decrement}>
              −
            </button>
            <button className="btn reset" onClick={reset}>
              Reset
            </button>
            <button className="btn increment" onClick={increment}>
              +
            </button>
          </div>
        </div>
      )
    }

    export default App
