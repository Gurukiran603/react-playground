// import React from 'react'
// import ComponentF from './ComponentF'

// const ComponentE = (props) => {
//     console.log(props)
//   return (
//     <div>
//         <h1>ComponentE</h1>
//         <h2>My name is {props.username} comp E</h2>
//         <ComponentF username={props.username}/>
//     </div>
//   )
// }

// export default ComponentE



import React, { useContext } from 'react'
import ComponentF from './ComponentF'
import UserCOntext from './userContext'

const ComponentE = () => {

    let userDeatils=useContext(UserCOntext)
    console.log(userDeatils)   //optional 
  return (
    <div>
        <h1>ComponentE</h1>
        <ComponentF/>
    </div>
  )
}

export default ComponentE