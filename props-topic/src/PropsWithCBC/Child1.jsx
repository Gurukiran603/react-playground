// import React, { Component } from 'react'

// export default class Child1 extends Component {

//   render() {
//     console.log(this.props)
//     return (
//       <div>
//         <h1>Child Componnet</h1>
//         <h2>My name is {this.props.username}</h2>
//         <p>Iam {this.props.age} years old</p>
//       </div>
//     )
//   }
// }

//? Passing an Object and array

import React, { Component } from 'react'

export default class Child1 extends Component {
    render() {
        console.log(this.props.emp)
        let { empName, empAddress, empPh, empDesignation, empId, skills } = this.props.emp
        return (
            <div>
                <h1>Child</h1>
                <h2>Name:{empName}</h2>
                <h2>Address:{empAddress}</h2>
                <h2>Ph Num:{empPh}</h2>
                <h2>Designation:{empDesignation}</h2>
                <p>{
                    skills.map((item) => {
                        console.log(item)
                        return (
                            <p>{item}</p>
                        )
                    })
                }</p>


            </div>
        )
    }
}
