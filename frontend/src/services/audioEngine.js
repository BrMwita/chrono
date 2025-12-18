class AudioEngine {
  constructor() {
    this.audioContext = null
    this.gainNode = null
    this.oscillators = new Map()
    this.soundBuffers = new Map()
    this.isInitialized = false
    this.masterVolume = 0.7
    this.currentMix = null
    this.activeSounds = new Set()
  }

  initialize() {
    if (this.isInitialized) return

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      this.audioContext = new AudioContext()
      this.gainNode = this.audioContext.createGain()
      this.gainNode.connect(this.audioContext.destination)
      this.gainNode.gain.value = this.masterVolume
      
      this.isInitialized = true
      console.log('Audio engine initialized')
    } catch (error) {
      console.error('Failed to initialize audio engine:', error)
    }
  }

  // Initialize on user interaction (browser policy)
  initializeOnInteraction() {
    const initialize = () => {
      this.initialize()
      document.removeEventListener('click', initialize)
      document.removeEventListener('touchstart', initialize)
      document.removeEventListener('keydown', initialize)
    }

    document.addEventListener('click', initialize)
    document.addEventListener('touchstart', initialize)
    document.addEventListener('keydown', initialize)
  }

  setVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume))
    if (this.gainNode) {
      this.gainNode.gain.value = this.masterVolume
    }
  }

  playSound(type, options = {}) {
    if (!this.isInitialized || !this.audioContext) {
      console.warn('Audio engine not initialized')
      return null
    }

    const config = {
      frequency: 440,
      duration: 2,
      attack: 0.1,
      decay: 0.3,
      sustain: 0.5,
      release: 0.5,
      type: 'sine',
      volume: 0.5,
      pan: 0,
      ...options,
      ...this.getSoundPreset(type)
    }

    const now = this.audioContext.currentTime

    // Create oscillator
    const oscillator = this.audioContext.createOscillator()
    oscillator.type = config.type
    oscillator.frequency.setValueAtTime(config.frequency, now)

    // Create gain node for envelope
    const gainNode = this.audioContext.createGain()
    
    // ADSR envelope
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(config.volume, now + config.attack)
    gainNode.gain.exponentialRampToValueAtTime(config.sustain * config.volume, now + config.attack + config.decay)
    gainNode.gain.setValueAtTime(config.sustain * config.volume, now + config.duration - config.release)
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + config.duration)

    // Create panner if needed
    if (config.pan !== 0) {
      const panner = this.audioContext.createStereoPanner()
      panner.pan.value = config.pan
      oscillator.connect(panner)
      panner.connect(gainNode)
    } else {
      oscillator.connect(gainNode)
    }

    gainNode.connect(this.gainNode)

    // Start and stop
    oscillator.start(now)
    oscillator.stop(now + config.duration)

    // Clean up
    oscillator.onended = () => {
      oscillator.disconnect()
      gainNode.disconnect()
      this.activeSounds.delete(oscillator)
    }

    this.activeSounds.add(oscillator)
    return oscillator
  }

  getSoundPreset(type) {
    const presets = {
      chime: {
        frequency: 523.25, // C5
        type: 'sine',
        attack: 0.05,
        decay: 0.2,
        sustain: 0.3,
        release: 2,
        duration: 2.5
      },
      wave: {
        frequency: 220, // A3
        type: 'sine',
        attack: 0.5,
        decay: 1,
        sustain: 0.7,
        release: 3,
        duration: 4.5
      },
      wind: {
        frequency: 329.63, // E4
        type: 'triangle',
        attack: 0.3,
        decay: 0.5,
        sustain: 0.4,
        release: 4,
        duration: 5
      },
      crystal: {
        frequency: 659.25, // E5
        type: 'sine',
        attack: 0.01,
        decay: 0.1,
        sustain: 0.8,
        release: 1,
        duration: 1.5
      },
      earth: {
        frequency: 110, // A2
        type: 'sawtooth',
        attack: 0.2,
        decay: 0.8,
        sustain: 0.6,
        release: 2,
        duration: 3
      },
      fire: {
        frequency: 880, // A5
        type: 'square',
        attack: 0.1,
        decay: 0.3,
        sustain: 0.9,
        release: 0.5,
        duration: 1
      }
    }

    return presets[type] || presets.chime
  }

  playSoundscape(mixId) {
    if (this.currentMix === mixId) return

    this.stopSoundscape()
    this.currentMix = mixId

    const mixes = {
      calm: [
        { type: 'wind', interval: 3000, pan: -0.5 },
        { type: 'chime', interval: 5000, pan: 0.5 },
        { type: 'wave', interval: 7000, pan: 0 }
      ],
      energetic: [
        { type: 'crystal', interval: 1000, pan: -0.3 },
        { type: 'fire', interval: 1500, pan: 0.3 },
        { type: 'chime', interval: 2000, pan: 0 }
      ],
      mystical: [
        { type: 'crystal', interval: 2000, pan: -0.7 },
        { type: 'wind', interval: 3000, pan: 0.7 },
        { type: 'earth', interval: 5000, pan: 0 }
      ],
      natural: [
        { type: 'wind', interval: 4000, pan: -1 },
        { type: 'wave', interval: 6000, pan: 1 },
        { type: 'earth', interval: 8000, pan: 0 }
      ]
    }

    const mix = mixes[mixId] || mixes.calm
    mix.forEach(sound => {
      const playSound = () => {
        this.playSound(sound.type, { pan: sound.pan, volume: 0.3 })
      }
      
      playSound()
      const intervalId = setInterval(playSound, sound.interval)
      this.activeSounds.add(intervalId)
    })
  }

  stopSoundscape() {
    // Stop all intervals
    this.activeSounds.forEach(item => {
      if (typeof item === 'number') {
        clearInterval(item)
      }
    })

    // Stop all oscillators
    this.activeSounds.forEach(item => {
      if (item.stop) {
        item.stop()
      }
    })

    this.activeSounds.clear()
    this.currentMix = null
  }

  createMelody(notes, tempo = 120) {
    if (!this.isInitialized) return

    const noteDuration = 60 / tempo
    const now = this.audioContext.currentTime

    notes.forEach((note, index) => {
      const time = now + index * noteDuration
      
      setTimeout(() => {
        this.playSound('chime', {
          frequency: this.noteToFrequency(note),
          duration: noteDuration * 0.9,
          volume: 0.4
        })
      }, index * noteDuration * 1000)
    })
  }

  noteToFrequency(note) {
    const notes = {
      'C4': 261.63,
      'D4': 293.66,
      'E4': 329.63,
      'F4': 349.23,
      'G4': 392.00,
      'A4': 440.00,
      'B4': 493.88,
      'C5': 523.25,
    }
    return notes[note] || 440
  }

  stopAll() {
    this.stopSoundscape()
  }

  destroy() {
    this.stopAll()
    if (this.audioContext) {
      this.audioContext.close()
    }
    this.isInitialized = false
  }
}

// Create singleton instance
const audioEngine = new AudioEngine()
export default audioEngine
