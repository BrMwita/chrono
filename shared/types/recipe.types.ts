export interface Recipe {
  id?: string
  title: string
  era: string
  region: string
  cookingTime: string
  difficulty: 'easy' | 'medium' | 'hard' | 'expert'
  ingredients: string[]
  instructions: string[]
  historicalNote?: string
  modernized?: boolean
  modernizedAt?: string
  originalRecipeId?: string
  savedAt?: string
  savedLocally?: boolean
}

export interface HistoricalPeriod {
  id: string
  name: string
  years: string
  description: string
  regions: string[]
  color: string
  icon: string
}

export interface RecipeGenerationOptions {
  era: string
  region: string
  difficulty?: 'easy' | 'medium' | 'hard' | 'expert'
  cookingTime?: string
  ingredients?: string[]
}

export interface ModernizedRecipe extends Recipe {
  originalRecipeId: string
  modernizedAt: string
  modernNote: string
}
