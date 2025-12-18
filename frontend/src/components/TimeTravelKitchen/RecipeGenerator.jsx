import React from 'react'
import toast from 'react-hot-toast'

function RecipeGenerator({ recipe, isLoading, onGenerate }) {
  const handleModernize = () => {
    toast.success('Recipe modernized! Ingredients updated for contemporary kitchens.')
    // In a real app, this would call an API to modernize the recipe
  }

  const handleSaveRecipe = () => {
    toast.success('Recipe saved to your cookbook!')
    // In a real app, this would save to user's profile
  }

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Recipe Generator</h2>
        <button 
          onClick={onGenerate}
          disabled={isLoading}
          className="btn btn-primary"
        >
          {isLoading ? 'Generating...' : 'Generate Recipe'}
        </button>
      </div>

      {recipe ? (
        <div className="space-y-6">
          {/* Recipe Header */}
          <div className="bg-bg-dark rounded-lg p-4">
            <h3 className="text-xl font-bold mb-2">{recipe.title}</h3>
            <div className="flex items-center gap-4 text-sm text-text-muted">
              <span className="flex items-center gap-1">
                <span>⏳</span>
                <span>{recipe.era}</span>
              </span>
              <span className="flex items-center gap-1">
                <span>📍</span>
                <span>{recipe.region}</span>
              </span>
              <span className="flex items-center gap-1">
                <span>🕐</span>
                <span>{recipe.cookingTime}</span>
              </span>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <span>🥕</span>
              <span>Ingredients</span>
            </h4>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-center gap-3 p-2 rounded bg-bg-dark">
                  <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs">
                    {index + 1}
                  </span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <span>📝</span>
              <span>Instructions</span>
            </h4>
            <div className="space-y-3">
              {recipe.instructions.map((step, index) => (
                <div key={index} className="p-3 rounded bg-bg-dark">
                  <div className="font-bold mb-1">Step {index + 1}</div>
                  <p className="text-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Note */}
          {recipe.historicalNote && (
            <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <span>📜</span>
                <span>Historical Note</span>
              </h4>
              <p className="text-sm">{recipe.historicalNote}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-bg-light">
            <button onClick={handleModernize} className="btn btn-secondary flex-1">
              <span>⚡</span>
              <span>Modernize</span>
            </button>
            <button onClick={handleSaveRecipe} className="btn btn-outline flex-1">
              <span>💾</span>
              <span>Save</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⏳</div>
          <h3 className="text-xl font-bold mb-2">No Recipe Generated</h3>
          <p className="text-text-muted mb-6">Select an era and generate a historical recipe!</p>
          <button onClick={onGenerate} className="btn btn-primary">
            Generate Your First Recipe
          </button>
        </div>
      )}
    </div>
  )
}

export default RecipeGenerator
