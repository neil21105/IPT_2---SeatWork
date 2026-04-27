import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Locations from './pages/Locations'
import Order from './pages/Order'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/order" element={<Order />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
