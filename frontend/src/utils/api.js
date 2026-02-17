import axios from 'axios'

const API_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (username, password) => {
    const formData = new FormData()
    formData.append('username', username)
    formData.append('password', password)
    return axios.post(`${API_URL}/auth/token`, formData)
  }
}

export const termsAPI = {
  getAll: () => api.get('/terms'),
  getById: (id) => api.get(`/terms/${id}`),
  addTerm: (data) => api.post('/terms/admin/add_term', data),
  deleteTerm: (id) => api.delete(`/terms/admin/delete_term/${id}`)
}

export const gameAPI = {
  getRandomQuestion: () => api.get('/game/question/random'),
  getQuestionsByTerm: (termId) => api.get(`/game/questions/term/${termId}`),
  submitAnswer: (questionId, answer) => 
    api.post('/game/answer/submit', { user_answer: answer }, { params: { question_id: questionId } })
}

export const userAPI = {
  getProgress: () => api.get('/user/progress'),
  getProfile: () => api.get('/user')
}

export default api
