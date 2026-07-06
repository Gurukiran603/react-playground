import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbarComponent">
        <aside className="logo">
            <img src="https://static.vecteezy.com/ti/vecteur-libre/p1/26813100-facile-geometrique-style-lion-tete-logo-symbole-vecteur-modele-vectoriel.jpg" alt="" />
        </aside>
        <aside className="menu">
            <NavLink to="/">Home Page</NavLink>
            <NavLink to="/employee">Employee</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
        </aside>
    </nav>
  )
}

export default Navbar