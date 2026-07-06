import React, { useState } from 'react'

const Login = () => {
    let [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
        phNum: "",
        age: "",
        gender: ""

    })
    let [displayData, setDisplayData] = useState({
        password: "",
        email: "",

    })
    let handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        setDisplayData({
            password: formData.password,
            email: formData.email,


        })
    }
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Login</legend>

                <label htmlFor="email">Enter Email:</label>
                <input type="email" id='email' placeholder='Enter email:' name='email' onChange={handleChange} /> <br /><br />

                <label htmlFor="password">Enter Password:</label>
                <input type="password" id='password' placeholder='Enter password:' name='password' onChange={handleChange} /> <br /><br />

                <br /><br />
                <button>Submit</button>
                <button>Reset</button>


            </fieldset>
            <h2>User Details</h2>
            <h3>{displayData.email}</h3>
            <h3>{displayData.password}</h3>
        </form>
    )
}

export default Login