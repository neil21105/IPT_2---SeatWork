import './Menu.css'

function Menu() {
  const menuItems = [
    {
      id: 1,
      category: 'Espresso Drinks',
      items: [
        { name: 'Espresso', price: '$2.50', description: 'Single or double shot' },
        { name: 'Americano', price: '$3.00', description: 'Espresso with hot water' },
        { name: 'Cappuccino', price: '$4.00', description: 'Espresso with steamed milk' },
        { name: 'Latte', price: '$4.50', description: 'Smooth and creamy' }
      ]
    },
    {
      id: 2,
      category: 'Cold Drinks',
      items: [
        { name: 'Iced Coffee', price: '$3.50', description: 'Cold brew with ice' },
        { name: 'Cold Brew', price: '$3.75', description: 'Smooth cold concentrate' },
        { name: 'Iced Latte', price: '$4.50', description: 'Iced espresso with milk' },
        { name: 'Frappuccino', price: '$5.00', description: 'Blended ice coffee' }
      ]
    },
    {
      id: 3,
      category: 'Other Beverages',
      items: [
        { name: 'Hot Chocolate', price: '$3.50', description: 'Rich and creamy' },
        { name: 'Tea', price: '$2.50', description: 'Assorted tea selection' },
        { name: 'Smoothie', price: '$5.00', description: 'Fresh fruit smoothie' },
        { name: 'Water', price: '$1.50', description: 'Bottled water' }
      ]
    }
  ]

  return (
    <main className="menu-page">
      <div className="container">
        <h1>☕ Our Menu</h1>
        <p className="menu-intro">Explore our selection of premium coffee and beverages</p>

        <div className="menu-categories">
          {menuItems.map((category) => (
            <section key={category.id} className="category">
              <h2>{category.category}</h2>
              <div className="items-grid">
                {category.items.map((item, index) => (
                  <div key={index} className="menu-item">
                    <h3>{item.name}</h3>
                    <p className="description">{item.description}</p>
                    <p className="price">{item.price}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Menu
