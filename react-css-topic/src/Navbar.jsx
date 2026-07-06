import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbarContainer">
        <aside className="logoBlock">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ5ZPLM5sLbuqmgp2IegHDDp56ViosUjN9lw&s" alt="" />
        </aside>
        <aside className="menuBlock">
            <ul>
                <li><a href="#">Home Page</a></li>
                <li><a href="#">Employee </a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">About INC</a></li>
                <li><a href="#">Login</a></li>
                <li><a href="#">Register</a></li>

            </ul>
        </aside>
    </nav>
  )
}

export default Navbar