import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    
    // Handle specific error codes
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    
    return Promise.reject(error.response?.data || { message: 'Network error' })
  }
)

// Recipe endpoints
export const recipeAPI = {
  generate: (era, region) => api.post('/recipes/generate', { era, region }),
  modernize: (recipeId) => api.post(`/recipes/${recipeId}/modernize`),
  save: (recipe) => api.post('/recipes/save', recipe),
  list: () => api.get('/recipes'),
  get: (recipeId) => api.get(`/recipes/${recipeId}`),
}

// Sound endpoints
export const soundAPI = {
  addParticle: (particle) => api.post('/sound/particles', particle),
  getSoundscape: () => api.get('/sound/soundscape'),
  getStatistics: () => api.get('/sound/statistics'),
}

// Plant endpoints
export const plantAPI = {
  get: () => api.get('/plant'),
  update: (updates) => api.put('/plant', updates),
  mutate: (mutationType) => api.post('/plant/mutate', { mutationType }),
  care: (action) => api.post('/plant/care', { action }),
}

// User endpoints
export const userAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  profile: () => api.get('/auth/profile'),
  updateProfile: (updates) => api.put('/auth/profile', updates),
}

export default api
