// import React from 'react'

// const ComponentF = (props) => {
//     console.log(props)
//   return (
//     <div>
//         <h1>ComponentF</h1>
//         <h2>My name is {props.username} comp F</h2>
//     </div>
//   )
// }

// export default ComponentF


import React, { useContext } from 'react'
import UserCOntext from './userContext'

const ComponentF = () => {

    let userDetails=useContext(UserCOntext);
    console.log(userDetails)

  return (
    <div>
        <h1>ComponentF</h1>
        <h2>My name is {userDetails.user}</h2>
        <h2>My age is {userDetails.age}</h2>
        <h2>My address is {userDetails.address}</h2>

    </div>
  )
}

export default ComponentF