import React from 'react'

const Task1 = () => {
    let principalAmount = 5
    50000;
    let timeDuration = 3;
    let rateOfInterest = 10;

    let simpleInterest = (principalAmount * rateOfInterest * timeDuration) / 100

    console.log(simpleInterest)
    return (
        <div>
            <h1>Principal Amount:₹{principalAmount}</h1>
            <h1>Rate of Interst :{rateOfInterest}%</h1>
            <h1>Time Duration :{timeDuration} years</h1>
            <h1>Simple Interst :₹{simpleInterest}</h1>

        </div>
    )
}

export default Task1