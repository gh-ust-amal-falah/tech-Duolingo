import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gameAPI, userAPI } from '../utils/api'
import '../styles/Game.css'

function Game({ token }) {
  const navigate = useNavigate()
  const [question, setQuestion] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [result, setResult] = useState(null)
  const [score, setScore] = useState(0)
  const [totalAttempts, setTotalAttempts] = useState(0)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(null)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    loadQuestion()
    loadProgress()
  }, [token, navigate])

  const loadQuestion = async () => {
    setLoading(true)
    setSelectedAnswer(null)
    setResult(null)
    try {
      const response = await gameAPI.getRandomQuestion()
      console.log('Question loaded:', response.data)
      setQuestion(response.data)
    } catch (error) {
      console.error('Error loading question:', error)
      if (error.response) {
        console.error('Response data:', error.response.data)
        console.error('Response status:', error.response.status)
        alert(`Failed to load question: ${error.response.data?.detail || error.message}`)
      } else {
        alert('Failed to load question. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const loadProgress = async () => {
    try {
      const response = await userAPI.getProgress()
      console.log('Progress loaded:', response.data)
      setProgress(response.data)
      setScore(response.data.score || 0)
      setTotalAttempts(response.data.total_attempts || 0)
    } catch (error) {
      console.error('Error loading progress:', error)
      if (error.response) {
        console.error('Response data:', error.response.data)
      }
    }
  }

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer) {
      alert('Please select an answer')
      return
    }

    setLoading(true)
    try {
      console.log('Submitting answer:', { questionId: question.id, answer: selectedAnswer })
      const response = await gameAPI.submitAnswer(question.id, selectedAnswer)
      console.log('Answer response:', response.data)
      setResult(response.data)
      setTotalAttempts(prev => prev + 1)
      setQuestionsAnswered(prev => prev + 1)
      
      // Reload progress after answer
      setTimeout(() => {
        loadProgress()
      }, 500)
    } catch (error) {
      console.error('Error submitting answer:', error)
      if (error.response) {
        console.error('Response data:', error.response.data)
        console.error('Response status:', error.response.status)
        alert(`Failed to submit answer: ${error.response.data?.detail || error.message}`)
      } else {
        alert('Failed to submit answer. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleNextQuestion = () => {
    // Show completion screen after 10 questions
    if (questionsAnswered >= 10) {
      setResult({
        is_completed: true,
        total_questions: questionsAnswered,
        final_score: score
      })
    } else {
      loadQuestion()
    }
  }

  const optionMap = {
    'A': 'option_a',
    'B': 'option_b',
    'C': 'option_c',
    'D': 'option_d'
  }

  return (
    <div className="game">
      <div className="game-container">
        {/* Sidebar with Progress */}
        <aside className="game-sidebar">
          <div className="progress-card">
            <h3>📊 Your Progress</h3>
            <div className="progress-stat">
              <label>Score</label>
              <div className="score-display">{score.toFixed(1)}%</div>
            </div>
            <div className="progress-stat">
              <label>Questions Answered</label>
              <div className="attempts">{totalAttempts}</div>
            </div>
            {progress && (
              <>
                <div className="progress-stat">
                  <label>Correct Answers</label>
                  <div className="correct">{progress.correct_attempts}</div>
                </div>
                <div className="progress-stat">
                  <label>Accuracy</label>
                  <div className="accuracy">
                    {totalAttempts > 0 ? ((progress.correct_attempts / totalAttempts) * 100).toFixed(1) : 0}%
                  </div>
                </div>
              </>
            )}
          </div>

          <button className="btn-back" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
        </aside>

        {/* Main Game Area */}
        <main className="game-main">
          {loading && !question ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Loading question...</p>
            </div>
          ) : question && !result ? (
            <div className="question-container">
              <div className="question-header">
                <span className="difficulty-badge" data-difficulty={question.difficulty}>
                  {question.difficulty.toUpperCase()}
                </span>
                <span className="category-badge">{question.category || 'General'}</span>
              </div>

              <h2 className="question-text">{question.question_text}</h2>

              <div className="options-grid">
                {['A', 'B', 'C', 'D'].map(option => (
                  <label key={option} className={`option-label ${selectedAnswer === option ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={selectedAnswer === option}
                      onChange={() => setSelectedAnswer(option)}
                      disabled={loading}
                    />
                    <div className="option-content">
                      <span className="option-letter">{option}</span>
                      <span className="option-text">{question[optionMap[option]]}</span>
                    </div>
                  </label>
                ))}
              </div>

              <button
                className="btn btn-submit"
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer || loading}
              >
                {loading ? 'Submitting...' : 'Submit Answer'}
              </button>
            </div>
          ) : result ? (
            result.is_completed ? (
              <div className="completion-screen">
                <div className="completion-icon">🎉</div>
                <h2>Session Complete!</h2>
                <p className="completion-message">Great job! You've completed this learning session.</p>
                <div className="completion-stats">
                  <div className="stat">
                    <p className="stat-label">Questions Answered</p>
                    <p className="stat-value">{result.total_questions}</p>
                  </div>
                  <div className="stat">
                    <p className="stat-label">Final Score</p>
                    <p className="stat-value">{result.final_score.toFixed(1)}%</p>
                  </div>
                </div>
                <button className="btn btn-home" onClick={() => navigate('/')}>
                  Back to Home
                </button>
                <button className="btn btn-again" onClick={() => {
                  setResult(null)
                  setQuestionsAnswered(0)
                  loadQuestion()
                }}>
                  Learn Again
                </button>
              </div>
            ) : (
              <div className={`result-container ${result.is_correct ? 'correct' : 'incorrect'}`}>
                <div className="result-icon">
                  {result.is_correct ? '✓' : '✗'}
                </div>

                <h2 className="result-title">
                  {result.is_correct ? 'Correct! 🎉' : 'Incorrect ❌'}
                </h2>

                <div className="result-details">
                  {!result.is_correct && (
                    <div className="correct-answer">
                      <p><strong>Correct Answer:</strong> {result.correct_option}</p>
                      <p className="explanation">{result.correct_explanation}</p>
                    </div>
                  )}

                  <div className="points-earned">
                    <p className="points-label">Points Earned</p>
                    <p className="points-value">{result.points_earned}</p>
                  </div>

                  <div className="new-score">
                    <p className="score-label">Updated Score</p>
                    <p className="score-value">{result.score.toFixed(1)}%</p>
                  </div>
                </div>

                <div className="result-message">
                  {result.message}
                </div>

                <button
                  className="btn btn-next"
                  onClick={handleNextQuestion}
                >
                  {questionsAnswered >= 4 ? 'Complete Session' : 'Next Question'} →
                </button>
              </div>
            )
          ) : null}
        </main>
      </div>
    </div>
  )
}

export default Game
