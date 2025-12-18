import { useState, useEffect } from 'react'
import useWebSocket from './useWebSocket'

const usePlantGrowth = () => {
  const [plantState, setPlantState] = useState(() => {
    // Load from localStorage or create initial state
    const saved = localStorage.getItem('chronoGardenPlant')
    if (saved) {
      return JSON.parse(saved)
    }
    
    return {
      name: 'Chrono Sprout',
      species: 'Temporalis Verdantia',
      health: 100,
      hydration: 80,
      nutrients: 70,
      height: 15, // cm
      leafCount: 8,
      age: 1, // days
      level: 1,
      color: '#10b981',
      hasFlowers: false,
      traits: [],
      energy: 100,
      lastCared: new Date().toISOString(),
    }
  })

  const { sendPlantUpdate } = useWebSocket()

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('chronoGardenPlant', JSON.stringify(plantState))
    
    // Send update to server via WebSocket
    sendPlantUpdate(plantState)
  }, [plantState, sendPlantUpdate])

  // Simulate natural decay over time
  useEffect(() => {
    const interval = setInterval(() => {
      setPlantState(prev => {
        const hoursSinceCare = (new Date() - new Date(prev.lastCared)) / (1000 * 60 * 60)
        
        return {
          ...prev,
          hydration: Math.max(0, prev.hydration - hoursSinceCare * 5),
          nutrients: Math.max(0, prev.nutrients - hoursSinceCare * 3),
          health: Math.max(0, prev.health - hoursSinceCare * 2),
          energy: Math.min(100, prev.energy + 0.1), // Energy recharges slowly
        }
      })
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  const waterPlant = () => {
    setPlantState(prev => ({
      ...prev,
      hydration: Math.min(100, prev.hydration + 25),
      health: Math.min(100, prev.health + 5),
      energy: Math.max(0, prev.energy - 5),
      lastCared: new Date().toISOString(),
    }))
  }

  const feedPlant = (amount) => {
    setPlantState(prev => ({
      ...prev,
      nutrients: Math.min(100, prev.nutrients + amount),
      health: Math.min(100, prev.health + 3),
      energy: Math.max(0, prev.energy - 10),
      lastCared: new Date().toISOString(),
    }))
  }

  const mutatePlant = (mutationType) => {
    setPlantState(prev => {
      const newTraits = [...prev.traits]
      let newColor = prev.color
      let newHasFlowers = prev.hasFlowers
      let newLevel = prev.level + 1

      switch(mutationType) {
        case 'bioluminescent':
          newTraits.push({ name: 'Bioluminescent', icon: '✨' })
          newColor = '#f59e0b'
          break
        case 'crystalline':
          newTraits.push({ name: 'Crystalline', icon: '💎' })
          newColor = '#8b5cf6'
          break
        case 'musical':
          newTraits.push({ name: 'Musical', icon: '🎵' })
          newColor = '#10b981'
          break
        case 'seasonal':
          newTraits.push({ name: 'Seasonal', icon: '🍂' })
          newColor = '#ef4444'
          newHasFlowers = true
          break
      }

      return {
        ...prev,
        traits: newTraits,
        color: newColor,
        hasFlowers: newHasFlowers,
        level: newLevel,
        height: prev.height + 5,
        leafCount: prev.leafCount + 2,
        energy: Math.max(0, prev.energy - 50),
      }
    })
  }

  const updateFromRecipe = (recipe) => {
    // Update plant based on cooked recipe
    setPlantState(prev => ({
      ...prev,
      nutrients: Math.min(100, prev.nutrients + 15),
      health: Math.min(100, prev.health + 10),
      height: prev.height + 1,
      level: prev.level + 0.5,
    }))
  }

  const updateFromSoundscape = (soundscape) => {
    // Update plant based on soundscape activity
    setPlantState(prev => ({
      ...prev,
      health: Math.min(100, prev.health + 2),
      leafCount: prev.leafCount + (soundscape.particleCount > 5000 ? 1 : 0),
    }))
  }

  return {
    plantState,
    waterPlant,
    feedPlant,
    mutatePlant,
    updateFromRecipe,
    updateFromSoundscape,
  }
}

export default usePlantGrowth
