import pg from 'pg'
const { Pool } = pg

let pool = null

export const connectDB = async () => {
  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    })

    // Test connection
    const client = await pool.connect()
    console.log('✅ PostgreSQL connected successfully')
    
    // Create tables if they don't exist
    await createTables(client)
    
    client.release()
    return pool
  } catch (error) {
    console.error('❌ PostgreSQL connection error:', error)
    process.exit(1)
  }
}

const createTables = async (client) => {
  try {
    // Users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Recipes table
    await client.query(`
      CREATE TABLE IF NOT EXISTS recipes (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(200) NOT NULL,
        era VARCHAR(50) NOT NULL,
        region VARCHAR(50) NOT NULL,
        ingredients TEXT[] NOT NULL,
        instructions TEXT[] NOT NULL,
        cooking_time VARCHAR(50),
        difficulty VARCHAR(20),
        historical_note TEXT,
        modernized BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Plants table
    await client.query(`
      CREATE TABLE IF NOT EXISTS plants (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE UNIQUE,
        name VARCHAR(100) NOT NULL,
        species VARCHAR(100) NOT NULL,
        health INTEGER DEFAULT 100,
        hydration INTEGER DEFAULT 80,
        nutrients INTEGER DEFAULT 70,
        height INTEGER DEFAULT 15,
        leaf_count INTEGER DEFAULT 8,
        age INTEGER DEFAULT 1,
        level INTEGER DEFAULT 1,
        color VARCHAR(20) DEFAULT '#10b981',
        traits JSONB DEFAULT '[]',
        last_cared TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Sound particles table
    await client.query(`
      CREATE TABLE IF NOT EXISTS sound_particles (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        intensity INTEGER NOT NULL,
        position_x INTEGER NOT NULL,
        position_y INTEGER NOT NULL,
        region VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // User activities table
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_activities (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        activity_type VARCHAR(50) NOT NULL,
        data JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create indexes
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_recipes_user_id ON recipes(user_id);
      CREATE INDEX IF NOT EXISTS idx_recipes_era ON recipes(era);
      CREATE INDEX IF NOT EXISTS idx_sound_particles_created_at ON sound_particles(created_at);
      CREATE INDEX IF NOT EXISTS idx_user_activities_user_id ON user_activities(user_id);
    `)

    console.log('✅ Database tables created/verified')
  } catch (error) {
    console.error('❌ Error creating tables:', error)
  }
}

export const getPool = () => {
  if (!pool) {
    throw new Error('Database not connected. Call connectDB first.')
  }
  return pool
}

export const query = async (text, params) => {
  const pool = getPool()
  return pool.query(text, params)
}
