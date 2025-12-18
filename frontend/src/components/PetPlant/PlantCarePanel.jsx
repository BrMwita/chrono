import React, { useState } from 'react'
import toast from 'react-hot-toast'

function PlantCarePanel({ plantState, onWater, onFeed, activeTab, onTabChange }) {
  const [foodAmount, setFoodAmount] = useState(10)

  const careActions = [
    {
      id: 'water',
      name: 'Water',
      icon: '💧',
      description: 'Hydrate your plant',
      action: onWater,
      cost: 0,
      cooldown: 300, // 5 minutes in seconds
      color: '#3b82f6'
    },
    {
      id: 'feed',
      name: 'Feed',
      icon: '🌱',
      description: 'Provide nutrients',
      action: () => onFeed(foodAmount),
      cost: 5,
      cooldown: 600, // 10 minutes
      color: '#10b981'
    },
    {
      id: 'prune',
      name: 'Prune',
      icon: '✂️',
      description: 'Trim for better growth',
      action: () => toast.success('Plant pruned! Health +5'),
      cost: 10,
      cooldown: 1800, // 30 minutes
      color: '#8b5cf6'
    },
    {
      id: 'talk',
      name: 'Talk',
      icon: '💬',
      description: 'Positive reinforcement',
      action: () => toast('Your plant seems happier!', { icon: '🌿' }),
      cost: 0,
      cooldown: 60, // 1 minute
      color: '#f59e0b'
    }
  ]

  const plantNeeds = [
    { 
      name: 'Water', 
      level: plantState.hydration, 
      optimal: 80, 
      color: '#3b82f6',
      icon: '💧'
    },
    { 
      name: 'Nutrients', 
      level: plantState.nutrients, 
      optimal: 75, 
      color: '#10b981',
      icon: '🌱'
    },
    { 
      name: 'Sunlight', 
      level: 85, // Simulated
      optimal: 90, 
      color: '#f59e0b',
      icon: '☀️'
    },
    { 
      name: 'Care', 
      level: plantState.health, 
      optimal: 85, 
      color: '#8b5cf6',
      icon: '❤️'
    }
  ]

  const tabs = [
    { id: 'care', name: 'Care', icon: '🛠️' },
    { id: 'needs', name: 'Needs', icon: '📊' },
    { id: 'inventory', name: 'Inventory', icon: '🎒' },
  ]

  const handleAction = (action) => {
    if (plantState.energy < action.cost) {
      toast.error(`Not enough energy! Need ${action.cost} energy.`)
      return
    }
    action.action()
    toast.success(`${action.name} successful!`)
  }

  return (
    <div className="card h-full">
      {/* Tabs */}
      <div className="flex border-b border-bg-light mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 py-3 text-center font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-primary border-b-2 border-primary'
                : 'text-text-muted hover:text-text'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Care Actions */}
      {activeTab === 'care' && (
        <div className="space-y-6">
          <div>
            <h3 className="font-bold mb-4">Care Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {careActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleAction(action)}
                  disabled={plantState.energy < action.cost}
                  className="p-4 rounded-lg bg-bg-dark hover:bg-bg-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ borderLeft: `4px solid ${action.color}` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{action.icon}</span>
                    <div className="text-left">
                      <div className="font-bold">{action.name}</div>
                      <div className="text-xs text-text-muted">Cost: {action.cost} energy</div>
                    </div>
                  </div>
                  <div className="text-sm text-text-muted">{action.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Food Amount Selector */}
          <div>
            <div className="flex justify-between mb-2">
              <h4 className="font-bold">Food Amount</h4>
              <span className="text-primary">{foodAmount}g</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={foodAmount}
              onChange={(e) => setFoodAmount(parseInt(e.target.value))}
              className="w-full h-2 bg-bg-dark rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>Light</span>
              <span>Heavy</span>
            </div>
          </div>
        </div>
      )}

      {/* Needs Analysis */}
      {activeTab === 'needs' && (
        <div className="space-y-6">
          <h3 className="font-bold">Plant Needs Analysis</h3>
          
          {plantNeeds.map((need) => (
            <div key={need.name} className="space-y-2">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <span>{need.icon}</span>
                  <span>{need.name}</span>
                </div>
                <span className={`font-bold ${
                  need.level >= need.optimal ? 'text-green-500' : 
                  need.level >= need.optimal * 0.7 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {need.level}%
                </span>
              </div>
              <div className="h-2 bg-bg-dark rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all duration-500 rounded-full"
                  style={{ 
                    width: `${need.level}%`,
                    background: need.level >= need.optimal 
                      ? `linear-gradient(90deg, ${need.color}, ${need.color}80)`
                      : need.level >= need.optimal * 0.7
                      ? `linear-gradient(90deg, #f59e0b, #f59e0b80)`
                      : `linear-gradient(90deg, #ef4444, #ef444480)`
                  }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-text-muted">
                <span>Low</span>
                <span>Optimal: {need.optimal}%</span>
                <span>High</span>
              </div>
            </div>
          ))}

          {/* Recommendations */}
          <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <span>💡</span>
              <span>Recommendation</span>
            </h4>
            <p className="text-sm">
              {plantState.hydration < 60 
                ? "Your plant needs water! Hydration is low."
                : plantState.nutrients < 50
                ? "Time to feed your plant with nutrients."
                : "Your plant is doing well! Keep up the good care."
              }
            </p>
          </div>
        </div>
      )}

      {/* Inventory */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <h3 className="font-bold">Inventory</h3>
          
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'Water', count: '∞', icon: '💧' },
              { name: 'Plant Food', count: 24, icon: '🌱' },
              { name: 'Growth Serum', count: 3, icon: '🧪' },
              { name: 'Magic Seeds', count: 7, icon: '✨' },
              { name: 'Golden Water', count: 1, icon: '🌟' },
              { name: 'Rainbow Soil', count: 0, icon: '🌈' },
            ].map((item) => (
              <div key={item.name} className="p-3 rounded-lg bg-bg-dark text-center">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-sm font-medium mb-1">{item.name}</div>
                <div className="text-xs text-text-muted">{item.count}</div>
              </div>
            ))}
          </div>

          {/* Energy Stats */}
          <div className="p-4 rounded-lg bg-bg-dark">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">⚡</span>
                <span className="font-bold">Energy</span>
              </div>
              <span className="text-xl font-bold text-primary">{plantState.energy}/100</span>
            </div>
            <div className="h-2 bg-bg-light rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all duration-500"
                style={{ width: `${plantState.energy}%` }}
              ></div>
            </div>
            <div className="text-xs text-text-muted mt-2">
              Recharges 1 energy per minute. Use energy for care actions.
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-bg-light">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold mb-1">{plantState.height}cm</div>
            <div className="text-sm text-text-muted">Height</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-1">{plantState.leafCount}</div>
            <div className="text-sm text-text-muted">Leaves</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-1">{plantState.age}</div>
            <div className="text-sm text-text-muted">Days Old</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-1">{plantState.level}</div>
            <div className="text-sm text-text-muted">Level</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlantCarePanel
