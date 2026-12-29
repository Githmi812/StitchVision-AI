
import Navbar from '../components/Navbar'

function FindTailors() {
  const tailors = [
    {
      name: 'Elegant Stitch Studio',
      specialty: 'Bridal & Traditional Wear',
      location: 'Colombo',
      rating: '4.9',
      icon: '👗',
    },
    {
      name: 'Fashion Needle',
      specialty: 'Frocks & Modern Dresses',
      location: 'Kandy',
      rating: '4.8',
      icon: '🧵',
    },
    {
      name: 'Style Craft Tailors',
      specialty: 'Blouses & Custom Designs',
      location: 'Anuradhapura',
      rating: '4.7',
      icon: '✂️',
    },
  ]

  return (
    <div className="tailors-page">

      {/* Navigation Bar */}
      <Navbar />

      {/* Tailors Content */}
      <section className="tailors-content">
        <p className="section-label">FIND YOUR PERFECT TAILOR</p>

        <h1>Discover Skilled Tailors</h1>

        <p>
          Connect with talented tailors and bring your
          favourite fashion designs to life.
        </p>

        <div className="tailor-grid">
          {tailors.map((tailor, index) => (
            <div className="tailor-card" key={index}>

              <div className="tailor-icon">
                {tailor.icon}
              </div>

              <h2>{tailor.name}</h2>

              <p>{tailor.specialty}</p>

              <div className="tailor-details">
                <span>📍 {tailor.location}</span>
                <span>⭐ {tailor.rating}</span>
              </div>

              <button className="tailor-button">
                View Profile →
              </button>

            </div>
          ))}
        </div>

      </section>
    </div>
  )
}

export default FindTailors
