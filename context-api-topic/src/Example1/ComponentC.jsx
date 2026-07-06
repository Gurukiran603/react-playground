// import React from 'react'
// import ComponentE from './ComponentE'

// const ComponentC = (props) => {
//     console.log(props)
//   return (
//     <div>
//         <h1>ComponentC</h1>
//         <h2>My name is {props.username} comp C</h2>
//         <ComponentE username={props.username}/>
//     </div>
//   )
// }

// export default ComponentC




import React from 'react'
import ComponentE from './ComponentE'

const ComponentC = () => {
  return (
    <div>
        <h1>Component C</h1>
        <ComponentE/>
    </div>
  )
}

export default ComponentC