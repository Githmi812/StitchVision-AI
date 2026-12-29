
import '../App.css'
import fashionModel from '../assets/fashion-model.png'
import Navbar from '../components/Navbar'

function Home() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">
            THE FUTURE OF PERSONALIZED FASHION
          </p>

          <h1>
            Your Body.
            <br />
            Your Style.
            <br />
            <span>Your Perfect Fit.</span>
          </h1>

          <p className="hero-description">
            Discover a new way to experience fashion.
            Create your personalized 3D avatar, explore
            beautiful clothing designs, and find your
            perfect fit with StitchVision AI.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Create Your Avatar <span>→</span>
            </button>

            <button className="secondary-btn">
              Explore Collections
            </button>
          </div>

          <p className="hero-note">
            ✨ Designed for every woman. Made for your style.
          </p>
        </div>

        <div className="hero-image">
          <img
            src={fashionModel}
            alt="StitchVision AI Fashion Model"
          />
          <div className="image-label">
            <span>✦</span> Fashion Made Personal
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories" id="categories">
        <div className="categories-heading">
          <p className="section-label">EXPLORE YOUR STYLE</p>
          <h2>Discover Your Fashion World</h2>
          <p className="section-description">
            From timeless traditional wear to modern fashion,
            discover styles that express your personality.
          </p>
        </div>

        <div className="category-grid">

          <div className="category-card">
            <div className="category-icon">👗</div>
            <div className="category-info">
              <h3>Frocks & Dresses</h3>
              <p>Elegant styles for every occasion.</p>
              <span className="category-link">
                Explore Collection →
              </span>
            </div>
          </div>

          <div className="category-card">
            <div className="category-icon">🌸</div>
            <div className="category-info">
              <h3>Blouses</h3>
              <p>Create beautiful personalized blouse designs.</p>
              <span className="category-link">
                Explore Collection →
              </span>
            </div>
          </div>

          <div className="category-card">
            <div className="category-icon">👖</div>
            <div className="category-info">
              <h3>Trousers & Skirts</h3>
              <p>Modern styles designed around your fit.</p>
              <span className="category-link">
                Explore Collection →
              </span>
            </div>
          </div>

          <div className="category-card">
            <div className="category-icon">🥻</div>
            <div className="category-info">
              <h3>Traditional Wear</h3>
              <p>Celebrate beautiful traditional fashion.</p>
              <span className="category-link">
                Explore Collection →
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <p className="section-label">WHY STITCHVISION AI?</p>
        <h2>Fashion Designed Around You</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>👩</span>
            <h3>Personalized 3D Avatar</h3>
            <p>
              Create your own realistic female avatar using your measurements.
            </p>
          </div>

          <div className="feature-card">
            <span>✨</span>
            <h3>Virtual Try-On</h3>
            <p>
              Preview clothing designs on your 3D avatar before stitching.
            </p>
          </div>

          <div className="feature-card">
            <span>🤖</span>
            <h3>AI Recommendations</h3>
            <p>
              Discover colours and styles based on your preferences.
            </p>
          </div>

          <div className="feature-card">
            <span>🧵</span>
            <h3>Connect with Tailors</h3>
            <p>
              Explore tailors and bring your favourite designs to life.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="about-content">
          <p className="section-label">YOUR STYLE, YOUR CHOICE</p>

          <h2>
            Imagine It.
            <span> Try It. Stitch It.</span>
          </h2>

          <p className="about-description">
            StitchVision AI brings personalized fashion,
            virtual fitting and professional tailoring
            together in one platform. Create your unique
            style, preview your designs and connect with
            talented tailors.
          </p>

          <div className="about-highlights">
            <div>
              <span>✦</span>
              Personalized Designs
            </div>

            <div>
              <span>✦</span>
              Virtual Fashion Experience
            </div>

            <div>
              <span>✦</span>
              Professional Tailoring
            </div>
          </div>

          <button className="primary-btn">
            Start Your Fashion Journey →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">

          <div className="footer-brand">
            <a href="#home" className="logo">
              StitchVision<span>AI</span>
            </a>

            <p>
              Your Body. Your Style. Your Perfect Fit.
            </p>

            <p className="footer-description">
              Discover personalized fashion and bring
              your dream designs to life.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#categories">Collections</a>
            <a href="#features">Features</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-contact">
            <h3>Explore StitchVision</h3>
            <p>Personalized Fashion</p>
            <p>Virtual Try-On</p>
            <p>Find Your Perfect Fit</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 StitchVision AI. All rights reserved.</p>
          <p>Made with ♥ for every woman.</p>
        </div>
      </footer>

    </div>
  )
}

export default Home
