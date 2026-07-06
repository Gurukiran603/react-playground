import React from 'react'

const Task2 = () => {
    let originalPrice = 15500;
    let discountPercentage = 15;
    let discountPrice = (originalPrice * discountPercentage) / 100;
    let finalPrice = originalPrice - discountPrice
    console.log(finalPrice)
    return (
        <div>
            <h1>Original Price ₹{originalPrice}</h1>
            <h2>Discoutount Percentage :{discountPercentage}%</h2>
            <h2>Final Price: ₹ {finalPrice}</h2>
        </div>
    )
}

export default Task2