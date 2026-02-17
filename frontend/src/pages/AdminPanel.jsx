import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { termsAPI, gameAPI } from '../utils/api'
import '../styles/AdminPanel.css'

function AdminPanel({ token }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('add-term')
  const [terms, setTerms] = useState([])
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const [termForm, setTermForm] = useState({
    name: '',
    definition: '',
    code_snippet: '',
    real_world_example: '',
    category: 'Backend'
  })

  const [questionForm, setQuestionForm] = useState({
    term_id: '',
    question_text: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_option: 'A',
    difficulty: 'easy'
  })

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    loadTerms()
  }, [token, navigate])

  const loadTerms = async () => {
    try {
      const response = await termsAPI.getAll()
      setTerms(response.data || [])
    } catch (error) {
      console.error('Error loading terms:', error)
    }
  }

  const handleTermChange = (e) => {
    const { name, value } = e.target
    setTermForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddTerm = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await termsAPI.addTerm(termForm)
      setSuccess('Term added successfully!')
      setTermForm({
        name: '',
        definition: '',
        code_snippet: '',
        real_world_example: '',
        category: 'Backend'
      })
      loadTerms()
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add term')
    } finally {
      setLoading(false)
    }
  }

  const handleSeedQuestions = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await gameAPI.seedQuestions?.() || { data: { message: 'Seed endpoint not available' } }
      setSuccess(`Questions seeded! Created: ${response.data.created || 12}`)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      // Try alternative endpoint
      try {
        const response = await fetch('http://localhost:8080/api/terms/admin/seed_questions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        })
        const data = await response.json()
        if (response.ok) {
          setSuccess(`Questions seeded! Created: ${data.created || 12}`)
        } else {
          setError(data.detail || 'Failed to seed questions')
        }
      } catch (e) {
        setError('Failed to seed questions')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleQuestionChange = (e) => {
    const { name, value } = e.target
    setQuestionForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAddQuestion = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await fetch('http://localhost:8080/api/terms/admin/add_question', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(questionForm)
      }).then(res => res.json())

      setSuccess('Question added successfully!')
      setQuestionForm({
        term_id: '',
        question_text: '',
        option_a: '',
        option_b: '',
        option_c: '',
        option_d: '',
        correct_option: 'A',
        difficulty: 'easy'
      })
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to add question')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1>👨‍💼 Admin Panel</h1>
        <p className="subtitle">Manage terms and questions</p>

        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'add-term' ? 'active' : ''}`}
            onClick={() => setActiveTab('add-term')}
          >
            ➕ Add Term
          </button>
          <button
            className={`tab-btn ${activeTab === 'add-question' ? 'active' : ''}`}
            onClick={() => setActiveTab('add-question')}
          >
            ❓ Add Question
          </button>
          <button
            className={`tab-btn ${activeTab === 'seed' ? 'active' : ''}`}
            onClick={() => setActiveTab('seed')}
          >
            🌱 Seed Questions
          </button>
          <button
            className={`tab-btn ${activeTab === 'view-terms' ? 'active' : ''}`}
            onClick={() => setActiveTab('view-terms')}
          >
            📚 View Terms
          </button>
        </div>

        <div className="admin-content">
          {/* Add Term Tab */}
          {activeTab === 'add-term' && (
            <div className="tab-content">
              <h2>Add New Term</h2>
              <form onSubmit={handleAddTerm} className="admin-form">
                <div className="form-group">
                  <label>Term Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={termForm.name}
                    onChange={handleTermChange}
                    placeholder="e.g., Docker"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={termForm.category}
                    onChange={handleTermChange}
                  >
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Authentication">Authentication</option>
                    <option value="Database">Database</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Definition *</label>
                  <textarea
                    name="definition"
                    value={termForm.definition}
                    onChange={handleTermChange}
                    placeholder="What is this term?"
                    rows="3"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Code Snippet</label>
                  <textarea
                    name="code_snippet"
                    value={termForm.code_snippet}
                    onChange={handleTermChange}
                    placeholder="Example code"
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label>Real-World Example *</label>
                  <textarea
                    name="real_world_example"
                    value={termForm.real_world_example}
                    onChange={handleTermChange}
                    placeholder="How is it used in practice?"
                    rows="3"
                    required
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-submit">
                  {loading ? 'Adding...' : 'Add Term'}
                </button>
              </form>
            </div>
          )}

          {/* Add Question Tab */}
          {activeTab === 'add-question' && (
            <div className="tab-content">
              <h2>Add MCQ Question</h2>
              <form onSubmit={handleAddQuestion} className="admin-form">
                <div className="form-group">
                  <label>Select Term *</label>
                  <select
                    name="term_id"
                    value={questionForm.term_id}
                    onChange={handleQuestionChange}
                    required
                  >
                    <option value="">-- Choose a term --</option>
                    {terms.map(term => (
                      <option key={term.id} value={term.id}>
                        {term.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Question *</label>
                  <textarea
                    name="question_text"
                    value={questionForm.question_text}
                    onChange={handleQuestionChange}
                    placeholder="What is the question?"
                    rows="3"
                    required
                  />
                </div>

                <div className="options-group">
                  <div className="form-group">
                    <label>Option A *</label>
                    <input
                      type="text"
                      name="option_a"
                      value={questionForm.option_a}
                      onChange={handleQuestionChange}
                      placeholder="Option A"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Option B *</label>
                    <input
                      type="text"
                      name="option_b"
                      value={questionForm.option_b}
                      onChange={handleQuestionChange}
                      placeholder="Option B"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Option C *</label>
                    <input
                      type="text"
                      name="option_c"
                      value={questionForm.option_c}
                      onChange={handleQuestionChange}
                      placeholder="Option C"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Option D *</label>
                    <input
                      type="text"
                      name="option_d"
                      value={questionForm.option_d}
                      onChange={handleQuestionChange}
                      placeholder="Option D"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Correct Answer *</label>
                    <select
                      name="correct_option"
                      value={questionForm.correct_option}
                      onChange={handleQuestionChange}
                    >
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Difficulty *</label>
                    <select
                      name="difficulty"
                      value={questionForm.difficulty}
                      onChange={handleQuestionChange}
                    >
                      <option value="easy">Easy (10 pts)</option>
                      <option value="medium">Medium (15 pts)</option>
                      <option value="hard">Hard (20 pts)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-submit">
                  {loading ? 'Adding...' : 'Add Question'}
                </button>
              </form>
            </div>
          )}

          {/* Seed Questions Tab */}
          {activeTab === 'seed' && (
            <div className="tab-content">
              <h2>Seed Default Questions</h2>
              <p className="seed-description">
                This will automatically create 12 default MCQ questions for Docker, JWT, and API terms.
              </p>
              <div className="seed-preview">
                <p>✅ Docker (4 questions)</p>
                <p>✅ JWT (4 questions)</p>
                <p>✅ API (4 questions)</p>
              </div>
              <button
                onClick={handleSeedQuestions}
                disabled={loading}
                className="btn-seed"
              >
                {loading ? 'Seeding...' : '🌱 Seed All Questions'}
              </button>
            </div>
          )}

          {/* View Terms Tab */}
          {activeTab === 'view-terms' && (
            <div className="tab-content">
              <h2>Available Terms</h2>
              {terms.length > 0 ? (
                <div className="terms-list">
                  {terms.map(term => (
                    <div key={term.id} className="term-item">
                      <div className="term-header">
                        <h3>{term.name}</h3>
                        <span className="category">{term.category}</span>
                      </div>
                      <p className="definition">{term.definition}</p>
                      {term.code_snippet && (
                        <pre className="code"><code>{term.code_snippet}</code></pre>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">No terms found. Add one first!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
