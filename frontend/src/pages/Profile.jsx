import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAPI } from '../utils/api'
import '../styles/Profile.css'

function Profile({ token }) {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    loadProgress()
  }, [token, navigate])

  const loadProgress = async () => {
    try {
      const response = await userAPI.getProgress()
      setProgress(response.data)
    } catch (error) {
      console.error('Error loading progress:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>📈 My Learning Progress</h1>

        {loading ? (
          <p className="loading">Loading your progress...</p>
        ) : progress ? (
          <div className="progress-details">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-info">
                  <p className="stat-label">Final Score</p>
                  <p className="stat-value">{progress.score.toFixed(1)}%</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <p className="stat-label">Total Questions</p>
                  <p className="stat-value">{progress.total_attempts}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <p className="stat-label">Correct Answers</p>
                  <p className="stat-value">{progress.correct_attempts}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🏆</div>
                <div className="stat-info">
                  <p className="stat-label">Accuracy</p>
                  <p className="stat-value">
                    {progress.total_attempts > 0 
                      ? ((progress.correct_attempts / progress.total_attempts) * 100).toFixed(1) 
                      : 0}%
                  </p>
                </div>
              </div>
            </div>

            {progress.last_played && (
              <div className="last-played">
                <p>Last played: <strong>{new Date(progress.last_played).toLocaleDateString()}</strong></p>
              </div>
            )}

            <div className="progress-bar-section">
              <p>Progress Bar</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${Math.min(progress.score, 100)}%` }}
                ></div>
              </div>
              <p className="progress-text">{progress.score.toFixed(1)}% Complete</p>
            </div>

            <button className="btn-continue" onClick={() => navigate('/game')}>
              Continue Learning →
            </button>
          </div>
        ) : (
          <p className="no-data">No progress data yet. Start playing to see your stats!</p>
        )}
      </div>
    </div>
  )
}

export default Profile
