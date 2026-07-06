import React, { useState } from 'react'

const Example2 = () => {
    let [result, setReseult] = useState('')

    let [num1, setNum1] = useState()
    let [num2, setNum2] = useState()


    let handlenum1 = (e) => {
        setNum1(e.target.value)
    }

    let handleNum2 = (e) => {
        setNum2(e.target.value)
    }

    let addition = (e) => {
        e.preventDefault();
        console.log(parseInt(num1) + parseInt(num2))
        setReseult(parseInt(num1) + parseInt(num2))

    }
    let subtraction = (e) => {
        e.preventDefault();
        console.log(parseInt(num1) - parseInt(num2))
        setReseult(parseInt(num1) - parseInt(num2))

    }
    return (
        <div>
            <form>
                <label htmlFor="num1">Enter Number 1</label>
                <input type="number" id='num1' onChange={handlenum1} placeholder='Enter Number 1' />
                <br /><br />
                <label htmlFor="num2">Enter Number 2</label>
                <input type="number" id='num2' onChange={handleNum2} placeholder='Enter Number 2' />
                <br /><br />
                <h1>The Result is {result}</h1>
                <button onClick={addition}>Addition</button>
                <button onClick={subtraction}>Subtraction</button>
                <button>Division</button>
                <button>Multiplication</button>

            </form>
        </div>
    )
}

export default Example2