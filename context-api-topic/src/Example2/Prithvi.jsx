import React, { useContext } from 'react'
import CourseContext from './courseCountex'

const Prithvi = () => {
    let courses=useContext(CourseContext)
    console.log(courses.javaCourse)
  return (
    <div>
        <h1>My name is Prithvi</h1>
        <ol>
            {
                courses.javaCourse.map((skill)=>{
                    return(
                        <li>{skill}</li>
                    )
                })
            }
        </ol>
    </div>
    
  )
}

export default Prithvi