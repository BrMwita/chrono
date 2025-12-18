import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import useWebSocket from '../../hooks/useWebSocket'

function GlobalSoundscape() {
  const { soundscapeData } = useWebSocket()
  const [timeOfDay, setTimeOfDay] = useState('day')
  const [activeRegions, setActiveRegions] = useState([])

  const regions = [
    { id: 'asia', name: 'Asia', x: 75, y: 40, color: '#10b981' },
    { id: 'europe', name: 'Europe', x: 50, y: 30, color: '#3b82f6' },
    { id: 'americas', name: 'Americas', x: 25, y: 45, color: '#ef4444' },
    { id: 'africa', name: 'Africa', x: 50, y: 55, color: '#f59e0b' },
    { id: 'oceania', name: 'Oceania', x: 85, y: 70, color: '#8b5cf6' },
  ]

  const soundTypes = [
    { type: 'chime', color: '#f59e0b', icon: '🔔' },
    { type: 'wave', color: '#3b82f6', icon: '🌊' },
    { type: 'wind', color: '#10b981', icon: '🍃' },
    { type: 'crystal', color: '#8b5cf6', icon: '✨' },
  ]

  useEffect(() => {
    // Determine time of day based on actual time
    const hour = new Date().getHours()
    if (hour >= 6 && hour < 18) {
      setTimeOfDay('day')
    } else if (hour >= 18 && hour < 20) {
      setTimeOfDay('dusk')
    } else {
      setTimeOfDay('night')
    }

    // Simulate active regions
    const interval = setInterval(() => {
      setActiveRegions(
        regions.filter(() => Math.random() > 0.5).map(r => r.id)
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getTimeOfDayColor = () => {
    switch(timeOfDay) {
      case 'day': return 'from-blue-400/20 to-emerald-400/20'
      case 'dusk': return 'from-orange-400/20 to-purple-400/20'
      case 'night': return 'from-indigo-900/20 to-blue-900/20'
      default: return 'from-blue-400/20 to-emerald-400/20'
    }
  }

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Global Sound Canvas</h2>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-dark">
          <span className={`w-2 h-2 rounded-full ${
            timeOfDay === 'day' ? 'bg-yellow-500' : 
            timeOfDay === 'dusk' ? 'bg-orange-500' : 'bg-blue-500'
          }`}></span>
          <span className="text-sm capitalize">{timeOfDay}</span>
        </div>
      </div>

      {/* Sound Canvas Visualization */}
      <div className={`relative h-96 rounded-xl mb-6 overflow-hidden bg-gradient-to-br ${getTimeOfDayColor()}`}>
        {/* Time of day indicator */}
        <div className="absolute top-4 right-4">
          {timeOfDay === 'day' && <span className="text-3xl">☀️</span>}
          {timeOfDay === 'dusk' && <span className="text-3xl">🌆</span>}
          {timeOfDay === 'night' && <span className="text-3xl">🌙</span>}
        </div>

        {/* Regions */}
        {regions.map((region) => (
          <motion.div
            key={region.id}
            className="absolute"
            style={{
              left: `${region.x}%`,
              top: `${region.y}%`,
            }}
            animate={{
              scale: activeRegions.includes(region.id) ? [1, 1.2, 1] : 1,
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div 
              className="relative group cursor-pointer"
              title={`${region.name} - ${Math.floor(Math.random() * 100)} active sounds`}
            >
              <div 
                className="w-16 h-16 rounded-full opacity-20"
                style={{ backgroundColor: region.color }}
              ></div>
              <div 
                className="absolute inset-0 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: region.color }}
              >
                {region.name.charAt(0)}
              </div>
              
              {/* Active sounds indicator */}
              {activeRegions.includes(region.id) && (
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs animate-pulse">
                  🔊
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Sound particles animation */}
        {Array.from({ length: 20 }).map((_, i) => {
          const soundType = soundTypes[Math.floor(Math.random() * soundTypes.length)]
          return (
            <motion.div
              key={i}
              className="absolute w-8 h-8 rounded-full opacity-30"
              style={{
                backgroundColor: soundType.color,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 100 - 50, 0],
                y: [0, Math.random() * 100 - 50, 0],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          )
        })}
      </div>

      {/* Sound Type Legend */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Sound Types Active</h3>
        <div className="flex flex-wrap gap-3">
          {soundTypes.map((sound) => (
            <div key={sound.type} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-dark">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: sound.color }}
              ></div>
              <span>{sound.icon}</span>
              <span className="text-sm capitalize">{sound.type}</span>
              <span className="text-xs text-text-muted">
                ({Math.floor(Math.random() * 1000)})
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-3 rounded-lg bg-bg-dark text-center">
          <div className="text-2xl font-bold">{soundscapeData?.particleCount || '0'}</div>
          <div className="text-sm text-text-muted">Active Sounds</div>
        </div>
        <div className="p-3 rounded-lg bg-bg-dark text-center">
          <div className="text-2xl font-bold">42</div>
          <div className="text-sm text-text-muted">Countries</div>
        </div>
        <div className="p-3 rounded-lg bg-bg-dark text-center">
          <div className="text-2xl font-bold">24/7</div>
          <div className="text-sm text-text-muted">Live Stream</div>
        </div>
        <div className="p-3 rounded-lg bg-bg-dark text-center">
          <div className="text-2xl font-bold">5.2k</div>
          <div className="text-sm text-text-muted">Listeners</div>
        </div>
      </div>
    </div>
  )
}

export default GlobalSoundscape
