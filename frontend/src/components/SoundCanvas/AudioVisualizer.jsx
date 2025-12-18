import React, { useState, useRef, useEffect } from 'react'
import useAudio from '../../hooks/useAudio'

function AudioVisualizer() {
  const { isPlaying, togglePlayback, currentMix } = useAudio()
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const [volume, setVolume] = useState(70)
  const [analyzerData, setAnalyzerData] = useState([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    const drawVisualizer = () => {
      // Clear canvas
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)'
      ctx.fillRect(0, 0, width, height)

      // Generate simulated frequency data
      const frequencies = Array.from({ length: 128 }, () => Math.random() * 255)
      setAnalyzerData(frequencies)

      // Draw frequency bars
      const barWidth = width / frequencies.length
      const gradient = ctx.createLinearGradient(0, 0, width, 0)
      gradient.addColorStop(0, '#10b981')
      gradient.addColorStop(0.5, '#8b5cf6')
      gradient.addColorStop(1, '#f59e0b')

      frequencies.forEach((freq, i) => {
        const barHeight = (freq / 255) * height * 0.6
        const x = i * barWidth
        const y = height - barHeight

        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth - 1, barHeight)

        // Add glow effect
        ctx.shadowColor = '#10b981'
        ctx.shadowBlur = 10
        ctx.fillRect(x, y, barWidth - 1, barHeight)
        ctx.shadowBlur = 0
      })

      // Draw waveform
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.8)'
      ctx.lineWidth = 2

      const points = 200
      for (let i = 0; i < points; i++) {
        const x = (i / points) * width
        const noise = Math.sin(i * 0.1 + Date.now() * 0.001) * 0.5
        const y = height / 2 + Math.sin(i * 0.1 + Date.now() * 0.005) * 30 + noise * 20

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      animationRef.current = requestAnimationFrame(drawVisualizer)
    }

    drawVisualizer()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const handleVolumeChange = (e) => {
    setVolume(e.target.value)
    // In a real app, this would update the audio context volume
  }

  const soundMixes = [
    { id: 'calm', name: 'Calm Ambience', icon: '🧘', color: '#10b981' },
    { id: 'energetic', name: 'Energetic Mix', icon: '⚡', color: '#f59e0b' },
    { id: 'mystical', name: 'Mystical Soundscape', icon: '🔮', color: '#8b5cf6' },
    { id: 'natural', name: 'Natural Sounds', icon: '🌿', color: '#3b82f6' },
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Audio Visualizer</h2>
        <div className="flex items-center gap-3">
          <div className="text-sm text-text-muted">Live Mix</div>
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
        </div>
      </div>

      {/* Canvas Visualizer */}
      <div className="mb-6">
        <canvas
          ref={canvasRef}
          width={800}
          height={200}
          className="w-full h-48 bg-bg-dark rounded-lg"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Playback Controls */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Playback</h3>
            <div className="text-sm text-primary">{currentMix}</div>
          </div>
          
          <div className="flex items-center justify-center gap-4">
            <button className="p-3 rounded-full bg-bg-dark hover:bg-bg-light">
              <span className="text-xl">⏮️</span>
            </button>
            
            <button
              onClick={togglePlayback}
              className="p-4 rounded-full bg-primary hover:bg-primary-dark text-2xl"
            >
              {isPlaying ? '⏸️' : '▶️'}
            </button>
            
            <button className="p-3 rounded-full bg-bg-dark hover:bg-bg-light">
              <span className="text-xl">⏭️</span>
            </button>
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Volume</h3>
            <div className="text-sm text-primary">{volume}%</div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xl">🔈</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-2 bg-bg-dark rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            />
            <span className="text-xl">🔊</span>
          </div>
        </div>

        {/* Sound Mix Selection */}
        <div className="flex-1">
          <h3 className="font-bold mb-4">Sound Mixes</h3>
          <div className="grid grid-cols-2 gap-2">
            {soundMixes.map((mix) => (
              <button
                key={mix.id}
                className={`p-3 rounded-lg text-center transition-all ${
                  currentMix === mix.id 
                    ? 'ring-2 ring-primary bg-primary/10' 
                    : 'bg-bg-dark hover:bg-bg-light'
                }`}
                style={{ borderLeft: `4px solid ${mix.color}` }}
                onClick={() => {/* Set current mix */}}
              >
                <div className="text-lg mb-1">{mix.icon}</div>
                <div className="text-xs font-medium">{mix.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Frequency Analysis */}
      <div className="mt-6 pt-6 border-t border-bg-light">
        <h3 className="font-bold mb-3">Frequency Analysis</h3>
        <div className="flex items-end h-12 gap-1">
          {analyzerData.slice(0, 32).map((value, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t transition-all"
              style={{
                height: `${(value / 255) * 100}%`,
                opacity: 0.7 + (value / 255) * 0.3
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default AudioVisualizer
