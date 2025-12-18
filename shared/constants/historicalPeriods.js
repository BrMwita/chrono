export const HISTORICAL_PERIODS = {
  ancient: {
    name: 'Ancient',
    years: '3000 BC - 500 AD',
    description: 'Civilizations of Mesopotamia, Egypt, Greece, Rome, and China',
    color: '#f59e0b',
    icon: '🏛️',
    regions: ['rome', 'egypt', 'greece', 'china', 'mesopotamia']
  },
  medieval: {
    name: 'Medieval',
    years: '500 - 1500 AD',
    description: 'Middle Ages in Europe, Islamic Golden Age, Medieval Asia',
    color: '#10b981',
    icon: '🏰',
    regions: ['europe', 'middle_east', 'asia', 'africa']
  },
  renaissance: {
    name: 'Renaissance',
    years: '1500 - 1700 AD',
    description: 'Rebirth of arts and sciences in Europe',
    color: '#8b5cf6',
    icon: '🎨',
    regions: ['italy', 'france', 'england', 'spain', 'netherlands']
  },
  colonial: {
    name: 'Colonial',
    years: '1700 - 1900 AD',
    description: 'Age of exploration and colonial empires',
    color: '#ef4444',
    icon: '⚓',
    regions: ['americas', 'caribbean', 'india', 'southeast_asia']
  },
  modern: {
    name: 'Modern',
    years: '1900 - Present',
    description: 'Contemporary global cuisine and fusion',
    color: '#3b82f6',
    icon: '🏙️',
    regions: ['global', 'fusion', 'molecular', 'sustainable']
  }
}

export const REGIONS = {
  europe: { name: 'Europe', color: '#3b82f6', icon: '🇪🇺' },
  asia: { name: 'Asia', color: '#10b981', icon: '🌏' },
  middle_east: { name: 'Middle East', color: '#f59e0b', icon: '🕌' },
  americas: { name: 'Americas', color: '#ef4444', icon: '🌎' },
  africa: { name: 'Africa', color: '#8b5cf6', icon: '🌍' },
  oceania: { name: 'Oceania', color: '#ec4899', icon: '🦘' },
  rome: { name: 'Ancient Rome', color: '#92400e', icon: '🏛️' },
  egypt: { name: 'Ancient Egypt', color: '#f59e0b', icon: '🐪' },
  greece: { name: 'Ancient Greece', color: '#3b82f6', icon: '🏺' },
  china: { name: 'Ancient China', color: '#ef4444', icon: '🐉' },
  italy: { name: 'Italy', color: '#10b981', icon: '🍕' },
  france: { name: 'France', color: '#8b5cf6', icon: '🥐' },
  india: { name: 'India', color: '#f59e0b', icon: '🕌' },
  japan: { name: 'Japan', color: '#ef4444', icon: '🗾' }
}

export const DIFFICULTY_LEVELS = {
  easy: { name: 'Easy', color: '#10b981', time: '< 30 min' },
  medium: { name: 'Medium', color: '#f59e0b', time: '30-60 min' },
  hard: { name: 'Hard', color: '#ef4444', time: '1-2 hours' },
  expert: { name: 'Expert', color: '#8b5cf6', time: '2+ hours' }
}
