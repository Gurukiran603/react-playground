import React from 'react'
import Java from './Java'
import Python from './Python'
import CourseContext from './courseCountex'

const QSP = () => {
    let courses = {
        javaCourse: ["Java", "SQL", "WEB", "React JS", "J2EE"],
        pythonCourse: ["Python", "SQL", "WEB", "React JS", "DJango"]
    }
    return (
        <div>

            <CourseContext.Provider value={courses}>
                <Java />
                <Python />
            </CourseContext.Provider>

        </div>
    )
}

export default QSP