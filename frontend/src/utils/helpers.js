// Format date to relative time
export const formatRelativeTime = (date) => {
  const now = new Date()
  const then = new Date(date)
  const diffMs = now - then
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)

  if (diffSec < 60) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffHour < 24) return `${diffHour}h ago`
  if (diffDay < 7) return `${diffDay}d ago`
  
  return then.toLocaleDateString()
}

// Generate a random color based on a seed
export const generateColorFromSeed = (seed) => {
  const colors = [
    '#10b981', // emerald
    '#8b5cf6', // violet
    '#3b82f6', // blue
    '#f59e0b', // amber
    '#ef4444', // red
    '#ec4899', // pink
    '#06b6d4', // cyan
    '#84cc16', // lime
  ]
  
  // Simple hash function
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  
  return colors[Math.abs(hash) % colors.length]
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle
  return function() {
    const args = arguments
    const context = this
    if (!inThrottle) {
      func.apply(context, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Calculate plant growth based on care
export const calculatePlantGrowth = (plant, timePassedHours) => {
  const growth = {
    height: plant.height,
    leafCount: plant.leafCount,
    health: plant.health,
    hydration: plant.hydration,
    nutrients: plant.nutrients
  }

  // Natural decay
  growth.hydration = Math.max(0, growth.hydration - timePassedHours * 2)
  growth.nutrients = Math.max(0, growth.nutrients - timePassedHours * 1)
  
  // Health affected by needs
  const hydrationScore = growth.hydration / 100
  const nutrientScore = growth.nutrients / 100
  const healthDecay = (1 - (hydrationScore + nutrientScore) / 2) * timePassedHours * 0.5
  growth.health = Math.max(0, growth.health - healthDecay)

  // Growth based on health
  if (growth.health > 70 && growth.hydration > 60 && growth.nutrients > 50) {
    growth.height += timePassedHours * 0.01
    if (Math.random() > 0.95) {
      growth.leafCount += 1
    }
  }

  return growth
}

// Format cooking time
export const formatCookingTime = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

// Generate a unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Parse historical year to era
export const yearToEra = (year) => {
  if (year < 500) return 'ancient'
  if (year < 1500) return 'medieval'
  if (year < 1700) return 'renaissance'
  if (year < 1900) return 'colonial'
  return 'modern'
}

// Calculate recipe difficulty
export const calculateRecipeDifficulty = (recipe) => {
  const { ingredients, instructions, cookingTime } = recipe
  let score = 0
  
  // Based on ingredient count
  score += ingredients.length * 0.5
  
  // Based on instruction steps
  score += instructions.length * 0.3
  
  // Based on cooking time (minutes)
  const timeMatch = cookingTime.match(/\d+/)
  if (timeMatch) {
    const time = parseInt(timeMatch[0])
    score += time / 60
  }
  
  if (score < 3) return 'easy'
  if (score < 6) return 'medium'
  if (score < 9) return 'hard'
  return 'expert'
}

// Get plant emoji based on health
export const getPlantEmoji = (health) => {
  if (health >= 80) return '🌿'
  if (health >= 60) return '🪴'
  if (health >= 40) return '🍂'
  if (health >= 20) return '🍁'
  return '🥀'
}

// Format number with commas
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// Deep clone object
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}

// Get current time of day
export const getTimeOfDay = () => {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 21) return 'evening'
  return 'night'
}

// Get greeting based on time of day
export const getGreeting = () => {
  const timeOfDay = getTimeOfDay()
  const greetings = {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening',
    night: 'Good night'
  }
  return greetings[timeOfDay]
}

// Sleep/pause function
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Shuffle array
export const shuffleArray = (array) => {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

// Get random item from array
export const getRandomItem = (array) => {
  return array[Math.floor(Math.random() * array.length)]
}

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Truncate text with ellipsis
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substr(0, maxLength - 3) + '...'
}

// Check if running on mobile
export const isMobile = () => {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
}

// Get browser language
export const getBrowserLanguage = () => {
  return navigator.language || navigator.userLanguage || 'en-US'
}
