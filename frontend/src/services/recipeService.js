import { recipeAPI } from './api'

class RecipeService {
  constructor() {
    this.cachedRecipes = new Map()
    this.userRecipes = []
    this.loadUserRecipes()
  }

  async generateRecipe(era, region, options = {}) {
    try {
      const cacheKey = `${era}-${region}-${JSON.stringify(options)}`
      
      // Check cache first
      if (this.cachedRecipes.has(cacheKey)) {
        return this.cachedRecipes.get(cacheKey)
      }

      // Call API
      const recipe = await recipeAPI.generate(era, region, options)
      
      // Cache the result
      this.cachedRecipes.set(cacheKey, recipe)
      
      // Limit cache size
      if (this.cachedRecipes.size > 50) {
        const firstKey = this.cachedRecipes.keys().next().value
        this.cachedRecipes.delete(firstKey)
      }

      return recipe
    } catch (error) {
      console.error('Error generating recipe:', error)
      return this.getFallbackRecipe(era, region)
    }
  }

  async modernizeRecipe(recipe) {
    try {
      // If recipe has an ID, call API
      if (recipe.id) {
        const modernized = await recipeAPI.modernize(recipe.id)
        return modernized
      }

      // Otherwise, modernize locally
      return this.localModernize(recipe)
    } catch (error) {
      console.error('Error modernizing recipe:', error)
      return this.localModernize(recipe)
    }
  }

  localModernize(recipe) {
    const replacements = {
      'open fire': 'preheated oven',
      'clay pot': 'oven-safe dish',
      'hand-ground': 'store-bought',
      'freshly slaughtered': 'store-bought',
      'wood-fired oven': 'conventional oven',
      'stone mortar': 'food processor',
      'iron pot': 'stainless steel pot',
      'wild': 'cultivated',
      'foraged': 'store-bought',
      'aged': 'fresh',
      'fermented': 'pickled',
      'sun-dried': 'dehydrated',
      'hand-churned': 'store-bought',
    }

    const modernized = {
      ...recipe,
      title: `Modern ${recipe.title}`,
      ingredients: recipe.ingredients.map(ingredient => {
        let modernIngredient = ingredient
        Object.entries(replacements).forEach(([old, modern]) => {
          if (ingredient.toLowerCase().includes(old)) {
            modernIngredient = modernIngredient.replace(
              new RegExp(old, 'gi'),
              modern
            )
          }
        })
        return modernIngredient
      }),
      instructions: recipe.instructions.map(instruction => {
        let modernInstruction = instruction
        Object.entries(replacements).forEach(([old, modern]) => {
          if (instruction.toLowerCase().includes(old)) {
            modernInstruction = modernInstruction.replace(
              new RegExp(old, 'gi'),
              modern
            )
          }
        })
        return modernInstruction
      }),
      modernNote: 'Adapted for contemporary kitchens with modern equipment and readily available ingredients.',
      originalEra: recipe.era,
      modernizedAt: new Date().toISOString()
    }

    return modernized
  }

  async saveRecipe(recipe) {
    try {
      const savedRecipe = await recipeAPI.save(recipe)
      this.userRecipes.push(savedRecipe)
      this.saveUserRecipes()
      return savedRecipe
    } catch (error) {
      console.error('Error saving recipe:', error)
      // Save locally
      const localRecipe = {
        ...recipe,
        id: Date.now(),
        savedAt: new Date().toISOString(),
        savedLocally: true
      }
      this.userRecipes.push(localRecipe)
      this.saveUserRecipes()
      return localRecipe
    }
  }

  getUserRecipes() {
    return [...this.userRecipes].sort((a, b) => 
      new Date(b.savedAt) - new Date(a.savedAt)
    )
  }

  getRecipeById(id) {
    return this.userRecipes.find(recipe => recipe.id === id) ||
           Array.from(this.cachedRecipes.values()).find(recipe => recipe.id === id)
  }

  deleteRecipe(id) {
    const index = this.userRecipes.findIndex(recipe => recipe.id === id)
    if (index !== -1) {
      this.userRecipes.splice(index, 1)
      this.saveUserRecipes()
      return true
    }
    return false
  }

