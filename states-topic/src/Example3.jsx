import React, { Component } from 'react'

export default class Example3 extends Component {
    // constructor(){
    //     super();
    //     this.state={
    //         subject:"React JS"
    //     }
    // }
    state={
        sub:"React JS"
    }
    handleSub=()=>{
        this.setState({sub:"Angular JS"})
    }
  render() {
    return (
      <div>
        <h1>{this.state.sub}</h1>
        <button onClick={this.handleSub}>Change Subject</button>
      </div>
    )
  }
}
