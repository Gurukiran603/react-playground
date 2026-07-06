// import React, { Component } from 'react'

// class Example1 extends Component {
//     render() {
//         this.state = {
//             username: "prajwal",
//             age: 25,
//             address: "Mysore"
//         }
//         return (
//             <div>
//                 <h1>{this.state.username}</h1>
//                 <p>{this.state.age}</p>
//                 <p>{this.state.address}</p>
//             </div>
//         )
//     }
// }

// export default Example1;




// import React, { Component } from 'react'

// export default class Example1 extends Component {
//     render() {

//         this.state = {
//             student1: {
//                 stdName: "Ajith",
//                 stdAge: 22,
//                 stdAddress: "Ajith Palace",
//                 skills:["HTML","CSS","JS","React JS","Java"]
//             },
//             student2: {
//                 stdName: "Dishanth",
//                 stdAge: 22,
//                 stdAddress: "Dishanth Palace",
//                 skills:["HTML","CSS","JS","React JS","Java"]

//             }
//         }
//         return (
//             <div>
//                 <h1>Student 1 Details</h1>
//                 <h2>{this.state.student1.stdName}</h2>
//                 <h2>{this.state.student1.stdAge}</h2>
//                 <h2>{this.state.student1.stdAddress}</h2>
//                 <p>
//                     {this.state.student1.skills.map((item)=>{
//                         console.log(item)
//                         return(
//                             <p>{item}</p>
//                         )
//                     })}
//                 </p>
//                 <hr />
//                 <h1>Student 2 Details</h1>
//                 <h2>{this.state.student2.stdName}</h2>
//                 <h2>{this.state.student2.stdAge}</h2>
//                 <h2>{this.state.student2.stdAddress}</h2>
//                 <p>
//                     {this.state.student2.skills.map((item)=>{
//                         console.log(item)
//                         return(
//                             <p>{item}</p>
//                         )
//                     })}
//                 </p>

//             </div>
//         )
//     }
// }




import React, { Component } from 'react'

export default class Example1 extends Component {
    render() {
        this.state = {
            username: "Ajith"
        }
        handleUsername = () => {
            this.setState({ username: "Dishanth" });
        }
        return (
            <div>
                <h1>My name is {this.state.username}</h1>
                <button onClick={this.handleUsername}>Change Username</button>
            </div>
        )
    }
}
