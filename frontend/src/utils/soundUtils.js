// Generate frequency for musical notes
export const noteToFrequency = (note) => {
  const notes = {
    'C0': 16.35, 'C#0': 17.32, 'D0': 18.35, 'D#0': 19.45, 'E0': 20.60,
    'F0': 21.83, 'F#0': 23.12, 'G0': 24.50, 'G#0': 25.96, 'A0': 27.50,
    'A#0': 29.14, 'B0': 30.87, 'C1': 32.70, 'C#1': 34.65, 'D1': 36.71,
    'D#1': 38.89, 'E1': 41.20, 'F1': 43.65, 'F#1': 46.25, 'G1': 49.00,
    'G#1': 51.91, 'A1': 55.00, 'A#1': 58.27, 'B1': 61.74, 'C2': 65.41,
    'C#2': 69.30, 'D2': 73.42, 'D#2': 77.78, 'E2': 82.41, 'F2': 87.31,
    'F#2': 92.50, 'G2': 98.00, 'G#2': 103.83, 'A2': 110.00, 'A#2': 116.54,
    'B2': 123.47, 'C3': 130.81, 'C#3': 138.59, 'D3': 146.83, 'D#3': 155.56,
    'E3': 164.81, 'F3': 174.61, 'F#3': 185.00, 'G3': 196.00, 'G#3': 207.65,
    'A3': 220.00, 'A#3': 233.08, 'B3': 246.94, 'C4': 261.63, 'C#4': 277.18,
    'D4': 293.66, 'D#4': 311.13, 'E4': 329.63, 'F4': 349.23, 'F#4': 369.99,
    'G4': 392.00, 'G#4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'B4': 493.88,
    'C5': 523.25, 'C#5': 554.37, 'D5': 587.33, 'D#5': 622.25, 'E5': 659.25,
    'F5': 698.46, 'F#5': 739.99, 'G5': 783.99, 'G#5': 830.61, 'A5': 880.00,
    'A#5': 932.33, 'B5': 987.77, 'C6': 1046.50, 'C#6': 1108.73, 'D6': 1174.66,
    'D#6': 1244.51, 'E6': 1318.51, 'F6': 1396.91, 'F#6': 1479.98, 'G6': 1567.98,
    'G#6': 1661.22, 'A6': 1760.00, 'A#6': 1864.66, 'B6': 1975.53, 'C7': 2093.00,
    'C#7': 2217.46, 'D7': 2349.32, 'D#7': 2489.02, 'E7': 2637.02, 'F7': 2793.83,
    'F#7': 2959.96, 'G7': 3135.96, 'G#7': 3322.44, 'A7': 3520.00, 'A#7': 3729.31,
    'B7': 3951.07, 'C8': 4186.01
  }
  
  return notes[note] || 440 // Default to A4
}

// Generate a chord progression
export const generateChordProgression = (key = 'C', progression = 'I-IV-V-I') => {
  const chords = {
    'C': { I: ['C4', 'E4', 'G4'], IV: ['F4', 'A4', 'C5'], V: ['G4', 'B4', 'D5'] },
    'G': { I: ['G4', 'B4', 'D5'], IV: ['C5', 'E5', 'G5'], V: ['D5', 'F#5', 'A5'] },
    'D': { I: ['D4', 'F#4', 'A4'], IV: ['G4', 'B4', 'D5'], V: ['A4', 'C#5', 'E5'] },
    'A': { I: ['A4', 'C#5', 'E5'], IV: ['D5', 'F#5', 'A5'], V: ['E5', 'G#5', 'B5'] },
    'E': { I: ['E4', 'G#4', 'B4'], IV: ['A4', 'C#5', 'E5'], V: ['B4', 'D#5', 'F#5'] }
  }

  const keyChords = chords[key] || chords.C
  const progressionPattern = progression.split('-')
  
  return progressionPattern.map(romanNumeral => 
    keyChords[romanNumeral] || keyChords.I
  )
}

// Create ADSR envelope
export const createADSREnvelope = (audioContext, {
  attack = 0.1,
  decay = 0.3,
  sustain = 0.5,
  release = 0.5,
  sustainTime = 1
} = {}) => {
  const now = audioContext.currentTime
  const envelope = {
    attack: { time: now + attack, value: 1 },
    decay: { time: now + attack + decay, value: sustain },
    sustain: { time: now + attack + decay + sustainTime, value: sustain },
    release: { time: now + attack + decay + sustainTime + release, value: 0.001 }
  }

  return envelope
}

// Apply envelope to gain node
export const applyEnvelope = (gainNode, envelope) => {
  const now = gainNode.context.currentTime
  
  gainNode.gain.cancelScheduledValues(now)
  gainNode.gain.setValueAtTime(0, now)
  gainNode.gain.linearRampToValueAtTime(1, envelope.attack.time)
  gainNode.gain.exponentialRampToValueAtTime(
    envelope.decay.value,
    envelope.decay.time
  )
  gainNode.gain.setValueAtTime(
    envelope.sustain.value,
    envelope.sustain.time
  )
  gainNode.gain.exponentialRampToValueAtTime(
    0.001,
    envelope.release.time
  )
}

// Generate white noise
export const generateWhiteNoise = (audioContext, duration = 2) => {
  const bufferSize = audioContext.sampleRate * duration
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }
  
  const source = audioContext.createBufferSource()
  source.buffer = buffer
  return source
}

