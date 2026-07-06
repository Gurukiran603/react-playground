import React, { useState } from 'react'
import Common from './HOC'

const Prithvi = (props) => {
 
  return (
    <div>
      <h1>Prithvi has ₹{props.money}</h1>
      <button onClick={props.handleMoney}>Increase Money</button>
    </div>
  )
}

export default Common(Prithvi)