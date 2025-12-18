export interface Plant {
  id?: string
  userId?: string
  name: string
  species: string
  health: number
  hydration: number
  nutrients: number
  height: number
  leafCount: number
  age: number
  level: number
  color: string
  hasFlowers: boolean
  traits: PlantTrait[]
  energy: number
  lastCared: string
  createdAt?: string
}

export interface PlantTrait {
  name: string
  icon: string
  description?: string
  unlockedAt?: string
}

export interface PlantMutation {
  id: string
  name: string
  description: string
  cost: number
  icon: string
  color: string
  unlocked: boolean
  requirements: {
    level: number
    traits?: string[]
  }
}

export interface CareAction {
  id: string
  name: string
  icon: string
  description: string
  effect: {
    health?: number
    hydration?: number
    nutrients?: number
    energy?: number
  }
  cost: number
  cooldown: number // seconds
}

export interface PlantEvolutionStage {
  level: number
  name: string
  icon: string
  description: string
  unlocks: string[]
}
