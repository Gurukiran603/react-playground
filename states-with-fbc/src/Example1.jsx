import React, { useState } from 'react'

const Example1 = () => {
    let [username, setUsername] = useState("Ajith")
    let [age, setAge] = useState(22)
    let [address, setAddress] = useState("Ajith Palace")

    // let handleUsername=()=>{
    //     setUsername("Dishanth")
    // }
    // let handleAge=()=>{
    //     setAge(23)
    // }

    let handleData=()=>{
        setUsername("Dishanth");
        setAge(23)
        setAddress("Dishanth Palace")
    }
    return (
        <div>
            <h1>My name is {username}</h1>
            <h2>Iam {age} years old</h2>
            <h2>Iam from {address}</h2>

            <button onClick={handleData}>Change Data</button>
            {/* <button onClick={handleUsername}>Change Username</button>
            <button onClick={handleAge}>Change Age</button> */}
        </div>
    )
}

export default Example1