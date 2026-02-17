import { Link } from 'react-router-dom'
import '../styles/Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">📚</span>
            <h3>Tech Duolingo</h3>
          </div>
          <p className="footer-description">
            Master technical concepts through interactive learning and MCQ challenges. Build your knowledge, one question at a time.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon" title="Twitter">
              <span>𝕏</span>
            </a>
            <a href="#" className="social-icon" title="LinkedIn">
              <span>💼</span>
            </a>
            <a href="#" className="social-icon" title="GitHub">
              <span>💻</span>
            </a>
            <a href="#" className="social-icon" title="Discord">
              <span>💬</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/game">Play Game</Link></li>
            <li><Link to="/profile">My Progress</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Learning Paths */}
        <div className="footer-section">
          <h4 className="footer-title">Learning Paths</h4>
          <ul className="footer-links">
            <li><Link to="/learning-path/backend">Backend Development</Link></li>
            <li><Link to="/learning-path/devops">DevOps Engineering</Link></li>
            <li><Link to="/learning-path/frontend">Full Stack Development</Link></li>
            <li><Link to="/learning-path/authentication">Authentication & Security</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-section">
          <h4 className="footer-title">Resources</h4>
          <ul className="footer-links">
            <li><a href="#docs">Documentation</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-section">
          <h4 className="footer-title">Legal</h4>
          <ul className="footer-links">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#cookies">Cookie Policy</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            &copy; {currentYear} Tech Duolingo. All rights reserved. | Crafted with ❤️ for developers
          </p>
          <div className="footer-badges">
            <span className="badge">Made with React</span>
            <span className="badge">Powered by FastAPI</span>
            <span className="badge">Secure & Fast</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
