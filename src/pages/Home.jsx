import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <main className="home-page">
      <div className="hero">
        <h1>Welcome to Our Coffee Shop</h1>
        <p>Discover our finest selection of coffee and beverages</p>
      </div>

      <section className="features">
        <div className="feature-card">
          <h2>☕ Fresh Coffee</h2>
          <p>Explore our menu of premium coffee drinks</p>
          <Link to="/menu" className="btn btn-primary">
            View Menu
          </Link>
        </div>

        <div className="feature-card">
          <h2>📍 Find Us</h2>
          <p>Visit one of our locations near you</p>
          <Link to="/locations" className="btn btn-primary">
            Find Locations
          </Link>
        </div>

        <div className="feature-card">
          <h2>🛒 Order Online</h2>
          <p>Place your order for pickup or delivery</p>
          <Link to="/order" className="btn btn-primary">
            Order Now
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home
