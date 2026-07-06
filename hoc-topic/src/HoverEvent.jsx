import React, { useState } from 'react'
import HOC from './HOC'

const HoverEvent = (props) => {
    let { count, handleCount } = props
    console.log(props)
    console.log(props.count)
    console.log(props.hanldeCount)

    return (
        <div>
            <h1 onMouseOver={props.hanldeCount}>Hovered {props.count} Times</h1>
        </div>
    )
}

export default HOC(HoverEvent)