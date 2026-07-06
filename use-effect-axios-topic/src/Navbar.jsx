import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className="navbar">
            <aside className="logo">
                <img src="https://static.vecteezy.com/system/resources/thumbnails/023/654/784/small/golden-logo-template-free-png.png" alt="logo" />
            </aside>
            <aside className="menu">
                <NavLink to='/'>Home Page</NavLink>
                <NavLink to='/gitusers'>Git Users</NavLink>
                <NavLink to='/products'>Products</NavLink>
                <NavLink to='/users'>Users</NavLink>
                <NavLink to='/login'>Login</NavLink>
                <NavLink to='/register'>Register</NavLink>


            </aside>
        </nav>
    )
}

export default Navbar