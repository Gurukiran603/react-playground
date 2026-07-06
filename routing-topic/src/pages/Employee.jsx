import React from 'react'

const Employee = () => {
    const employees = [
        {
            id: 1,
            name: "Rahul",
            department: "IT",
            salary: 65000,
            designation: "Frontend Developer",
            image: "https://t4.ftcdn.net/jpg/09/59/21/77/360_F_959217710_7tXOGV30gaUOjgGuMvnFzAwZhOOXbgvd.jpg"
        },
        {
            id: 2,
            name: "Priya",
            department: "HR",
            salary: 45000,
            designation: "HR Executive",
            image: "https://t4.ftcdn.net/jpg/11/57/72/95/360_F_1157729568_bzWI9dV4PoA1URwoIwgqeXO50BhQ3kfR.jpg"
        },
        {
            id: 3,
            name: "Arjun",
            department: "Finance",
            salary: 55000,
            designation: "Accountant",
            image: "https://t4.ftcdn.net/jpg/09/59/21/77/360_F_959217710_7tXOGV30gaUOjgGuMvnFzAwZhOOXbgvd.jpg"
        },
        {
            id: 4,
            name: "Sneha",
            department: "Marketing",
            salary: 40000,
            designation: "Marketing Executive",
            image: "https://t4.ftcdn.net/jpg/11/57/72/95/360_F_1157729568_bzWI9dV4PoA1URwoIwgqeXO50BhQ3kfR.jpg"
        },
        {
            id: 5,
            name: "Kiran",
            department: "IT",
            salary: 75000,
            designation: "Backend Developer",
            image: "https://t4.ftcdn.net/jpg/09/59/21/77/360_F_959217710_7tXOGV30gaUOjgGuMvnFzAwZhOOXbgvd.jpg"
        }
    ];

    return (
        <section className="mainContainer">
            {
                employees.map((emp)=>{
                    console.log(emp)
                    return(
                        <aside className="card">
                            <img src={emp.image} alt="" />
                            <h2>{emp.name}</h2>
                            <h3>{emp.department}</h3>
                            <h3>{emp.designation}</h3>
                            <h3>₹ {emp.salary}</h3>
                        </aside>
                    )
                })
            }
        </section>
    )
}

export default Employee