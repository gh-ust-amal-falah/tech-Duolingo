import { Link } from 'react-router-dom'
import '../styles/Navigation.css'

function Navigation({ user, userRole, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
         <img src="/logo.png" alt="Tech Duolingo Logo" className="logo-image" />
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          {user && (
            <>
              <li className="nav-item">
                <Link to="/game" className="nav-link">Play Game</Link>
              </li>
              <li className="nav-item">
                <Link to="/profile" className="nav-link">My Progress</Link>
              </li>
              {userRole === 'admin' && (
                <li className="nav-item">
                  <Link to="/admin" className="nav-link admin">Admin Panel</Link>
                </li>
              )}
            </>
          )}
        </ul>

        <div className="nav-auth">
          {user ? (
            <button onClick={onLogout} className="btn btn-logout">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-login">Login</Link>
              <Link to="/signup" className="btn btn-signup">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
