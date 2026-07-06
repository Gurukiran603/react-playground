// import React from 'react'

// const ComponentB = (props) => {
//     console.log(props)
//   return (
//     <div>
//         <h1>ComponentB</h1>
//         <h2>{props.username}</h2>
//         <h2>{props.age}</h2>
//         <h2>{props.address}</h2>
//     </div>
//   )
// }

// export default ComponentB



import React from 'react'

const ComponentB = (props) => {
    console.log(props.emp)
    let {empId,empName,empPh,empAddress,skills}=props.emp
  return (
    <div>
        <h1>ComponentB</h1>
        <h2>{empName}</h2>
        <h2>{empAddress}</h2>
        <p>
            {skills.map((item)=>{
                console.log(item)
                return(
                    <p>{item}</p>
                )
            })}
        </p>

    </div>
  )
}

export default ComponentB