import { query } from '../config/database.js'
import { generateHistoricalRecipe } from '../services/aiService.js'
import { validateRecipeGeneration } from '../middleware/validation.js'

// Generate a historical recipe
export const generateRecipe = async (req, res, next) => {
  try {
    const { era, region, options } = req.body
    const userId = req.user?.userId

    // Validate request
    const errors = validateRecipeGeneration(era, region)
    if (errors.length > 0) {
      return res.status(400).json({ errors })
    }

    // Generate recipe using AI service
    const recipe = await generateHistoricalRecipe(era, region, options)

    // Save to database if user is authenticated
    if (userId) {
      const savedRecipe = await query(
        `INSERT INTO recipes 
         (user_id, title, era, region, ingredients, instructions, cooking_time, difficulty, historical_note)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING *`,
        [
          userId,
          recipe.title,
          era,
          region,
          recipe.ingredients,
          recipe.instructions,
          recipe.cookingTime,
          recipe.difficulty,
          recipe.historicalNote
        ]
      )

      // Record activity
      await query(
        `INSERT INTO user_activities (user_id, activity_type, data)
         VALUES ($1, 'recipe_generated', $2)`,
        [userId, { recipeId: savedRecipe.rows[0].id, era, region }]
      )

      recipe.id = savedRecipe.rows[0].id
      recipe.saved = true
    }

    res.json({
      success: true,
      recipe,
      message: `Generated ${era} recipe from ${region}`
    })
  } catch (error) {
    next(error)
  }
}

