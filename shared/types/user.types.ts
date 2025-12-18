export interface User {
  id: string
  username: string
  email: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface UserProfile extends User {
  stats: {
    recipesGenerated: number
    recipesCooked: number
    soundParticlesAdded: number
    plantLevel: number
    totalPlayTime: number
  }
  achievements: Achievement[]
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'medieval' | 'modern' | 'futuristic'
  soundMix: string
  notifications: {
    plantCare: boolean
    newRecipes: boolean
    soundscapeEvents: boolean
  }
  privacy: {
    showActivity: boolean
    allowPlantWatching: boolean
  }
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt: string
  progress?: number
  maxProgress?: number
}

export interface UserActivity {
  id: string
  userId: string
  activityType: string
  data: Record<string, any>
  timestamp: string
}
