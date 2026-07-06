import React, { useState } from 'react'

const Example1 = () => {


    let [username, setUsername] = useState('')
    let [password, setPassword] = useState('');
    let [email, setEmail] = useState('')

    let hanldeUsername = (e) => {
        // console.log(e.target.value)
        setUsername(e.target.value)
    }

    let handleEmail = (e) => {
        setEmail(e.target.value)
    }
    let handlePassword = (e) => {
        // console.log(e.target.value)
        setPassword(e.target.value)
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(email, username, password)
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <legend>Example 1</legend>
                    <label htmlFor="email">Enter Email:</label>
                    <input type="email" id='email' placeholder='Email' name='email' onChange={handleEmail} />
                    <br /><br />
                    <label htmlFor="username">Enter Username:</label>
                    <input type="text" id='username' placeholder='Enter Username' name='username' onChange={hanldeUsername} />
                    <br /><br />
                    <label htmlFor="password">Enter Password:</label>
                    <input type="password" id='password' placeholder='Enter Password' name='password' onChange={handlePassword} />
                    <br /><br />
                    <button type='submit'>Submit</button>
                    <button type='reset'>Reset</button>

                </fieldset>
            </form>
        </div>
    )
}

export default Example1