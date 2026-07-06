import React, { useState } from 'react'

const Register = () => {
    let [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
        phNum: "",
        age: "",
        gender: ""

    })
    let [displayData, setDisplayData] = useState({
        username: "",
        password: "",
        email: "",
        phNum: "",
        age: "",
        gender: "",
    })
    let handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        setDisplayData({
            username: formData.username,
            password: formData.password,
            email: formData.email,
            phNum: formData.phNum,
            age: formData.age,
            gender: formData.gender,

        })
    }
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Register</legend>
                <label htmlFor="username">Enter Username:</label>
                <input type="text" id='username' placeholder='Enter Username:' name='username'  onChange={handleChange}/> <br /><br />
                <label htmlFor="password">Enter Password:</label>
                <input type="password" id='password' placeholder='Enter password:' name='password' onChange={handleChange} /> <br /><br />

                <label htmlFor="email">Enter Email:</label>
                <input type="email" id='email' placeholder='Enter email:' name='email' onChange={handleChange} /> <br /><br />

                <label htmlFor="phNum">Enter Ph Number:</label>
                <input type="tel" id='phNum' placeholder='Enter phNum:' name='phNum' onChange={handleChange} /> <br /><br />

                <label htmlFor="age">Enter Age:</label>
                <input type="number" id='age' placeholder='Enter age:' name='age' onChange={handleChange} /> <br /><br />

                <label htmlFor="gemder">Select Gender:</label>
                <input type="radio" name="gender" id="gender" onChange={handleChange} value="Male" />Male
                <input type="radio" name="gender" id="gender" onChange={handleChange} value="Female" />Female
                <input type="radio" name="gender" id="gender" onChange={handleChange} value="Others" />Others


                <br /><br />
                <button>Submit</button>
                <button>Reset</button>


            </fieldset>
            <h2>User Details</h2>
            <h3>{displayData.username}</h3>
            <h3>{displayData.password}</h3>
            <h3>{displayData.email}</h3>
            <h3>{displayData.phNum}</h3>
            <h3>{displayData.age}</h3>
            <h3>{displayData.gender}</h3>


        </form>
    )
}

export default Register