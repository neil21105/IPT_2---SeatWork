import { Link } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-brand">
          <Link to="/">☕ Coffee Shop</Link>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/locations">Locations</Link>
          </li>
          <li>
            <Link to="/order">Order Online</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
