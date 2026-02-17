import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { termsAPI } from '../utils/api'
import '../styles/Home.css'

export default function Home({ userRole, token }) {
  const [terms, setTerms] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTerms()
  }, [])

  const fetchTerms = async () => {
    try {
      const response = await termsAPI.getAll()
      setTerms(response.data || [])
    } catch (error) {
      console.error('Error fetching terms:', error)
      setTerms([
        {
          id: 1,
          name: 'Docker',
          definition: 'Docker is a containerization platform that packages applications and dependencies',
          category: 'DevOps',
          code_snippet: 'FROM python:3.9\nWORKDIR /app',
          real_world_example: 'Deploy applications consistently across dev and production'
        },
        {
          id: 2,
          name: 'JWT',
          definition: 'JSON Web Token is a compact token format for authentication',
          category: 'Authentication',
          code_snippet: 'token = jwt.encode({...}, secret)',
          real_world_example: 'Stateless user authentication in web apps'
        },
        {
          id: 3,
          name: 'API',
          definition: 'Application Programming Interface for software communication',
          category: 'Backend',
          code_snippet: '@app.get("/api/users")',
          real_world_example: 'REST endpoints for mobile app integration'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', 'DevOps', 'Backend', 'Authentication', 'Frontend']
  
  const filteredTerms = selectedCategory === 'all' 
    ? terms 
    : terms.filter(term => term.category === selectedCategory)

  const learningPaths = [
    {
      id: 1,
      name: 'Backend Development',
      route: 'backend',
      description: 'Learn API design, JWT authentication, and backend concepts',
      icon: '⚙️',
      terms: ['API', 'JWT', 'Database']
    },
    {
      id: 2,
      name: 'Cloud & DevOps Tooling',
      route: 'devops',
      description: 'Master containerization, deployment, and infrastructure',
      icon: '🚀',
      terms: ['Docker', 'CI/CD', 'Kubernetes','AWS','GCP']
    },
    {
      id: 3,
      name: 'Full Stack Development',
      route: 'frontend',
      description: 'Complete journey from frontend to backend',
      icon: '🌐',
      terms: ['API', 'JWT', 'Docker', 'React']
    },
    {
        id: 4,
        name: 'Database Management',
        route: 'database',
        description: 'Understand database concepts and management',
        icon: '🗄️',
        terms: ['SQL', 'NoSQL', 'MongoDB']
    }
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-blob hero-blob-1"></div>
        <div className="hero-blob hero-blob-2"></div>
        <div className="hero-content">
          <h1>🎓 Tech Duolingo</h1>
          <p>Master technical terms with interactive MCQ challenges</p>
          <div className="hero-buttons">
            <Link to="/game" className="btn btn-primary">Start Learning</Link>
            {token && userRole === 'admin' && (
              <Link to="/admin" className="btn btn-secondary">Admin Panel</Link>
            )}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="learning-paths">
        <h2>📚 Learning Paths</h2>
        <p className="section-subtitle">Choose your learning journey</p>
        <div className="paths-grid">
          {learningPaths.map(path => (
            <div key={path.id} className="path-card">
              <div className="path-icon">{path.icon}</div>
              <h3>{path.name}</h3>
              <p>{path.description}</p>
              <div className="path-terms">
                {path.terms.map(term => (
                  <span key={term} className="term-tag">{term}</span>
                ))}
              </div>
              <Link to={`/learning-path/${path.route}`} className="btn btn-small">
                Start Path →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <section className="terms-section">
        <h2>🔥 Available Terms</h2>
        
        <div className="category-filter">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="loading">Loading terms...</p>
        ) : (
          <div className="terms-grid">
            {filteredTerms.length > 0 ? (
              filteredTerms.map(term => (
                <div key={term.id} className="term-card">
                  <div className="term-header">
                    <h3>{term.name}</h3>
                    <span className="category-badge">{term.category}</span>
                  </div>
                  
                  <p className="definition">{term.definition}</p>
                  
                  <div className="code-snippet">
                    <code>{term.code_snippet}</code>
                  </div>
                  
                  <p className="real-world">
                    <strong>Real-world example:</strong> {term.real_world_example}
                  </p>
                  
                  <Link to="/game" className="btn btn-practice">
                    Practice MCQ ➜
                  </Link>
                </div>
              ))
            ) : (
              <p className="no-terms">No terms found in this category</p>
            )}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>✨ Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Multiple Choice Questions</h3>
            <p>Test your knowledge with carefully designed MCQ questions</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>Track Progress</h3>
            <p>Monitor your scores and improvement over time</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🏆</span>
            <h3>Earn Points</h3>
            <p>Get rewarded for correct answers based on difficulty</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📚</span>
            <h3>Learn Real-World Applications</h3>
            <p>Understand how technical concepts apply in practice</p>
          </div>
        </div>
      </section>
    </>
  );
}
