import React, { useState } from 'react'
import HOC from './HOC'

const CLickEvent = (props) => {
    return (
        <div>
            <h1 onClick={props.hanldeCount}>Clicked {props.count} Times</h1>
        </div>
    )
}

export default HOC(CLickEvent)