  loadUserRecipes() {
    try {
      const saved = localStorage.getItem('userRecipes')
      if (saved) {
        this.userRecipes = JSON.parse(saved)
      }
    } catch (error) {
      console.error('Error loading user recipes:', error)
      this.userRecipes = []
    }
  }

  saveUserRecipes() {
    try {
      localStorage.setItem('userRecipes', JSON.stringify(this.userRecipes))
    } catch (error) {
      console.error('Error saving user recipes:', error)
    }
  }

  getHistoricalContext(era, region) {
    const contexts = {
      medieval: {
        europe: {
          description: 'Medieval European cuisine was heavily influenced by the Catholic Church\'s fasting requirements. Spices were luxury items, and meals were often served on trenchers - stale bread used as plates.',
          commonIngredients: ['Game meat', 'Root vegetables', 'Grains', 'Honey', 'Spices'],
          cookingMethods: ['Roasting on spit', 'Stewing in pots', 'Baking in communal ovens']
        }
      },
      renaissance: {
        italy: {
          description: 'Renaissance Italy saw the birth of modern European cuisine. Cookbooks were published, and presentation became as important as taste.',
          commonIngredients: ['Pasta', 'Cheese', 'Olive oil', 'Citrus', 'Sugar'],
          cookingMethods: ['Baking', 'Sautéing', 'Creating elaborate sugar sculptures']
        }
      },
      ancient: {
        rome: {
          description: 'Ancient Roman cuisine was diverse and sophisticated. The wealthy enjoyed elaborate banquets with exotic ingredients from across the empire.',
          commonIngredients: ['Garum (fish sauce)', 'Wine', 'Olive oil', 'Grains', 'Legumes'],
          cookingMethods: ['Boiling', 'Roasting', 'Smoking', 'Fermenting']
        }
      }
    }

    return contexts[era]?.[region] || {
      description: 'Historical context not available for this era and region.',
      commonIngredients: [],
      cookingMethods: []
    }
  }

  getFallbackRecipe(era, region) {
    const fallbacks = {
      medieval: {
        title: 'Medieval Peasant Pottage',
        era: 'Medieval Europe',
        region: 'Europe',
        cookingTime: '3 hours',
        ingredients: [
          '2 cups mixed grains (barley, oats, rye)',
          '1 lb root vegetables (turnips, carrots, onions)',
          '4 cups water or broth',
          'Handful of wild herbs',
          'Salt (if available)'
        ],
        instructions: [
          'Combine all ingredients in a large iron pot.',
          'Simmer over fire for 2-3 hours, stirring occasionally.',
          'Serve in wooden bowls with coarse bread.'
        ],
        historicalNote: 'This simple pottage was the staple food of medieval peasants, eaten daily by most of the population.'
      },
      renaissance: {
        title: 'Renaissance Blancmange',
        era: 'Renaissance Italy',
        region: 'Italy',
        cookingTime: '1 hour',
        ingredients: [
          '1 lb chicken breast, boiled and shredded',
          '1 cup almond milk',
          '1/2 cup rice flour',
          'Sugar to taste',
          'Rose water'
        ],
        instructions: [
          'Mix chicken with almond milk in a pot.',
          'Whisk in rice flour and cook until thickened.',
          'Sweeten with sugar and flavor with rose water.',
          'Chill and serve cold.'
        ],
        historicalNote: 'Despite its sweet preparation, blancmange was considered a main dish in Renaissance Italy.'
      }
    }

    return fallbacks[era] || fallbacks.medieval
  }

  async getRecipeSuggestions(plantState) {
    // Suggest recipes based on plant's needs and history
    const suggestions = []

    if (plantState.hydration < 50) {
      suggestions.push({
        era: 'ancient',
        region: 'egypt',
        reason: 'Ancient Egyptian recipes often feature hydrating ingredients like cucumbers and melons.'
      })
    }

    if (plantState.nutrients < 50) {
      suggestions.push({
        era: 'medieval',
        region: 'middle_east',
        reason: 'Middle Eastern medieval cuisine is rich in nutrient-dense legumes and grains.'
      })
    }

    if (plantState.level >= 10) {
      suggestions.push({
        era: 'renaissance',
        region: 'france',
        reason: 'Your plant has reached a sophisticated level! Try elegant French Renaissance recipes.'
      })
    }

    return suggestions
  }
}

// Create singleton instance
const recipeService = new RecipeService()
export default recipeService
