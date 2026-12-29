
import { Link } from 'react-router-dom'

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="logo">
          StitchVision<span>AI</span>
        </Link>

        <h1>Create Your Account</h1>

        <p className="auth-description">
          Join StitchVision AI and discover your personal style.
        </p>

        <form className="auth-form">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            required
          />

          <button type="submit" className="primary-btn">
            Create Account →
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?
          {' '}
          <Link to="/login">Login</Link>
        </p>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Register
