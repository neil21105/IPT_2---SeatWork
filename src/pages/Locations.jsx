import './Locations.css'

function Locations() {
  const locations = [
    {
      id: 1,
      name: 'Downtown Branch',
      address: '123 Main Street, City Center',
      phone: '(555) 123-4567',
      hours: 'Mon-Fri: 7am - 7pm, Sat-Sun: 9am - 6pm'
    },
    {
      id: 2,
      name: 'Mall Location',
      address: '456 Shopping Mall, Plaza Road',
      phone: '(555) 234-5678',
      hours: 'Mon-Sun: 10am - 9pm'
    },
    {
      id: 3,
      name: 'Airport Branch',
      address: '789 Terminal Road, Airport',
      phone: '(555) 345-6789',
      hours: 'Mon-Sun: 6am - 10pm'
    },
    {
      id: 4,
      name: 'Riverside Location',
      address: '321 River Street, Park District',
      phone: '(555) 456-7890',
      hours: 'Mon-Fri: 8am - 6pm, Sat-Sun: 10am - 5pm'
    }
  ]

  return (
    <main className="locations-page">
      <div className="container">
        <h1>📍 Our Locations</h1>
        <p className="locations-intro">Visit us at any of our branches</p>

        <div className="locations-grid">
          {locations.map((location) => (
            <div key={location.id} className="location-card">
              <h2>{location.name}</h2>
              <p className="address">
                <strong>📍 Address:</strong> {location.address}
              </p>
              <p className="phone">
                <strong>📞 Phone:</strong> {location.phone}
              </p>
              <p className="hours">
                <strong>🕐 Hours:</strong> {location.hours}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Locations
