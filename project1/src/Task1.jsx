import React from 'react'

const Task1 = () => {
    let originalPrice=8500;
    let discountPercentage=15;
    let discountPrice=(originalPrice*discountPercentage)/100
    let finalPrice=originalPrice-discountPrice
    console.log(finalPrice)
  return (
    <div>Task1</div>
  )
}

export default Task1