import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Employee = () => {
    let [employee, setEmployee] = useState([]);
    useEffect(() => {
        axios.get('https://api.escuelajs.co/api/v1/users')
        .then((res)=>{
            console.log(res.data);
            setEmployee(res.data)
        })
    }, [])
    return (
        <div>
            {
                employee.map((emp)=>{
                    return(
                        <div>
                            <img src={emp.avatar} height={150} width={150} alt="" />
                            <h2>{emp.name}</h2>
                            <h3>{emp.role}</h3>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Employee