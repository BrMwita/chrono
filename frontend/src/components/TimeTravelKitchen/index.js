import React, { useState, useEffect } from 'react'
import RecipeGenerator from './RecipeGenerator'
import HistoricalTimeline from './HistoricalTimeline'
import CookingCanvas from './CookingCanvas'
import useHistoricalRecipes from '../../hooks/useHistoricalRecipes'

function TimeTravelKitchen() {
  const { generateRecipe, currentRecipe, isLoading } = useHistoricalRecipes()
  const [selectedEra, setSelectedEra] = useState('medieval')
  const [cookingProgress, setCookingProgress] = useState(0)

  const handleEraSelect = (era) => {
    setSelectedEra(era)
    generateRecipe(era)
  }

  const startCooking = () => {
    setCookingProgress(0)
    const interval = setInterval(() => {
      setCookingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  return (
    <div className="time-travel-kitchen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Era Selection & Timeline */}
        <div className="lg:col-span-1">
          <HistoricalTimeline 
            selectedEra={selectedEra}
            onEraSelect={handleEraSelect}
          />
        </div>

        {/* Middle Column - Recipe Generator */}
        <div className="lg:col-span-1">
          <RecipeGenerator 
            recipe={currentRecipe}
            isLoading={isLoading}
            onGenerate={() => generateRecipe(selectedEra)}
          />
        </div>

        {/* Right Column - Cooking Canvas */}
        <div className="lg:col-span-1">
          <CookingCanvas 
            progress={cookingProgress}
            onStartCooking={startCooking}
            recipe={currentRecipe}
          />
        </div>
      </div>
    </div>
  )
}

export default TimeTravelKitchen
