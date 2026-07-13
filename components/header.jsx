import { NavLink } from "react-router";
import "./header.css"

function Header({cartCount}){

    return(
  <>
  <header>
    <div>
        <h1 className="storeName">FakeMart</h1>
        </div>
    <nav className="navLinks">
        <ul>
            <NavLink to="/" className={({ isActive }) =>isActive ? "listLinks active" : "listLinks"}> Home </NavLink>
            <NavLink to="/shop" className={({ isActive }) =>isActive ? "listLinks active" : "listLinks"}> Shop </NavLink>
            <NavLink to="/cart" className={({ isActive }) =>isActive ? "listLinks active" : "listLinks"}> Cart({cartCount}) </NavLink>
        </ul>
    </nav>
  </header>

  </>
    )
}

export default Header