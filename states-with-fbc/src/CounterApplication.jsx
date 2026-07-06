import React, { useState } from 'react'

const CounterApplication = () => {
    let [count, setCount] = useState(0)
    let increament = () => {
        setCount(count + 1)
    }
    let decrement = () => {
        setCount(count - 1)
    }
    let reset = () => {
        setCount(0)
    }
    return (
        
        <div>
            <h1>Count:{count}</h1>
            <button onClick={increament}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default CounterApplication