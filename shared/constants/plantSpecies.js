export const PLANT_SPECIES = [
  {
    id: 'temporalis_verdantia',
    name: 'Chrono Verdant',
    scientificName: 'Temporalis Verdantia',
    description: 'A plant that grows in sync with historical cycles and time periods.',
    color: '#10b981',
    baseHeight: 15,
    growthRate: 1.2,
    traits: ['time-sensitive', 'harmonious', 'adaptive'],
    specialAbilities: ['Historical resonance', 'Temporal awareness'],
    rarity: 'common'
  },
  {
    id: 'sonus_folia',
    name: 'Sound Leaf',
    scientificName: 'Sonus Folia',
    description: 'Responds to ambient sounds with visible vibrations and harmonic growth patterns.',
    color: '#8b5cf6',
    baseHeight: 12,
    growthRate: 1.5,
    traits: ['sound-reactive', 'melodic', 'resonant'],
    specialAbilities: ['Sound visualization', 'Harmonic resonance'],
    rarity: 'uncommon'
  },
  {
    id: 'culinaria_herba',
    name: 'Culinary Herb',
    scientificName: 'Culinaria Herba',
    description: 'Thrives when historical recipes are cooked nearby, absorbing culinary energy.',
    color: '#f59e0b',
    baseHeight: 10,
    growthRate: 2.0,
    traits: ['recipe-enhanced', 'flavorful', 'nutrient-rich'],
    specialAbilities: ['Culinary absorption', 'Flavor sensing'],
    rarity: 'rare'
  },
  {
    id: 'mutatis_virens',
    name: 'Mutable Green',
    scientificName: 'Mutatis Virens',
    description: 'Changes form and color based on environmental factors and user interactions.',
    color: '#3b82f6',
    baseHeight: 20,
    growthRate: 0.8,
    traits: ['evolving', 'adaptive', 'transformative'],
    specialAbilities: ['Shape shifting', 'Color adaptation'],
    rarity: 'epic'
  },
  {
    id: 'luminis_planta',
    name: 'Luminous Plant',
    scientificName: 'Luminis Planta',
    description: 'Emits soft bioluminescent light that changes based on time of day and soundscape.',
    color: '#ec4899',
    baseHeight: 18,
    growthRate: 1.0,
    traits: ['bioluminescent', 'glowing', 'light-sensitive'],
    specialAbilities: ['Light emission', 'Glow adaptation'],
    rarity: 'legendary'
  }
]

export const PLANT_TRAITS = [
  {
    id: 'bioluminescent',
    name: 'Bioluminescent',
    description: 'Plant emits soft light in darkness',
    icon: '✨',
    color: '#f59e0b',
    requirements: { level: 5 }
  },
  {
    id: 'crystalline',
    name: 'Crystalline',
    description: 'Leaves transform into crystal structures',
    icon: '💎',
    color: '#8b5cf6',
    requirements: { level: 10 }
  },
  {
    id: 'musical',
    name: 'Musical',
    description: 'Plant responds to sound with harmonic vibrations',
    icon: '🎵',
    color: '#10b981',
    requirements: { level: 15 }
  },
  {
    id: 'seasonal',
    name: 'Seasonal',
    description: 'Changes appearance with real-world seasons',
    icon: '🍂',
    color: '#ef4444',
    requirements: { level: 20 }
  },
  {
    id: 'time_traveler',
    name: 'Time Traveler',
    description: 'Shows characteristics of different historical periods',
    icon: '⏳',
    color: '#3b82f6',
    requirements: { level: 25, traits: ['historical'] }
  },
  {
    id: 'sound_conductor',
    name: 'Sound Conductor',
    description: 'Amplifies and modifies surrounding sounds',
    icon: '🎶',
    color: '#8b5cf6',
    requirements: { level: 15, traits: ['musical'] }
  },
  {
    id: 'culinary_expert',
    name: 'Culinary Expert',
    description: 'Enhances nearby cooking with special properties',
    icon: '🍳',
    color: '#f59e0b',
    requirements: { level: 12, recipesCooked: 50 }
  }
]

export const EVOLUTION_STAGES = [
  {
    level: 0,
    name: 'Seed',
    icon: '🌱',
    description: 'Newly planted seed, full of potential',
    growthRequirement: 0
  },
  {
    level: 5,
    name: 'Sprout',
    icon: '🪴',
    description: 'First leaves appear, beginning to show personality',
    growthRequirement: 100
  },
  {
    level: 10,
    name: 'Young Plant',
    icon: '🌿',
    description: 'Sturdy growth, developing unique characteristics',
    growthRequirement: 500
  },
  {
    level: 15,
    name: 'Mature Plant',
    icon: '🌳',
    description: 'Full foliage, ready for first mutation',
    growthRequirement: 1500
  },
  {
    level: 20,
    name: 'Ancient Plant',
    icon: '🎋',
    description: 'Wise and powerful, with magical properties',
    growthRequirement: 5000
  },
  {
    level: 25,
    name: 'Legendary Flora',
    icon: '🔮',
    description: 'Mythical plant with reality-bending abilities',
    growthRequirement: 15000
  }
]
