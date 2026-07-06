import React, { useState } from 'react'

const Application = () => {

    let [userData, setuserData] = useState({
        username: "",
        email: "",
        password: "",
        phNum: "",
        age: "",
        dob: "",
        gender: "",
        address: "",
    })

    let handleChange = (e) => {
        setuserData({ ...userData, [e.target.name]: e.target.value })
    }

    let hanleSubmit = (e) => {
        e.preventDefault();
        console.log(userData)
    }
    return (
        <div>
            <form onSubmit={hanleSubmit}>
                <fieldset>
                    <legend>Application Form</legend>
                    <label htmlFor="un">Enter username:</label>
                    <input type="text" id='un' name='username' placeholder='Enter Username' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="email">Enter Email:</label>
                    <input type="email" id='email' name='email' placeholder='Enter Email' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="pwd">Enter password:</label>
                    <input type="password" id='pwd' name='password' placeholder='Enter Password' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="phNum">Enter Phone Number:</label>
                    <input type="tel" id='phNum' name='phNum' placeholder='Enter Ph Number' minLength={10} maxLength={10} onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="age">Enter Age:</label>
                    <input type="number" id='age' name='age' placeholder='Enter Age' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="dob">Enter Date Of Birth:</label>
                    <input type="date" id='dob' name='dob' placeholder='Enter DOB' onChange={handleChange} />
                    <br /><br />
                    <label htmlFor="gender">Select Gender</label>
                    <input type="radio" id='gender' name='gender' value="male" onChange={handleChange} />Male
                    <input type="radio" id='gender' name='gender' value="female" onChange={handleChange} />Female
                    <input type="radio" id='gender' name='gender' value="other" onChange={handleChange} />Others
                    <br /><br />
                    <label htmlFor="address">Enter Address</label>
                    <textarea name="address" onChange={handleChange} id="address" ></textarea>
                    <br /><br />
                    <button type='submit'>Submit</button>
                    <button type='reset'>Reset</button>
                </fieldset>
            </form>
        </div>
    )
}

export default Application