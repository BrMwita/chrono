import React from 'react'

function HistoricalTimeline({ selectedEra, onEraSelect }) {
  const eras = [
    {
      id: 'ancient',
      name: 'Ancient',
      period: '3000 BC - 500 AD',
      icon: '🏛️',
      color: '#f59e0b',
      description: 'Mesopotamia, Egypt, Greece, Rome'
    },
    {
      id: 'medieval',
      name: 'Medieval',
      period: '500 - 1500 AD',
      icon: '🏰',
      color: '#10b981',
      description: 'Europe, Middle East, Asia'
    },
    {
      id: 'renaissance',
      name: 'Renaissance',
      period: '1500 - 1700 AD',
      icon: '🎨',
      color: '#8b5cf6',
      description: 'Italy, France, England'
    },
    {
      id: 'colonial',
      name: 'Colonial',
      period: '1700 - 1900 AD',
      icon: '⚓',
      color: '#ef4444',
      description: 'Americas, Spice Trade'
    },
    {
      id: 'modern',
      name: 'Modern',
      period: '1900 - Present',
      icon: '🏙️',
      color: '#3b82f6',
      description: 'Global Fusion'
    }
  ]

  const regions = [
    { name: 'Europe', color: '#3b82f6' },
    { name: 'Asia', color: '#10b981' },
    { name: 'Middle East', color: '#f59e0b' },
    { name: 'Americas', color: '#ef4444' },
    { name: 'Africa', color: '#8b5cf6' },
  ]

  return (
    <div className="card h-full">
      <h2 className="text-2xl font-bold mb-6">Historical Timeline</h2>
      
      {/* Era Selection */}
      <div className="space-y-4 mb-8">
        {eras.map((era) => (
          <button
            key={era.id}
            onClick={() => onEraSelect(era.id)}
            className={`w-full p-4 rounded-lg text-left transition-all ${
              selectedEra === era.id 
                ? 'ring-2 ring-primary bg-primary/10' 
                : 'bg-bg-dark hover:bg-bg-light'
            }`}
            style={{ borderLeft: `4px solid ${era.color}` }}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{era.icon}</span>
              <div>
                <div className="font-bold">{era.name}</div>
                <div className="text-sm text-text-muted">{era.period}</div>
              </div>
            </div>
            <p className="text-sm text-text-muted">{era.description}</p>
          </button>
        ))}
      </div>

      {/* Region Filter */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Filter by Region</h3>
        <div className="flex flex-wrap gap-2">
          {regions.map((region) => (
            <button
              key={region.name}
              className="px-3 py-1.5 rounded-full text-sm transition-colors hover:opacity-80"
              style={{ 
                backgroundColor: `${region.color}20`,
                color: region.color,
                border: `1px solid ${region.color}40`
              }}
            >
              {region.name}
            </button>
          ))}
        </div>
      </div>

      {/* Historical Facts */}
      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
        <h3 className="font-bold mb-2 flex items-center gap-2">
          <span>💡</span>
          <span>Did You Know?</span>
        </h3>
        <p className="text-sm text-text-muted">
          Medieval European recipes often used spices like saffron, cinnamon, and ginger, which were more valuable than gold.
        </p>
      </div>
    </div>
  )
}

export default HistoricalTimeline
