export const SOUND_TYPES = {
  chime: {
    name: 'Chime',
    description: 'Clear, bell-like tones that ring through the soundscape',
    color: '#f59e0b',
    frequency: 523.25, // C5
    icon: '🔔',
    category: 'melodic',
    variants: ['light_chime', 'deep_chime', 'crystal_chime']
  },
  wave: {
    name: 'Wave',
    description: 'Smooth, oscillating sounds like ocean waves',
    color: '#3b82f6',
    frequency: 220, // A3
    icon: '🌊',
    category: 'ambient',
    variants: ['gentle_wave', 'crashing_wave', 'distant_wave']
  },
  wind: {
    name: 'Wind',
    description: 'Gentle, flowing whispers of air currents',
    color: '#10b981',
    frequency: 329.63, // E4
    icon: '🍃',
    category: 'atmospheric',
    variants: ['breeze', 'gust', 'whistle']
  },
  crystal: {
    name: 'Crystal',
    description: 'Sharp, crystalline vibrations with harmonic overtones',
    color: '#8b5cf6',
    frequency: 659.25, // E5
    icon: '✨',
    category: 'harmonic',
    variants: ['crystal_ring', 'crystal_tinkle', 'crystal_resonance']
  },
  earth: {
    name: 'Earth',
    description: 'Deep, resonant rumbles from the ground',
    color: '#92400e',
    frequency: 110, // A2
    icon: '🌍',
    category: 'bass',
    variants: ['rumble', 'tremor', 'heartbeat']
  },
  fire: {
    name: 'Fire',
    description: 'Crackling, energetic bursts of heat and light',
    color: '#ef4444',
    frequency: 880, // A5
    icon: '🔥',
    category: 'percussive',
    variants: ['crackle', 'roar', 'spark']
  }
}

export const SOUND_MIXES = {
  calm: {
    name: 'Calm Ambience',
    description: 'Peaceful, meditative soundscape for relaxation',
    sounds: ['wind', 'chime', 'wave'],
    tempo: 'slow',
    volume: 0.3,
    color: '#10b981',
    icon: '🧘',
    mood: 'relaxing'
  },
  energetic: {
    name: 'Energetic Mix',
    description: 'Vibrant, dynamic sounds for focus and energy',
    sounds: ['crystal', 'fire', 'chime'],
    tempo: 'fast',
    volume: 0.5,
    color: '#f59e0b',
    icon: '⚡',
    mood: 'energetic'
  },
  mystical: {
    name: 'Mystical Soundscape',
    description: 'Enchanting, magical atmosphere for imagination',
    sounds: ['crystal', 'wind', 'chime', 'earth'],
    tempo: 'medium',
    volume: 0.4,
    color: '#8b5cf6',
    icon: '🔮',
    mood: 'magical'
  },
  natural: {
    name: 'Natural Sounds',
    description: 'Organic, earthy tones from nature',
    sounds: ['wind', 'wave', 'earth', 'fire'],
    tempo: 'slow',
    volume: 0.3,
    color: '#3b82f6',
    icon: '🌿',
    mood: 'grounding'
  },
  urban: {
    name: 'Urban Pulse',
    description: 'Rhythmic, city-inspired sound patterns',
    sounds: ['chime', 'fire', 'crystal'],
    tempo: 'medium',
    volume: 0.6,
    color: '#ef4444',
    icon: '🏙️',
    mood: 'urban'
  },
  cosmic: {
    name: 'Cosmic Drift',
    description: 'Spacious, otherworldly sounds from the cosmos',
    sounds: ['crystal', 'wind', 'earth'],
    tempo: 'very_slow',
    volume: 0.2,
    color: '#ec4899',
    icon: '🌌',
    mood: 'cosmic'
  }
}

export const REGION_SOUND_PALETTES = {
  asia: {
    name: 'Asian Harmonies',
    description: 'Traditional Asian instruments and natural sounds',
    primarySounds: ['chime', 'wind'],
    secondarySounds: ['crystal', 'wave'],
    color: '#10b981',
    characteristic: 'harmonic'
  },
  europe: {
    name: 'European Echoes',
    description: 'Classical and folk-inspired sounds',
    primarySounds: ['chime', 'crystal'],
    secondarySounds: ['wind', 'earth'],
    color: '#3b82f6',
    characteristic: 'melodic'
  },
  americas: {
    name: 'American Rhythms',
    description: 'Diverse rhythms from across the Americas',
    primarySounds: ['earth', 'fire'],
    secondarySounds: ['wave', 'chime'],
    color: '#ef4444',
    characteristic: 'rhythmic'
  },
  africa: {
    name: 'African Pulse',
    description: 'Rich percussion and earthy tones',
    primarySounds: ['earth', 'fire'],
    secondarySounds: ['chime', 'wind'],
    color: '#8b5cf6',
    characteristic: 'percussive'
  },
  oceania: {
    name: 'Oceanic Waves',
    description: 'Ocean sounds and island breezes',
    primarySounds: ['wave', 'wind'],
    secondarySounds: ['chime', 'earth'],
    color: '#06b6d4',
    characteristic: 'flowing'
  },
  middle_east: {
    name: 'Desert Winds',
    description: 'Mystical desert tones and ancient echoes',
    primarySounds: ['wind', 'earth'],
    secondarySounds: ['crystal', 'chime'],
    color: '#f59e0b',
    characteristic: 'mystical'
  }
}

export const TIME_OF_DAY_SOUNDS = {
  morning: {
    name: 'Dawn Chorus',
    description: 'Gentle awakening sounds',
    sounds: ['chime', 'wind'],
    tempo: 'slow',
    volume: 0.2,
    color: '#f59e0b'
  },
  afternoon: {
    name: 'Daylight Harmony',
    description: 'Balanced, active sounds',
    sounds: ['crystal', 'wave', 'chime'],
    tempo: 'medium',
    volume: 0.4,
    color: '#3b82f6'
  },
  evening: {
    name: 'Twilight Resonance',
    description: 'Calming, reflective sounds',
    sounds: ['wind', 'earth', 'chime'],
    tempo: 'slow',
    volume: 0.3,
    color: '#8b5cf6'
  },
  night: {
    name: 'Nocturnal Whispers',
    description: 'Quiet, mysterious night sounds',
    sounds: ['crystal', 'wind', 'earth'],
    tempo: 'very_slow',
    volume: 0.1,
    color: '#1e293b'
  }
}
