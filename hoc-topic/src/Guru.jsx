import React, { useState } from 'react'
import Common from './HOC'

const Guru = (props) => {
 
  return (
    <div>
      <h1>Guru has ₹{props.money}</h1>
      <button onClick={props.handleMoney}>Increase Money</button>
    </div>
  )
}

export default Common(Guru)