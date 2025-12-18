import React, { useState } from 'react'
import { motion } from 'framer-motion'

function PlantEvolution({ plantState, onMutate }) {
  const [selectedMutation, setSelectedMutation] = useState(null)

  const mutations = [
    {
      id: 'bioluminescent',
      name: 'Bioluminescent',
      description: 'Plant emits soft light in darkness',
      cost: 100,
      icon: '✨',
      color: '#f59e0b',
      unlocked: plantState.level >= 5
    },
    {
      id: 'crystalline',
      name: 'Crystalline',
      description: 'Leaves transform into crystal structures',
      cost: 150,
      icon: '💎',
      color: '#8b5cf6',
      unlocked: plantState.level >= 10
    },
    {
      id: 'musical',
      name: 'Musical',
      description: 'Plant responds to sound with harmonic vibrations',
      cost: 200,
      icon: '🎵',
      color: '#10b981',
      unlocked: plantState.level >= 15
    },
    {
      id: 'seasonal',
      name: 'Seasonal',
      description: 'Changes appearance with real-world seasons',
      cost: 250,
      icon: '🍂',
      color: '#ef4444',
      unlocked: plantState.level >= 20
    }
  ]

  const evolutionStages = [
    { level: 0, name: 'Seed', icon: '🌱', description: 'Newly planted' },
    { level: 5, name: 'Sprout', icon: '🪴', description: 'First leaves appear' },
    { level: 10, name: 'Young Plant', icon: '🌿', description: 'Sturdy growth' },
    { level: 15, name: 'Mature Plant', icon: '🌳', description: 'Full foliage' },
    { level: 20, name: 'Ancient Plant', icon: '🎋', description: 'Magical properties' },
  ]

  const handleMutate = () => {
    if (selectedMutation) {
      onMutate(selectedMutation)
      setSelectedMutation(null)
    }
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">Plant Evolution</h2>

      {/* Evolution Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Evolution Progress</h3>
          <div className="text-primary font-bold">Level {plantState.level}</div>
        </div>
        
        <div className="relative">
          {/* Progress bar */}
          <div className="h-2 bg-bg-dark rounded-full overflow-hidden mb-8">
            <div 
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${(plantState.level % 5) * 20}%` }}
            ></div>
          </div>

          {/* Evolution stages */}
          <div className="flex justify-between relative -top-6">
            {evolutionStages.map((stage, index) => (
              <div key={stage.level} className="flex flex-col items-center">
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-2 transition-all ${
                    plantState.level >= stage.level 
                      ? 'bg-primary scale-110' 
                      : 'bg-bg-dark'
                  }`}
                >
                  {stage.icon}
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold">{stage.name}</div>
                  <div className="text-xs text-text-muted">Lvl {stage.level}</div>
                </div>
                {index < evolutionStages.length - 1 && (
                  <div 
                    className={`absolute h-0.5 w-1/4 top-6 ${
                      plantState.level > stage.level ? 'bg-primary' : 'bg-bg-dark'
                    }`}
                    style={{ left: `${25 * (index + 1)}%` }}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mutations */}
      <div>
        <h3 className="font-bold mb-4">Available Mutations</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {mutations.map((mutation) => (
            <button
              key={mutation.id}
              onClick={() => setSelectedMutation(mutation.id)}
              className={`p-4 rounded-lg text-left transition-all ${
                selectedMutation === mutation.id
                  ? 'ring-2 ring-primary bg-primary/10'
                  : mutation.unlocked
                  ? 'bg-bg-dark hover:bg-bg-light'
                  : 'bg-bg-dark opacity-50 cursor-not-allowed'
              }`}
              style={{ borderLeft: `4px solid ${mutation.color}` }}
              disabled={!mutation.unlocked}
            >
              <div className="text-2xl mb-2">{mutation.icon}</div>
              <div className="font-bold mb-1">{mutation.name}</div>
              <div className="text-sm text-text-muted mb-3">{mutation.description}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-1 rounded bg-bg-light">
                  {mutation.cost} XP
                </span>
                {!mutation.unlocked && (
                  <span className="text-xs text-warning">Lvl {mutation.id === 'bioluminescent' ? 5 : 
                    mutation.id === 'crystalline' ? 10 : 
                    mutation.id === 'musical' ? 15 : 20}+
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Mutation Action */}
        {selectedMutation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold mb-1">Apply Mutation</h4>
                <p className="text-sm text-text-muted">
                  This will permanently alter your plant's DNA. The change is irreversible!
                </p>
              </div>
              <button
                onClick={handleMutate}
                className="btn btn-primary"
              >
                <span>🧬</span>
                <span>Apply Mutation</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Current Traits */}
      <div className="mt-8 pt-8 border-t border-bg-light">
        <h3 className="font-bold mb-4">Current Traits</h3>
        <div className="flex flex-wrap gap-2">
          {plantState.traits.map((trait, index) => (
            <div
              key={index}
              className="px-3 py-2 rounded-lg bg-bg-dark flex items-center gap-2"
            >
              <span>{trait.icon}</span>
              <span className="text-sm">{trait.name}</span>
            </div>
          ))}
          {plantState.traits.length === 0 && (
            <div className="text-text-muted text-sm">No special traits yet. Reach higher levels to unlock mutations!</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PlantEvolution
