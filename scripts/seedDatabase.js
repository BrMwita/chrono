import { query } from '../backend/src/config/database.js'

async function seedDatabase() {
  console.log('🌱 Seeding database...')

  try {
    // Insert sample users
    const users = [
      {
        username: 'historian_chef',
        email: 'chef@example.com',
        password_hash: '$2b$10$examplehash' // In production, use bcrypt
      },
      {
        username: 'sound_explorer',
        email: 'sound@example.com',
        password_hash: '$2b$10$examplehash'
      },
      {
        username: 'plant_parent',
        email: 'plant@example.com',
        password_hash: '$2b$10$examplehash'
      }
    ]

    console.log('👥 Creating sample users...')
    for (const user of users) {
      await query(
        `INSERT INTO users (username, email, password_hash) 
         VALUES ($1, $2, $3) 
         ON CONFLICT (email) DO NOTHING`,
        [user.username, user.email, user.password_hash]
      )
    }

    // Insert sample recipes
    console.log('🍳 Creating sample recipes...')
    const recipes = [
      {
        user_id: 1,
        title: 'Medieval Honey-Glazed Roast',
        era: 'medieval',
        region: 'europe',
        ingredients: ['1 whole chicken', '1 cup honey', 'ground ginger', 'cinnamon', 'saffron'],
        instructions: ['Prepare bird', 'Mix glaze', 'Roast on spit', 'Baste frequently'],
        cooking_time: '2 hours',
        difficulty: 'medium',
        historical_note: 'Honey was precious, spices displayed wealth'
      },
      {
        user_id: 1,
        title: 'Ancient Roman Garum Sauce',
        era: 'ancient',
        region: 'rome',
        ingredients: ['small fish', 'sea salt', 'herbs', 'wine vinegar'],
        instructions: ['Layer fish and salt', 'Place in sun', 'Strain liquid', 'Mix with herbs'],
        cooking_time: '3 months',
        difficulty: 'easy',
        historical_note: 'Roman ketchup, made from fermented fish'
      }
    ]

    for (const recipe of recipes) {
      await query(
        `INSERT INTO recipes 
         (user_id, title, era, region, ingredients, instructions, cooking_time, difficulty, historical_note)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          recipe.user_id,
          recipe.title,
          recipe.era,
          recipe.region,
          recipe.ingredients,
          recipe.instructions,
          recipe.cooking_time,
          recipe.difficulty,
          recipe.historical_note
        ]
      )
    }

    // Insert sample plants
    console.log('🌿 Creating sample plants...')
    const plants = [
      {
        user_id: 3,
        name: 'Chrono Sprout',
        species: 'Temporalis Verdantia',
        health: 95,
        hydration: 80,
        nutrients: 70,
        height: 18,
        leaf_count: 12,
        age: 7,
        level: 3,
        color: '#10b981',
        traits: JSON.stringify([{ name: 'Time-sensitive', icon: '⏳' }])
      }
    ]

    for (const plant of plants) {
      await query(
        `INSERT INTO plants 
         (user_id, name, species, health, hydration, nutrients, height, leaf_count, age, level, color, traits)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [
          plant.user_id,
          plant.name,
          plant.species,
          plant.health,
          plant.hydration,
          plant.nutrients,
          plant.height,
          plant.leaf_count,
          plant.age,
          plant.level,
          plant.color,
          plant.traits
        ]
      )
    }

    // Insert sample sound particles
    console.log('🎵 Creating sample sound particles...')
    for (let i = 0; i < 50; i++) {
      const types = ['chime', 'wave', 'wind', 'crystal', 'earth', 'fire']
      const regions = ['asia', 'europe', 'americas', 'africa', 'oceania']
      
      await query(
        `INSERT INTO sound_particles 
         (user_id, type, intensity, position_x, position_y, region)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          i % 3 + 1, // user_id cycling through 1-3
          types[Math.floor(Math.random() * types.length)],
          Math.floor(Math.random() * 100),
          Math.floor(Math.random() * 100),
          Math.floor(Math.random() * 100),
          regions[Math.floor(Math.random() * regions.length)]
        ]
      )
    }

    // Insert sample activities
    console.log('📊 Creating sample activities...')
    const activities = [
      { user_id: 1, activity_type: 'recipe_generated', data: { recipeId: 1 } },
      { user_id: 2, activity_type: 'sound_particle_added', data: { count: 15 } },
      { user_id: 3, activity_type: 'plant_cared', data: { action: 'water' } },
      { user_id: 1, activity_type: 'recipe_modernized', data: { recipeId: 1 } },
      { user_id: 2, activity_type: 'sound_mix_created', data: { mix: 'calm' } }
    ]

    for (const activity of activities) {
      await query(
        `INSERT INTO user_activities (user_id, activity_type, data)
         VALUES ($1, $2, $3)`,
        [activity.user_id, activity.activity_type, activity.data]
      )
    }

    console.log('✅ Database seeded successfully!')
    console.log('📊 Summary:')
    console.log('   👥 Users: 3')
    console.log('   🍳 Recipes: 2')
    console.log('   🌿 Plants: 1')
    console.log('   🎵 Sound Particles: 50')
    console.log('   📊 Activities: 5')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
