import axios from 'axios'
import React, { useEffect, useState } from 'react'

const GitUsers = () => {
    let [content, setContent] = useState([])

    useEffect(() => {
        axios.get('https://api.github.com/users')
            .then((res) => {
                console.log(res.data)
                setContent(res.data)
                data.map((user) => {
                    console.log(user)
                })
            })
    }, [])
    console.log(content, "Final Data")

    return (
        <div>
            {
                content.map((item) => {
                    console.log(item)
                    return (
                        <div>

                            <h2>{item.login}</h2>
                            <img src={item.avatar_url} height={100} width={100} alt="" />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default GitUsers