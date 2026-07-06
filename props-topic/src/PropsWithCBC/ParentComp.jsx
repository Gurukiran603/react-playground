// import React, { Component } from 'react'
// import ChildComp from './ChildComp';

// export default class ParentComp extends Component {
//     render() {
//         let user = "Ajith";
//         let age=25

//         return (
//             <div>
//                 <h1>Iam a Parent Component</h1>
//                 <h2>My name is {user}</h2>
//                 <ChildComp user={user} age={age}/>
//             </div>
//         )
//     }
// }

//? Passing a data
// import React, { Component } from 'react'
// import Child1 from './Child1'

// export default class ParentComp extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Parent Component</h1>
//         <Child1 username="prajwal" age={25}/>
//       </div>
//     )
//   }
// }

//? Passing an Object and array
import React, { Component } from 'react'
import Child1 from './Child1'

export default class ParentComp extends Component {
    render() {
        let emp = {
            empId:101,
            empName:"Ajith",
            empAddress:"Mysore",
            empPh:987456321,
            empDesignation:"Developer",
            skills:["HTML","CSS","Javascript","Java","SQL","React JS"]
        }
        return (

            <div>
                <h1>Parent</h1>
                <Child1 emp={emp} />
            </div>
        )
    }
}

//? Passing an array

//! Props with FBC

//? Passing a data
//? Passing an Object
//? Passing an array