export interface SoundParticle {
  id?: string
  userId?: string
  type: SoundType
  intensity: number // 0-100
  position: {
    x: number
    y: number
  }
  region?: string
  timestamp: string
  username?: string
}

export type SoundType = 'chime' | 'wave' | 'wind' | 'crystal' | 'earth' | 'fire'

export interface SoundTypeInfo {
  id: SoundType
  name: string
  description: string
  color: string
  frequency: number
  icon: string
}

export interface Soundscape {
  particles: SoundParticle[]
  regions: Record<string, number>
  totalParticles: number
  timeRange: string
  timestamp: string
}

export interface SoundMix {
  id: string
  name: string
  sounds: SoundType[]
  tempo: 'slow' | 'medium' | 'fast'
  volume: number
  description: string
}

export interface AudioSettings {
  masterVolume: number
  soundscapeVolume: number
  effectsVolume: number
  spatialAudio: boolean
  reverb: number
  delay: number
}
