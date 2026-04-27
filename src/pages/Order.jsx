import { useState } from 'react'
import './Order.css'

function Order() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    items: [],
    deliveryType: 'pickup',
    address: '',
    specialRequests: ''
  })

  const menuItems = [
    { id: 1, name: 'Espresso', price: 2.50 },
    { id: 2, name: 'Cappuccino', price: 4.00 },
    { id: 3, name: 'Latte', price: 4.50 },
    { id: 4, name: 'Iced Coffee', price: 3.50 },
    { id: 5, name: 'Hot Chocolate', price: 3.50 },
    { id: 6, name: 'Smoothie', price: 5.00 }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleItemToggle = (itemId) => {
    setFormData((prev) => {
      const items = prev.items.includes(itemId)
        ? prev.items.filter((id) => id !== itemId)
        : [...prev.items, itemId]
      return { ...prev, items }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.items.length === 0) {
      alert('Please select at least one item!')
      return
    }
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields!')
      return
    }
    if (formData.deliveryType === 'delivery' && !formData.address) {
      alert('Please provide delivery address!')
      return
    }
    
    alert(`Order placed successfully!\n\nCustomer: ${formData.name}\nDelivery: ${formData.deliveryType}`)
    setFormData({
      name: '',
      email: '',
      phone: '',
      items: [],
      deliveryType: 'pickup',
      address: '',
      specialRequests: ''
    })
  }

  const selectedItems = menuItems.filter((item) => formData.items.includes(item.id))
  const total = selectedItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)

  return (
    <main className="order-page">
      <div className="container">
        <h1>🛒 Order Online</h1>

        <div className="order-container">
          <form onSubmit={handleSubmit} className="order-form">
            <section className="form-section">
              <h2>Customer Information</h2>
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </section>

            <section className="form-section">
              <h2>Select Items</h2>
              <div className="items-selection">
                {menuItems.map((item) => (
                  <label key={item.id} className="item-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.items.includes(item.id)}
                      onChange={() => handleItemToggle(item.id)}
                    />
                    <span>{item.name}</span>
                    <span className="price">${item.price.toFixed(2)}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="form-section">
              <h2>Delivery Type</h2>
              <div className="delivery-options">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="deliveryType"
                    value="pickup"
                    checked={formData.deliveryType === 'pickup'}
                    onChange={handleInputChange}
                  />
                  <span>Pickup at Store</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="deliveryType"
                    value="delivery"
                    checked={formData.deliveryType === 'delivery'}
                    onChange={handleInputChange}
                  />
                  <span>Delivery</span>
                </label>
              </div>

              {formData.deliveryType === 'delivery' && (
                <input
                  type="text"
                  name="address"
                  placeholder="Delivery Address *"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              )}
            </section>

            <section className="form-section">
              <h2>Special Requests</h2>
              <textarea
                name="specialRequests"
                placeholder="Any special requests? (Optional)"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows="4"
              ></textarea>
            </section>

            <button type="submit" className="btn-submit">
              Place Order
            </button>
          </form>

          <aside className="order-summary">
            <h2>Order Summary</h2>
            {selectedItems.length > 0 ? (
              <>
                <div className="summary-items">
                  {selectedItems.map((item) => (
                    <div key={item.id} className="summary-item">
                      <span>{item.name}</span>
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <strong>Total: </strong>
                  <strong className="total-price">${total}</strong>
                </div>
              </>
            ) : (
              <p className="empty-summary">No items selected yet</p>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Order
