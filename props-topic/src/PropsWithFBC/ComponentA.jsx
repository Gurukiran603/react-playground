// import React from 'react'
// import ComponentB from './ComponentB'

// const ComponentA = () => {
//   return (
//     <div>
//         <h1>Component A</h1>
//         <ComponentB username="prajwal" age={25} address="Mysore"/>
//     </div>
//   )
// }

// export default ComponentA




import React from 'react'
import ComponentB from './ComponentB'

const ComponentA = () => {
    let emp = {
        empId: 101,
        empName: "Ajith",
        empAddress: "Mysore",
        empPh: 987456321,
        empDesignation: "Developer",
        skills: ["HTML", "CSS", "Javascript", "Java", "SQL", "React JS"]
    }
    return (
        <div>
            <h1>ComponentA</h1>
            <ComponentB  emp={emp}/>
        </div>
    )
}

export default ComponentA