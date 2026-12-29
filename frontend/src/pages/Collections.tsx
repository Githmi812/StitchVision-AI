
import Navbar from '../components/Navbar'

function Collections() {
  return (
    <div className="collections-page">

      {/* Navigation Bar */}
      <Navbar />

      {/* Collections Content */}
      <section className="collections-content">
        <p className="section-label">EXPLORE YOUR STYLE</p>

        <h1>Our Fashion Collections</h1>

        <p>
          Discover beautiful clothing styles designed
          around your body, personality and preferences.
        </p>

        <div className="collection-grid">

          <div className="collection-card">
            <span>👗</span>
            <h2>Frocks & Dresses</h2>
            <p>Elegant dresses for every occasion.</p>
          </div>

          <div className="collection-card">
            <span>🌸</span>
            <h2>Blouses</h2>
            <p>Create your own personalized blouse designs.</p>
          </div>

          <div className="collection-card">
            <span>👖</span>
            <h2>Trousers & Skirts</h2>
            <p>Modern styles designed around your fit.</p>
          </div>

          <div className="collection-card">
            <span>🥻</span>
            <h2>Traditional Wear</h2>
            <p>Explore beautiful traditional fashion.</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Collections
