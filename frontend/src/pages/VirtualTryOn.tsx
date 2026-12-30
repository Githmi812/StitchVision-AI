
import Navbar from '../components/Navbar'
import Avatar3D from '../components/Avatar3D'

function VirtualTryOn() {
  return (
    <div className="virtual-page">
      <Navbar />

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
            <Avatar3D />
          </div>

          <div className="avatar-info">
            <h2>Your 3D Avatar</h2>

            <p>
              Explore your personalized 3D avatar.
              Rotate and zoom to view your avatar
              from different angles.
            </p>

            <p className="coming-soon">
              Your personalized fashion experience starts here.
            </p>
          </div>

        </div>
      </section>
    </div>
  )
}

export default VirtualTryOn
