
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="logo">
          StitchVision<span>AI</span>
        </Link>

        <h1>Welcome Back!</h1>

        <p className="auth-description">
          Login to continue your personalized fashion journey.
        </p>

        <form className="auth-form">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="primary-btn">
            Login →
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          {' '}
          <Link to="/register">Create Account</Link>
        </p>

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
