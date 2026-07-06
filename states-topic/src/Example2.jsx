// import React, { Component } from 'react'

// export default class Example2 extends Component {
//     // constructor() {
//     //     super();
//     //     this.state = {
//     //         username: "ajith"
//     //     }
//     // }
//     state = {
//         username: "pavan"
//     }
//     handleUsername = () => {
//         this.setState({ username: "Dishanth" })
//     }
//     render() {
//         return (
//             <div>
//                 <h1>My name is {this.state.username}</h1>
//                 <button onClick={this.handleUsername}>Change Data</button>
//             </div>
//         )
//     }
// }



import React, { Component } from 'react'

export default class Example2 extends Component {
    state = {
        student1: {
            stdName: "Ajith",
            stdAge: 22,
            stdAddress: "Ajith Palace",
            skills: ["HTML", "CSS", "JS", "React JS", "Java"]
        },
        student2: {
            stdName: "Dishanth",
            stdAge: 22,
            stdAddress: "Dishanth Palace",
            skills: ["HTML", "CSS", "JS", "React JS", "Java"]

        }
    }
    handleStd1 = () => {
        this.setState({
            student1: {
                stdName: "Pritvi",
                stdAge: 23,
                stdAddress: "Pritvi Palace",
            }
        })
    }
     handleStd2 = () => {
        this.setState({
            student2: {
                stdName: "Guru",
                stdAge: 23,
                stdAddress: "Guru Palace",
            }
        })
    }
    render() {
        return (
            <div>
                <h1>Stduent 1 Details</h1>
                <h3>{this.state.student1.stdName}</h3>
                <h3>{this.state.student1.stdAge}</h3>
                <h3>{this.state.student1.stdAddress}</h3>
                <button onClick={this.handleStd1}>Change Std 1 Details</button>

                <h1>Stduent 2 Details</h1>
                <h3>{this.state.student2.stdName}</h3>
                <h3>{this.state.student2.stdAge}</h3>
                <h3>{this.state.student2.stdAddress}</h3>
                <button onClick={this.handleStd2}>Change Std 2 Details</button>

            </div>
        )
    }
}
