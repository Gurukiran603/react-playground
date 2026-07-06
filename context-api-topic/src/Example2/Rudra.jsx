import React, { useContext } from 'react'
import CourseContext from './courseCountex'

const Rudra = () => {

    let courses=useContext(CourseContext)
    console.log(courses.pythonCourse)
  return (
    <div>
        <h1>My name is Rudra</h1>
        <ul>
            {
                courses.pythonCourse.map((skill)=>{
                    return(
                        <li>{skill}</li>
                    )
                })
            }
        </ul>
    </div>
  )
}

export default Rudra