import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { termsAPI } from '../utils/api'
import '../styles/LearningPath.css'

const LearningPath = () => {
  const { category } = useParams()
  const navigate = useNavigate()
  const [terms, setTerms] = useState([])
  const [loading, setLoading] = useState(true)

  const categoryDisplay = {
    backend: {
      title: 'Backend Development',
      description: 'Master server-side technologies and architectural patterns',
      color: '#667eea',
      icon: '⚙️'
    },
    devops: {
      title: 'DevOps Engineering',
      description: 'Learn infrastructure, deployment, and containerization',
      color: '#f093fb',
      icon: '🚀'
    },
    frontend: {
      title: 'Frontend Development',
      description: 'Build modern, interactive user interfaces',
      color: '#4facfe',
      icon: '💻'
    },
    authentication: {
      title: 'Authentication & Security',
      description: 'Secure your applications with proper auth mechanisms',
      color: '#764ba2',
      icon: '🔐'
    }
  }

  const info = categoryDisplay[category?.toLowerCase()] || categoryDisplay.backend

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        setLoading(true)
        const response = await termsAPI.getAll()
        
        if (response.data && Array.isArray(response.data.data)) {
          const filtered = response.data.data.filter(term => 
            term.category?.toLowerCase() === category?.toLowerCase()
          )
          setTerms(filtered)
        } else if (Array.isArray(response.data)) {
          const filtered = response.data.filter(term => 
            term.category?.toLowerCase() === category?.toLowerCase()
          )
          setTerms(filtered)
        }
      } catch (error) {
        console.error('Error fetching terms:', error)
        // Fallback mock data
        const mockTerms = {
          backend: [
            {
              id: 1,
              name: 'API',
              category: 'Backend',
              definition: 'Application Programming Interface - a set of protocols for building software applications',
              code_snippet: 'GET /api/users\nPOST /api/users\nPUT /api/users/:id',
              real_world_example: 'REST APIs used by web applications to communicate with servers'
            },
            {
              id: 2,
              name: 'Database',
              category: 'Backend',
              definition: 'Organized collection of structured data stored electronically',
              code_snippet: 'SELECT * FROM users;\nINSERT INTO users VALUES(...);',
              real_world_example: 'PostgreSQL, MongoDB used in production applications'
            }
          ],
          devops: [
            {
              id: 3,
              name: 'Docker',
              category: 'DevOps',
              definition: 'Containerization platform for packaging applications with dependencies',
              code_snippet: 'docker run -d -p 8080:8080 myapp\ndocker build -t myapp .',
              real_world_example: 'Deploy microservices as isolated containers'
            }
          ],
          frontend: [
            {
              id: 4,
              name: 'React',
              category: 'Frontend',
              definition: 'JavaScript library for building user interfaces with components',
              code_snippet: 'function App() {\n  return <div>Hello</div>\n}',
              real_world_example: 'Modern SPAs built with React components'
            }
          ],
          authentication: [
            {
              id: 5,
              name: 'JWT',
              category: 'Authentication',
              definition: 'JSON Web Token - secure method for stateless authentication',
              code_snippet: 'Authorization: Bearer eyJhbGc...',
              real_world_example: 'API token-based authentication in modern apps'
            }
          ]
        }
        setTerms(mockTerms[category?.toLowerCase()] || [])
      } finally {
        setLoading(false)
      }
    }

    if (category) {
      fetchTerms()
    }
  }, [category])

  const handleStartLearning = (term) => {
    navigate('/game', { state: { termId: term.id, termName: term.name } })
  }

  return (
    <div className='learning-path-page'>
      <div className='learning-path-header' style={{ borderColor: info.color }}>
        <div className='header-content'>
          <div className='icon'>{info.icon}</div>
          <div className='text-content'>
            <h1>{info.title}</h1>
            <p>{info.description}</p>
          </div>
        </div>
      </div>

      <div className='learning-path-container'>
        <div className='path-info'>
          <div className='progress-card'>
            <h3>Your Progress</h3>
            <div className='progress-stat'>
              <span className='stat-label'>Topics Completed</span>
              <span className='stat-value'>0 / {terms.length}</span>
            </div>
            <div className='progress-bar'>
              <div className='progress-fill' style={{ width: '0%', backgroundColor: info.color }}></div>
            </div>
          </div>

          <div className='difficulty-guide'>
            <h3>Difficulty Levels</h3>
            <div className='difficulty-items'>
              <div className='difficulty-item'>
                <span className='difficulty-badge easy'>Easy</span>
                <span className='difficulty-text'>10 points</span>
              </div>
              <div className='difficulty-item'>
                <span className='difficulty-badge medium'>Medium</span>
                <span className='difficulty-text'>15 points</span>
              </div>
              <div className='difficulty-item'>
                <span className='difficulty-badge hard'>Hard</span>
                <span className='difficulty-text'>20 points</span>
              </div>
            </div>
          </div>
        </div>

        <div className='terms-container'>
          <h2>Learning Topics</h2>
          {loading ? (
            <div className='loading'>Loading topics...</div>
          ) : terms.length === 0 ? (
            <div className='no-topics'>
              <p>No topics available for this learning path yet.</p>
              <button onClick={() => navigate('/')} className='btn-back'>
                Back to Home
              </button>
            </div>
          ) : (
            <div className='terms-grid'>
              {terms.map((term, index) => (
                <div key={term.id || index} className='term-card'>
                  <div className='term-number'>{index + 1}</div>
                  <h3>{term.name}</h3>
                  <p className='term-definition'>{term.definition}</p>
                  
                  {term.code_snippet && (
                    <div className='code-box'>
                      <pre><code>{term.code_snippet}</code></pre>
                    </div>
                  )}
                  
                  {term.real_world_example && (
                    <div className='example-box'>
                      <strong>Real-World Example:</strong>
                      <p>{term.real_world_example}</p>
                    </div>
                  )}

                  <div className='term-footer'>
                    <span className='term-category'>{term.category}</span>
                    <button 
                      className='btn-start'
                      style={{ backgroundColor: info.color }}
                      onClick={() => handleStartLearning(term)}
                    >
                      Start Quiz →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LearningPath
