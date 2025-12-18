import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function CookingCanvas({ progress, onStartCooking, recipe }) {
  const [ingredientsPrepared, setIngredientsPrepared] = useState([])
  const [step, setStep] = useState(0)
  const [isCooking, setIsCooking] = useState(false)

  const cookingSteps = [
    'Preparing ingredients...',
    'Heating the cooking vessel...',
    'Adding base ingredients...',
    'Simmering...',
    'Adding spices and herbs...',
    'Final touches...',
    'Plating the dish...'
  ]

  useEffect(() => {
    if (recipe?.ingredients) {
      setIngredientsPrepared(
        recipe.ingredients.map(ing => ({ name: ing, prepared: false }))
      )
    }
  }, [recipe])

  useEffect(() => {
    if (isCooking && progress < 100) {
      const interval = setInterval(() => {
        setStep(prev => (prev + 1) % cookingSteps.length)
        
        // Randomly prepare ingredients
        setIngredientsPrepared(prev => 
          prev.map(ing => 
            Math.random() > 0.7 ? { ...ing, prepared: true } : ing
          )
        )
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [isCooking, progress])

  const handleStartCooking = () => {
    setIsCooking(true)
    setStep(0)
    setIngredientsPrepared(prev => prev.map(ing => ({ ...ing, prepared: false })))
    onStartCooking()
  }

  return (
    <div className="card h-full">
      <h2 className="text-2xl font-bold mb-6">Cooking Canvas</h2>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm">Cooking Progress</span>
          <span className="text-sm font-bold">{progress}%</span>
        </div>
        <div className="w-full h-4 bg-bg-dark rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Cooking Animation */}
      <div className="mb-8">
        <div className="relative h-48 bg-bg-dark rounded-lg overflow-hidden mb-4">
          {/* Animated cooking elements */}
          <AnimatePresence>
            {isCooking && (
              <>
                <motion.div 
                  className="absolute bottom-4 left-1/4 w-20 h-20 bg-yellow-500/30 rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.div 
                  className="absolute top-8 left-1/2 w-16 h-16 bg-primary/20 rounded-lg"
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                {ingredientsPrepared.filter(i => i.prepared).map((ing, index) => (
                  <motion.div
                    key={index}
                    className="absolute w-8 h-8 bg-green-500/40 rounded-full"
                    initial={{ 
                      x: -100,
                      y: Math.random() * 100 
                    }}
                    animate={{ 
                      x: Math.random() * 300,
                      y: Math.random() * 100,
                      scale: [1, 1.5, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Cooking vessel */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-bg-light rounded-b-full"></div>
        </div>

        {/* Current Step */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center"
          >
            <div className="text-lg font-bold mb-1">{cookingSteps[step]}</div>
            <div className="text-sm text-text-muted">Step {step + 1} of {cookingSteps.length}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ingredients Preparation */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Ingredients Prepared</h3>
        <div className="space-y-2">
          {ingredientsPrepared.map((ingredient, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded bg-bg-dark">
              <span className={ingredient.prepared ? 'line-through text-text-muted' : ''}>
                {ingredient.name}
              </span>
              {ingredient.prepared ? (
                <span className="text-green-500">✓</span>
              ) : (
                <span className="text-text-muted">○</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Start Cooking Button */}
      <button
        onClick={handleStartCooking}
        disabled={isCooking || !recipe}
        className={`w-full btn ${isCooking ? 'btn-secondary' : 'btn-primary'}`}
      >
        {isCooking ? (
          <>
            <span className="animate-spin">⟳</span>
            <span>Cooking in Progress...</span>
          </>
        ) : (
          <>
            <span>🍳</span>
            <span>Start Cooking</span>
          </>
        )}
      </button>

      {/* Cooking Complete Message */}
      {progress === 100 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 p-4 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <div>
              <div className="font-bold">Cooking Complete!</div>
              <div className="text-sm text-text-muted">Your historical dish is ready to serve!</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default CookingCanvas