// Modernize a recipe
export const modernizeRecipe = async (req, res, next) => {
  try {
    const { recipeId } = req.params
    const userId = req.user?.userId

    // Fetch original recipe
    const result = await query(
      `SELECT * FROM recipes WHERE id = $1`,
      [recipeId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Recipe not found' })
    }

    const originalRecipe = result.rows[0]

    // Check if user owns the recipe (if authenticated)
    if (userId && originalRecipe.user_id !== userId) {
      return res.status(403).json({ error: 'Not authorized to modify this recipe' })
    }

    // Modernize the recipe
    const modernizedRecipe = {
      ...originalRecipe,
      title: `Modern ${originalRecipe.title}`,
      ingredients: originalRecipe.ingredients.map(ingredient =>
        ingredient
          .replace(/open fire/gi, 'preheated oven')
          .replace(/clay pot/gi, 'oven-safe dish')
          .replace(/hand-ground/gi, 'store-bought ground')
          .replace(/wood-fired/gi, 'conventional')
      ),
      instructions: originalRecipe.instructions.map(step =>
        step
          .replace(/open fire/gi, 'preheated oven')
          .replace(/clay pot/gi, 'oven-safe dish')
          .replace(/hand-churn/gi, 'mix')
          .replace(/sun-dry/gi, 'dehydrate')
      ),
      modernized: true,
      modernizedAt: new Date().toISOString(),
      originalRecipeId: originalRecipe.id
    }

    // Save modernized version
    if (userId) {
      const savedRecipe = await query(
        `INSERT INTO recipes 
         (user_id, title, era, region, ingredients, instructions, cooking_time, difficulty, historical_note, modernized)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING *`,
        [
          userId,
          modernizedRecipe.title,
          originalRecipe.era,
          originalRecipe.region,
          modernizedRecipe.ingredients,
          modernizedRecipe.instructions,
          originalRecipe.cooking_time,
          originalRecipe.difficulty,
          originalRecipe.historical_note + ' (Modern adaptation)',
          true
        ]
      )

      modernizedRecipe.id = savedRecipe.rows[0].id

      // Record activity
      await query(
        `INSERT INTO user_activities (user_id, activity_type, data)
         VALUES ($1, 'recipe_modernized', $2)`,
        [userId, { originalRecipeId: originalRecipe.id, modernizedRecipeId: modernizedRecipe.id }]
      )
    }

    res.json({
      success: true,
      recipe: modernizedRecipe,
      message: 'Recipe modernized successfully'
    })
  } catch (error) {
    next(error)
  }
}

// Get user's recipes
export const getUserRecipes = async (req, res, next) => {
  try {
    const userId = req.user?.userId
    const { limit = 20, offset = 0 } = req.query

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const result = await query(
      `SELECT * FROM recipes 
       WHERE user_id = $1 
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, parseInt(limit), parseInt(offset)]
    )

    const countResult = await query(
      `SELECT COUNT(*) FROM recipes WHERE user_id = $1`,
      [userId]
    )

    res.json({
      success: true,
      recipes: result.rows,
      pagination: {
        total: parseInt(countResult.rows[0].count),
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    })
  } catch (error) {
    next(error)
  }
}

// Get recipe by ID
export const getRecipeById = async (req, res, next) => {
  try {
    const { recipeId } = req.params

    const result = await query(
      `SELECT r.*, u.username 
       FROM recipes r
       LEFT JOIN users u ON r.user_id = u.id
       WHERE r.id = $1`,
      [recipeId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Recipe not found' })
    }

    res.json({
      success: true,
      recipe: result.rows[0]
    })
  } catch (error) {
    next(error)
  }
}

// Get popular recipes
export const getPopularRecipes = async (req, res, next) => {
  try {
    const { era, limit = 10 } = req.query

    let queryText = `
      SELECT r.*, u.username, COUNT(ua.id) as activity_count
      FROM recipes r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN user_activities ua ON ua.data->>'recipeId' = r.id::text
      WHERE ua.activity_type IN ('recipe_generated', 'recipe_modernized')
    `

    const queryParams = []

    if (era) {
      queryText += ` AND r.era = $${queryParams.length + 1}`
      queryParams.push(era)
    }

    queryText += `
      GROUP BY r.id, u.username
      ORDER BY activity_count DESC, r.created_at DESC
      LIMIT $${queryParams.length + 1}
    `
    queryParams.push(parseInt(limit))

    const result = await query(queryText, queryParams)

    res.json({
      success: true,
      recipes: result.rows
    })
  } catch (error) {
    next(error)
  }
}

// Delete recipe
export const deleteRecipe = async (req, res, next) => {
  try {
    const { recipeId } = req.params
    const userId = req.user?.userId

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    // Check if recipe exists and belongs to user
    const result = await query(
      `SELECT * FROM recipes WHERE id = $1 AND user_id = $2`,
      [recipeId, userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Recipe not found or not authorized' })
    }

    // Delete recipe
    await query(
      `DELETE FROM recipes WHERE id = $1`,
      [recipeId]
    )

    // Record activity
    await query(
      `INSERT INTO user_activities (user_id, activity_type, data)
       VALUES ($1, 'recipe_deleted', $2)`,
      [userId, { recipeId }]
    )

    res.json({
      success: true,
      message: 'Recipe deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}

// Get historical eras
export const getHistoricalEras = async (req, res, next) => {
  try {
    const eras = [
      {
        id: 'ancient',
        name: 'Ancient',
        years: '3000 BC - 500 AD',
        description: 'Civilizations of Mesopotamia, Egypt, Greece, Rome, and China',
        regions: ['rome', 'egypt', 'greece', 'china', 'mesopotamia']
      },
      {
        id: 'medieval',
        name: 'Medieval',
        years: '500 - 1500 AD',
        description: 'Middle Ages in Europe, Islamic Golden Age, Medieval Asia',
        regions: ['europe', 'middle_east', 'asia', 'africa']
      },
      {
        id: 'renaissance',
        name: 'Renaissance',
        years: '1500 - 1700 AD',
        description: 'Rebirth of arts and sciences in Europe',
        regions: ['italy', 'france', 'england', 'spain', 'netherlands']
      },
      {
        id: 'colonial',
        name: 'Colonial',
        years: '1700 - 1900 AD',
        description: 'Age of exploration and colonial empires',
        regions: ['americas', 'caribbean', 'india', 'southeast_asia']
      },
      {
        id: 'modern',
        name: 'Modern',
        years: '1900 - Present',
        description: 'Contemporary global cuisine and fusion',
        regions: ['global', 'fusion', 'molecular', 'sustainable']
      }
    ]

    res.json({
      success: true,
      eras
    })
  } catch (error) {
    next(error)
  }
}