// Generate pink noise (more natural sounding)
export const generatePinkNoise = (audioContext, duration = 2) => {
  const bufferSize = audioContext.sampleRate * duration
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
  const data = buffer.getChannelData(0)
  
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
  
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1
    b0 = 0.99886 * b0 + white * 0.0555179
    b1 = 0.99332 * b1 + white * 0.0750759
    b2 = 0.96900 * b2 + white * 0.1538520
    b3 = 0.86650 * b3 + white * 0.3104856
    b4 = 0.55000 * b4 + white * 0.5329522
    b5 = -0.7616 * b5 - white * 0.0168980
    data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362
    data[i] *= 0.11 // Scale to [-1, 1]
    b6 = white * 0.115926
  }
  
  const source = audioContext.createBufferSource()
  source.buffer = buffer
  return source
}

// Create a simple filter sweep
export const createFilterSweep = (audioContext, type = 'lowpass', startFreq = 20000, endFreq = 500, duration = 2) => {
  const filter = audioContext.createBiquadFilter()
  filter.type = type
  filter.frequency.setValueAtTime(startFreq, audioContext.currentTime)
  filter.frequency.exponentialRampToValueAtTime(
    endFreq,
    audioContext.currentTime + duration
  )
  return filter
}

// Generate wind-like sound
export const generateWindSound = (audioContext, intensity = 0.5) => {
  const brownNoise = generatePinkNoise(audioContext, 5)
  
  // Create filter for wind effect
  const filter = audioContext.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 500 + intensity * 500
  filter.Q.value = 1
  
  // Create amplitude modulation
  const amGain = audioContext.createGain()
  const amOsc = audioContext.createOscillator()
  amOsc.frequency.value = 0.5 + intensity * 2
  amOsc.connect(amGain.gain)
  
  // Connect everything
  brownNoise.connect(filter)
  filter.connect(amGain)
  amGain.connect(audioContext.destination)
  
  // Start
  amOsc.start()
  brownNoise.start()
  
  // Return nodes for control
  return { brownNoise, filter, amOsc, amGain }
}

// Generate water-like sound
export const generateWaterSound = (audioContext, intensity = 0.5) => {
  const sources = []
  
  // Create multiple oscillators for water effect
  for (let i = 0; i < 3; i++) {
    const osc = audioContext.createOscillator()
    const gain = audioContext.createGain()
    const filter = audioContext.createBiquadFilter()
    
    osc.type = 'sine'
    osc.frequency.value = 200 + i * 100 + intensity * 100
    filter.type = 'lowpass'
    filter.frequency.value = 1000 + intensity * 500
    
    // Random amplitude modulation
    const amGain = audioContext.createGain()
    const amOsc = audioContext.createOscillator()
    amOsc.frequency.value = 3 + Math.random() * 5
    amOsc.connect(amGain.gain)
    
    osc.connect(filter)
    filter.connect(amGain)
    amGain.connect(audioContext.destination)
    
    // Start with delay
    amOsc.start(audioContext.currentTime + i * 0.1)
    osc.start(audioContext.currentTime + i * 0.1)
    
    sources.push({ osc, gain, filter, amOsc, amGain })
  }
  
  return sources
}

// Calculate sound intensity based on distance
export const calculateSoundIntensity = (distance, maxDistance = 10) => {
  const maxVolume = 1
  const minVolume = 0.1
  const volume = maxVolume * (1 - distance / maxDistance)
  return Math.max(minVolume, volume)
}

// Create stereo panning
export const createStereoPan = (audioContext, pan = 0) => {
  const panner = audioContext.createStereoPanner()
  panner.pan.value = Math.max(-1, Math.min(1, pan))
  return panner
}

// Get sound type color
export const getSoundTypeColor = (type) => {
  const colors = {
    chime: '#f59e0b',
    wave: '#3b82f6',
    wind: '#10b981',
    crystal: '#8b5cf6',
    earth: '#92400e',
    fire: '#ef4444'
  }
  
  return colors[type] || colors.chime
}

// Format frequency to musical note
export const frequencyToNote = (freq) => {
  const notes = [
    'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
  ]
  
  if (freq === 0) return 'A4'
  
  const noteNum = 12 * (Math.log(freq / 440) / Math.log(2))
  const noteIndex = Math.round(noteNum) + 69
  const octave = Math.floor(noteIndex / 12) - 1
  const note = notes[noteIndex % 12]
  
  return note + octave
}

// Calculate BPM to milliseconds
export const bpmToMs = (bpm) => {
  return 60000 / bpm
}

// Create a metronome
export const createMetronome = (audioContext, bpm = 120, duration = 60) => {
  const clickBuffer = audioContext.createBuffer(1, 44100 * 0.1, 44100)
  const clickData = clickBuffer.getChannelData(0)
  
  // Create click sound
  for (let i = 0; i < clickData.length; i++) {
    clickData[i] = Math.sin(i * 0.1) * Math.exp(-i * 0.001)
  }
  
  const interval = bpmToMs(bpm)
  let beat = 0
  
  const playClick = () => {
    const source = audioContext.createBufferSource()
    source.buffer = clickBuffer
    
    // Emphasize first beat
    const gainNode = audioContext.createGain()
    gainNode.gain.value = beat === 0 ? 0.8 : 0.4
    
    source.connect(gainNode)
    gainNode.connect(audioContext.destination)
    source.start()
    
    beat = (beat + 1) % 4
  }
  
  const timer = setInterval(playClick, interval)
  
  // Stop after duration
  setTimeout(() => clearInterval(timer), duration * 1000)
  
  return timer
}
