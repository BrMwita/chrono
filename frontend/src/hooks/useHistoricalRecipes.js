import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'

const useHistoricalRecipes = () => {
  const [currentRecipe, setCurrentRecipe] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [recipeHistory, setRecipeHistory] = useState([])

  const generateRecipe = useCallback(async (era = 'medieval', region = 'europe') => {
    setIsLoading(true)

    try {
      // In production, this would call an API
      // const response = await fetch(`/api/recipes/generate?era=${era}&region=${region}`)
      // const data = await response.json()

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock recipe data
      const mockRecipes = {
        medieval: {
          title: 'Medieval Honey-Glazed Roast',
          era: 'Medieval (1200 AD)',
          region: 'England',
          cookingTime: '2 hours',
          difficulty: 'Medium',
          ingredients: [
            '1 whole chicken or duck',
            '1 cup honey',
            '2 tablespoons ground ginger',
            '1 tablespoon ground cinnamon',
            '1 teaspoon saffron threads',
            '2 cups red wine',
            '1 loaf stale bread (for trencher)',
            'Salt to taste'
          ],
          instructions: [
            'Prepare the bird by cleaning and trussing it securely.',
            'Mix honey with ginger, cinnamon, and saffron to create a glaze.',
            'Roast the bird on a spit over an open fire, basting frequently with the glaze.',
            'Soak stale bread in red wine to create a trencher (edible plate).',
            'Serve the roasted bird on the trencher, pouring remaining glaze over the top.'
          ],
          historicalNote: 'In medieval times, honey was a precious sweetener often reserved for nobility. Spices like saffron were worth more than their weight in gold and were used to display wealth and status.'
        },
        renaissance: {
          title: 'Renaissance Marzipan Sculptures',
          era: 'Renaissance (1550 AD)',
          region: 'Italy',
          cookingTime: '3 hours',
          difficulty: 'Hard',
          ingredients: [
            '2 cups almond flour',
            '1 cup powdered sugar',
            '2 egg whites',
            '1 teaspoon rose water',
            'Food coloring (natural: saffron, spinach, beetroot)',
            'Gold leaf for decoration'
          ],
          instructions: [
            'Mix almond flour and powdered sugar thoroughly.',
            'Slowly add egg whites and rose water until a pliable dough forms.',
            'Divide dough and color with natural dyes.',
            'Sculpt into intricate shapes: fruits, animals, or coats of arms.',
            'Allow to dry for 24 hours, then apply gold leaf for decoration.'
          ],
          historicalNote: 'Marzipan sculptures were centerpieces at Renaissance feasts, showcasing both culinary skill and artistic talent. They were often so elaborate that guests hesitated to eat them.'
        },
        ancient: {
          title: 'Ancient Roman Garum Sauce',
          era: 'Ancient Rome (100 AD)',
          region: 'Rome',
          cookingTime: '3 months',
          difficulty: 'Easy',
          ingredients: [
            '5 lbs small fish (anchovies, sardines)',
            '1 lb sea salt',
            'Herbs: dill, coriander, fennel',
            'Wine vinegar',
            'Honey for balancing'
          ],
          instructions: [
            'Layer fish and salt in a large earthenware pot.',
            'Place in direct sunlight for 3 months, stirring daily.',
            'Strain liquid through fine cloth.',
            'Mix with herbs, vinegar, and honey to taste.',
            'Age for additional month before use.'
          ],
          historicalNote: 'Garum was the ketchup of ancient Rome - used on almost everything. The best garum, made from mackerel guts, was extremely expensive and considered a luxury item.'
        }
      }

      const recipe = mockRecipes[era] || mockRecipes.medieval
      setCurrentRecipe(recipe)
      setRecipeHistory(prev => [recipe, ...prev.slice(0, 4)])
      
      toast.success(`Generated ${era} recipe from ${recipe.region}!`)
    } catch (error) {
      console.error('Error generating recipe:', error)
      toast.error('Failed to generate recipe. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const modernizeRecipe = useCallback((recipe) => {
    if (!recipe) return null

    const modernized = {
      ...recipe,
      title: `Modern ${recipe.title}`,
      ingredients: recipe.ingredients.map(ing => {
        // Replace historical ingredients with modern equivalents
        if (ing.includes('trencher')) return 'Crusty bread or dinner rolls'
        if (ing.includes('open fire')) return 'Oven preheated to 375°F (190°C)'
        if (ing.includes('earthenware pot')) return 'Glass jar with lid'
        if (ing.includes('rose water')) return 'Almond extract'
        return ing
      }),
      instructions: recipe.instructions.map(step => {
        // Modernize instructions
        if (step.includes('open fire')) return step.replace('open fire', 'preheated oven')
        if (step.includes('3 months')) return step.replace('3 months', '3 days (with modern fermentation)')
        return step
      }),
      historicalNote: `${recipe.historicalNote} Modern adaptation uses contemporary cooking methods and readily available ingredients.`
    }

    setCurrentRecipe(modernized)
    toast.success('Recipe modernized for contemporary kitchens!')
    
    return modernized
  }, [])

  const saveRecipe = useCallback((recipe) => {
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]')
    savedRecipes.push({
      ...recipe,
      savedAt: new Date().toISOString(),
      id: Date.now()
    })
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes))
    toast.success('Recipe saved to your cookbook!')
  }, [])

  return {
    currentRecipe,
    isLoading,
    recipeHistory,
    generateRecipe,
    modernizeRecipe,
    saveRecipe,
  }
}

export default useHistoricalRecipes
