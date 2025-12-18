import React, { useState } from 'react'
import toast from 'react-hot-toast'
import useAudio from '../../hooks/useAudio'

function SoundParticle() {
  const { addSoundParticle } = useAudio()
  const [selectedSound, setSelectedSound] = useState('chime')
  const [intensity, setIntensity] = useState(50)
  const [position, setPosition] = useState({ x: 50, y: 50 })

  const soundTypes = [
    { id: 'chime', name: 'Chime', icon: '🔔', color: '#f59e0b' },
    { id: 'wave', name: 'Wave', icon: '🌊', color: '#3b82f6' },
    { id: 'wind', name: 'Wind', icon: '🍃', color: '#10b981' },
    { id: 'crystal', name: 'Crystal', icon: '✨', color: '#8b5cf6' },
    { id: 'earth', name: 'Earth', icon: '🌍', color: '#92400e' },
    { id: 'fire', name: 'Fire', icon: '🔥', color: '#ef4444' },
  ]

  const handlePositionSelect = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setPosition({ x, y })
  }

  const handleAddSound = () => {
    const soundData = {
      type: selectedSound,
      intensity,
      position,
      timestamp: new Date().toISOString()
    }
    
    addSoundParticle(soundData)
    toast.success('Sound particle added to the global canvas!')
  }

  const playPreview = () => {
    // In a real app, this would play a preview of the selected sound
    toast('Previewing sound...', { icon: '🎵' })
  }

  return (
    <div className="card h-full">
      <h2 className="text-2xl font-bold mb-6">Add Sound Particle</h2>

      {/* Sound Type Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Select Sound Type</h3>
        <div className="grid grid-cols-3 gap-2">
          {soundTypes.map((sound) => (
            <button
              key={sound.id}
              onClick={() => setSelectedSound(sound.id)}
              className={`p-4 rounded-lg text-center transition-all ${
                selectedSound === sound.id 
                  ? 'ring-2 ring-primary bg-primary/10' 
                  : 'bg-bg-dark hover:bg-bg-light'
              }`}
              style={{ borderTop: `4px solid ${sound.color}` }}
            >
              <div className="text-2xl mb-2">{sound.icon}</div>
              <div className="text-sm font-medium">{sound.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Intensity Control */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <h3 className="font-bold">Intensity</h3>
          <span className="text-primary font-bold">{intensity}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={intensity}
          onChange={(e) => setIntensity(parseInt(e.target.value))}
          className="w-full h-2 bg-bg-dark rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
        />
        <div className="flex justify-between text-xs text-text-muted mt-1">
          <span>Subtle</span>
          <span>Powerful</span>
        </div>
      </div>

      {/* Position Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Position on Canvas</h3>
        <div 
          className="relative h-48 bg-bg-dark rounded-lg cursor-crosshair mb-3"
          onClick={handlePositionSelect}
        >
          {/* Grid */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 10 }).map((_, i) => (
              <React.Fragment key={i}>
                <div 
                  className="absolute w-full h-px bg-white"
                  style={{ top: `${i * 10}%` }}
                />
                <div 
                  className="absolute h-full w-px bg-white"
                  style={{ left: `${i * 10}%` }}
                />
              </React.Fragment>
            ))}
          </div>
          
          {/* Selected Position */}
          <div 
            className="absolute w-6 h-6 -ml-3 -mt-3 rounded-full bg-primary ring-4 ring-primary/30 animate-pulse"
            style={{ 
              left: `${position.x}%`,
              top: `${position.y}%`
            }}
          />
          
          {/* Region Labels */}
          <div className="absolute top-2 left-2 text-xs opacity-50">Asia</div>
          <div className="absolute top-2 right-2 text-xs opacity-50">Americas</div>
          <div className="absolute bottom-2 left-2 text-xs opacity-50">Africa</div>
          <div className="absolute bottom-2 right-2 text-xs opacity-50">Europe</div>
        </div>
        <div className="text-sm text-text-muted text-center">
          Click anywhere to position your sound
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button 
          onClick={playPreview}
          className="w-full btn btn-outline"
        >
          <span>🎧</span>
          <span>Preview Sound</span>
        </button>
        
        <button 
          onClick={handleAddSound}
          className="w-full btn btn-primary"
        >
          <span>✨</span>
          <span>Add to Global Canvas</span>
        </button>
      </div>

      {/* Stats */}
      <div className="mt-6 pt-6 border-t border-bg-light">
        <div className="text-center">
          <div className="text-2xl font-bold mb-1">12,847</div>
          <div className="text-sm text-text-muted">Sound particles added today</div>
        </div>
      </div>
    </div>
  )
}

export default SoundParticle
