import React, { Component } from 'react'

export default class CounterApp extends Component {
    state = {
        count: 0
    }
    hanldeIncrement = () => {
        this.setState({ count: this.state.count + 1 })
    }
    handleDecrement=()=>{
        this.setState({count:this.state.count-1})
    }
    handleReset=()=>{
        this.setState({count:0})
    }
    render() {
        return (
            <div>
                <h1>Count: {this.state.count}</h1>
                <button onClick={this.hanldeIncrement}>Increment</button>
                <button onClick={this.handleDecrement}>Decrement</button>
                <button onClick={this.handleReset}>Reset</button>
            </div>
        )
    }
}
