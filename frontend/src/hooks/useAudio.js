import { useState, useEffect, useRef } from 'react'
import useWebSocket from './useWebSocket'

const useAudio = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentMix, setCurrentMix] = useState('calm')
  const { sendSoundParticle } = useWebSocket()
  const audioContextRef = useRef(null)
  const gainNodeRef = useRef(null)

  useEffect(() => {
    // Initialize audio context on user interaction
    const initAudio = () => {
      if (!audioContextRef.current) {
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext
          audioContextRef.current = new AudioContext()
          gainNodeRef.current = audioContextRef.current.createGain()
          gainNodeRef.current.connect(audioContextRef.current.destination)
          gainNodeRef.current.gain.value = volume
        } catch (err) {
          console.warn('Web Audio API not supported:', err)
        }
      }
    }

    // Initialize on first user interaction
    const handleFirstInteraction = () => {
      initAudio()
      document.removeEventListener('click', handleFirstInteraction)
    }

    document.addEventListener('click', handleFirstInteraction)

    return () => {
      document.removeEventListener('click', handleFirstInteraction)
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close()
      }
    }
  }, [volume])

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
    
    if (audioContextRef.current) {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume()
      }
    }

    // In a real app, this would start/stop audio playback
    console.log(isPlaying ? 'Pausing playback' : 'Starting playback')
  }

  const playSound = (type, intensity = 0.5) => {
    if (!audioContextRef.current) return

    const oscillator = audioContextRef.current.createOscillator()
    const gainNode = audioContextRef.current.createGain()

    // Configure based on sound type
    switch(type) {
      case 'chime':
        oscillator.type = 'sine'
        oscillator.frequency.value = 523.25 // C5
        break
      case 'wave':
        oscillator.type = 'sine'
        oscillator.frequency.value = 220 // A3
        break
      case 'wind':
        oscillator.type = 'triangle'
        oscillator.frequency.value = 329.63 // E4
        break
      case 'crystal':
        oscillator.type = 'sine'
        oscillator.frequency.value = 659.25 // E5
        break
      default:
        oscillator.type = 'sine'
        oscillator.frequency.value = 440 // A4
    }

    // Configure envelope
    const now = audioContextRef.current.currentTime
    gainNode.gain.setValueAtTime(0, now)
    gainNode.gain.linearRampToValueAtTime(intensity, now + 0.1)
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 2)

    oscillator.connect(gainNode)
    gainNode.connect(gainNodeRef.current)

    oscillator.start()
    oscillator.stop(now + 2)
  }

  const addSoundParticle = (particle) => {
    sendSoundParticle(particle)
    playSound(particle.type, particle.intensity / 100)
  }

  const updateVolume = (newVolume) => {
    setVolume(newVolume / 100)
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = newVolume / 100
    }
  }

  const changeMix = (mixId) => {
    setCurrentMix(mixId)
    // In a real app, this would load a new audio mix
    console.log('Changing mix to:', mixId)
  }

  return {
    isPlaying,
    volume,
    currentMix,
    togglePlayback,
    playSound,
    addSoundParticle,
    updateVolume,
    changeMix,
  }
}

export default useAudio
