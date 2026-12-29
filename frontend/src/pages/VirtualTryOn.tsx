
import Navbar from '../components/Navbar'

function VirtualTryOn() {
  return (
    <div className="virtual-page">

      {/* Navigation Bar */}
      <Navbar />

      {/* Virtual Try-On Content */}
      <section className="virtual-content">
        <p className="section-label">
          YOUR PERSONAL FASHION STUDIO
        </p>

        <h1>Virtual Try-On</h1>

        <p>
          Create your personalized 3D avatar and explore
          clothing designs made just for you.
        </p>

        <div className="virtual-card">

          <div className="avatar-placeholder">
            <span>👩🏻</span>
            <p>Your 3D Avatar</p>
          </div>

          <div className="avatar-info">
            <h2>Your Fashion Journey Starts Here</h2>

            <p>
              Create a personalized avatar using your
              body measurements.
            </p>

            <button className="primary-btn">
              Create Your Avatar →
            </button>

            <p className="coming-soon">
              Personalized 3D experience coming soon.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default VirtualTryOn
