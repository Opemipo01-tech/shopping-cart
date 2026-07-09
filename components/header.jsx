import "./header.css"

function Header(){
    return(
  <>
  <header>
    <div>
        <h1 className="storeName">FakeMart</h1>
        </div>
    <nav className="navLinks">
        <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>Cart</li>
        </ul>
    </nav>
  </header>
  </>
    )
}

export default Header