import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="navbarComp">
            <aside className="logo">
                <img src="" alt="" />
            </aside>
            <aside className="menu">
                <NavLink to='/'>Home Page</NavLink>
                <NavLink to='/emp'>Employee</NavLink>
                <NavLink to='/products'>Products</NavLink>
                <NavLink to='/login'>Login</NavLink>
                <NavLink to='/register'>Register</NavLink>
            </aside>
        </nav>
    )
}

export default Navbar