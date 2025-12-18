// Historical periods with metadata
export const HISTORICAL_PERIODS = {
  ancient: {
    name: 'Ancient',
    years: '3000 BC - 500 AD',
    color: '#f59e0b',
    icon: '🏛️',
    regions: ['rome', 'egypt', 'greece', 'china', 'mesopotamia']
  },
  medieval: {
    name: 'Medieval',
    years: '500 - 1500 AD',
    color: '#10b981',
    icon: '🏰',
    regions: ['europe', 'middle_east', 'asia', 'africa']
  },
  renaissance: {
    name: 'Renaissance',
    years: '1500 - 1700 AD',
    color: '#8b5cf6',
    icon: '🎨',
    regions: ['italy', 'france', 'england', 'spain', 'netherlands']
  },
  colonial: {
    name: 'Colonial',
    years: '1700 - 1900 AD',
    color: '#ef4444',
    icon: '⚓',
    regions: ['americas', 'caribbean', 'india', 'southeast_asia']
  },
  modern: {
    name: 'Modern',
    years: '1900 - Present',
    color: '#3b82f6',
    icon: '🏙️',
    regions: ['global', 'fusion', 'molecular', 'sustainable']
  }
}

// Regions with metadata
export const REGIONS = {
  europe: { name: 'Europe', color: '#3b82f6', icon: '🇪🇺' },
  asia: { name: 'Asia', color: '#10b981', icon: '🌏' },
  middle_east: { name: 'Middle East', color: '#f59e0b', icon: '🕌' },
  americas: { name: 'Americas', color: '#ef4444', icon: '🌎' },
  africa: { name: 'Africa', color: '#8b5cf6', icon: '🌍' },
  oceania: { name: 'Oceania', color: '#ec4899', icon: '🦘' }
}

// Sound types for the sound canvas
export const SOUND_TYPES = {
  chime: {
    name: 'Chime',
    color: '#f59e0b',
    icon: '🔔',
    frequency: 523.25,
    description: 'Clear, bell-like tones'
  },
  wave: {
    name: 'Wave',
    color: '#3b82f6',
    icon: '🌊',
    frequency: 220,
    description: 'Smooth, oscillating sounds'
  },
  wind: {
    name: 'Wind',
    color: '#10b981',
    icon: '🍃',
    frequency: 329.63,
    description: 'Gentle, flowing whispers'
  },
  crystal: {
    name: 'Crystal',
    color: '#8b5cf6',
    icon: '✨',
    frequency: 659.25,
    description: 'Sharp, crystalline vibrations'
  },
  earth: {
    name: 'Earth',
    color: '#92400e',
    icon: '🌍',
    frequency: 110,
    description: 'Deep, resonant rumbles'
  },
  fire: {
    name: 'Fire',
    color: '#ef4444',
    icon: '🔥',
    frequency: 880,
    description: 'Crackling, energetic bursts'
  }
}

// Plant species
export const PLANT_SPECIES = [
  {
    id: 'temporalis_verdantia',
    name: 'Chrono Verdant',
    color: '#10b981',
    baseHeight: 15,
    growthRate: 1.2,
    traits: ['time-sensitive', 'harmonious'],
    description: 'A plant that grows in sync with historical cycles'
  },
  {
    id: 'sonus_folia',
    name: 'Sound Leaf',
    color: '#8b5cf6',
    baseHeight: 12,
    growthRate: 1.5,
    traits: ['sound-reactive', 'melodic'],
    description: 'Responds to ambient sounds with visible vibrations'
  },
  {
    id: 'culinaria_herba',
    name: 'Culinary Herb',
    color: '#f59e0b',
    baseHeight: 10,
    growthRate: 2.0,
    traits: ['recipe-enhanced', 'flavorful'],
    description: 'Thrives when historical recipes are cooked nearby'
  },
  {
    id: 'mutatis_virens',
    name: 'Mutable Green',
    color: '#3b82f6',
    baseHeight: 20,
    growthRate: 0.8,
    traits: ['evolving', 'adaptive'],
    description: 'Changes form based on environmental factors'
  }
]

// Cooking difficulty levels
export const DIFFICULTY = {
  easy: { name: 'Easy', color: '#10b981', time: '< 30 min' },
  medium: { name: 'Medium', color: '#f59e0b', time: '30-60 min' },
  hard: { name: 'Hard', color: '#ef4444', time: '1-2 hours' },
  expert: { name: 'Expert', color: '#8b5cf6', time: '2+ hours' }
}

// Plant care actions
export const CARE_ACTIONS = {
  water: {
    name: 'Water',
    icon: '💧',
    effect: { hydration: 25, health: 5 },
    cost: 5,
    cooldown: 300
  },
  feed: {
    name: 'Feed',
    icon: '🌱',
    effect: { nutrients: 20, health: 3 },
    cost: 10,
    cooldown: 600
  },
  prune: {
    name: 'Prune',
    icon: '✂️',
    effect: { health: 10, growth: 5 },
    cost: 15,
    cooldown: 1800
  },
  talk: {
    name: 'Talk',
    icon: '💬',
    effect: { health: 2, happiness: 10 },
    cost: 0,
    cooldown: 60
  }
}

// WebSocket message types
export const WS_MESSAGE_TYPES = {
  SOUND_PARTICLE: 'sound_particle',
  PLANT_UPDATE: 'plant_update',
  COOKING_EVENT: 'cooking_event',
  SOUNDSCAPE_UPDATE: 'soundscape_update',
  PLANT_SYNC: 'plant_sync',
  GLOBAL_EVENT: 'global_event',
  USER_JOIN: 'user_join',
  USER_LEAVE: 'user_leave',
  ERROR: 'error'
}

// API endpoints
export const API_ENDPOINTS = {
  RECIPES: {
    GENERATE: '/api/recipes/generate',
    MODERNIZE: '/api/recipes/modernize',
    SAVE: '/api/recipes/save',
    LIST: '/api/recipes',
    DETAIL: '/api/recipes/:id'
  },
  SOUND: {
    PARTICLES: '/api/sound/particles',
    SOUNDSCAPE: '/api/sound/soundscape',
    STATISTICS: '/api/sound/statistics'
  },
  PLANT: {
    GET: '/api/plant',
    UPDATE: '/api/plant',
    MUTATE: '/api/plant/mutate',
    CARE: '/api/plant/care'
  },
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    PROFILE: '/api/auth/profile',
    LOGOUT: '/api/auth/logout'
  }
}

// Local storage keys
export const STORAGE_KEYS = {
  USER_PLANT: 'chronoGardenPlant',
  USER_RECIPES: 'userRecipes',
  SOUND_PREFERENCES: 'soundPreferences',
  USER_SETTINGS: 'userSettings',
  AUTH_TOKEN: 'authToken'
}

// Default plant state
export const DEFAULT_PLANT_STATE = {
  name: 'Chrono Sprout',
  species: 'Temporalis Verdantia',
  health: 100,
  hydration: 80,
  nutrients: 70,
  height: 15,
  leafCount: 8,
  age: 1,
  level: 1,
  color: '#10b981',
  hasFlowers: false,
  traits: [],
  energy: 100,
  lastCared: new Date().toISOString()
}

// Color themes
export const THEMES = {
  medieval: {
    primary: '#92400e',
    secondary: '#059669',
    background: '#1c1917',
    text: '#f5f5f4'
  },
  renaissance: {
    primary: '#7c3aed',
    secondary: '#0d9488',
    background: '#1e1b4b',
    text: '#e0e7ff'
  },
  modern: {
    primary: '#3b82f6',
    secondary: '#10b981',
    background: '#0f172a',
    text: '#f8fafc'
  }
}

// Animation durations (in ms)
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000
}

// Sound mix presets
export const SOUND_MIXES = {
  calm: {
    name: 'Calm Ambience',
    sounds: ['wind', 'chime'],
    tempo: 'slow',
    volume: 0.3
  },
  energetic: {
    name: 'Energetic Mix',
    sounds: ['crystal', 'fire'],
    tempo: 'fast',
    volume: 0.5
  },
  mystical: {
    name: 'Mystical Soundscape',
    sounds: ['crystal', 'wind', 'chime'],
    tempo: 'medium',
    volume: 0.4
  },
  natural: {
    name: 'Natural Sounds',
    sounds: ['wind', 'wave', 'earth'],
    tempo: 'slow',
    volume: 0.3
  }
}
