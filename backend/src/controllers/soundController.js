import { query } from '../config/database.js'

// Add sound particle
export const addSoundParticle = async (req, res, next) => {
  try {
    const { type, intensity, position, region } = req.body
    const userId = req.user?.userId

    // Validate input
    if (!type || !intensity || !position) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Save sound particle
    const result = await query(
      `INSERT INTO sound_particles 
       (user_id, type, intensity, position_x, position_y, region)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userId || null, type, intensity, position.x, position.y, region]
    )

    // Record activity
    if (userId) {
      await query(
        `INSERT INTO user_activities (user_id, activity_type, data)
         VALUES ($1, 'sound_particle_added', $2)`,
        [userId, {
          particleId: result.rows[0].id,
          type,
          intensity,
          position
        }]
      )
    }

    res.json({
      success: true,
      particle: result.rows[0],
      message: 'Sound particle added successfully'
    })
  } catch (error) {
    next(error)
  }
}

// Get soundscape statistics
export const getSoundscapeStats = async (req, res, next) => {
  try {
    const { hours = 24 } = req.query
    const timeThreshold = new Date(Date.now() - hours * 60 * 60 * 1000)

    // Get total particles
    const totalResult = await query(
      `SELECT COUNT(*) as count FROM sound_particles 
       WHERE created_at > $1`,
      [timeThreshold]
    )

    // Get particles by type
    const typeResult = await query(
      `SELECT type, COUNT(*) as count 
       FROM sound_particles 
       WHERE created_at > $1
       GROUP BY type
       ORDER BY count DESC`,
      [timeThreshold]
    )

    // Get particles by region
    const regionResult = await query(
      `SELECT region, COUNT(*) as count 
       FROM sound_particles 
       WHERE created_at > $1 AND region IS NOT NULL
       GROUP BY region
       ORDER BY count DESC`,
      [timeThreshold]
    )

    // Get recent particles
    const recentResult = await query(
      `SELECT sp.*, u.username 
       FROM sound_particles sp
       LEFT JOIN users u ON sp.user_id = u.id
       WHERE sp.created_at > $1
       ORDER BY sp.created_at DESC
       LIMIT 50`,
      [timeThreshold]
    )

    // Calculate activity trends
    const trendResult = await query(
      `SELECT 
         DATE_TRUNC('hour', created_at) as hour,
         COUNT(*) as count
       FROM sound_particles 
       WHERE created_at > NOW() - INTERVAL '24 hours'
       GROUP BY hour
       ORDER BY hour`,
      []
    )

    res.json({
      success: true,
      statistics: {
        totalParticles: parseInt(totalResult.rows[0].count),
        particlesByType: typeResult.rows,
        particlesByRegion: regionResult.rows,
        recentParticles: recentResult.rows,
        activityTrends: trendResult.rows,
        timeRange: hours
      }
    })
  } catch (error) {
    next(error)
  }
}

// Get global soundscape
export const getGlobalSoundscape = async (req, res, next) => {
  try {
    const { limit = 1000 } = req.query
    const timeThreshold = new Date(Date.now() - 60 * 60 * 1000) // Last hour

    const result = await query(
      `SELECT 
         sp.type,
         sp.intensity,
         sp.position_x,
         sp.position_y,
         sp.region,
         sp.created_at,
         u.username
       FROM sound_particles sp
       LEFT JOIN users u ON sp.user_id = u.id
       WHERE sp.created_at > $1
       ORDER BY sp.created_at DESC
       LIMIT $2`,
      [timeThreshold, parseInt(limit)]
    )

    // Group particles for visualization
    const particles = result.rows.map(particle => ({
      type: particle.type,
      intensity: particle.intensity,
      position: {
        x: particle.position_x,
        y: particle.position_y
      },
      region: particle.region,
      timestamp: particle.created_at,
      username: particle.username
    }))

    // Calculate regions activity
    const regions = particles.reduce((acc, particle) => {
      if (particle.region) {
        acc[particle.region] = (acc[particle.region] || 0) + 1
      }
      return acc
    }, {})

    res.json({
      success: true,
      soundscape: {
        particles,
        regions,
        totalParticles: particles.length,
        timeRange: 'last_hour',
        timestamp: new Date().toISOString()
      }
    })
  } catch (error) {
    next(error)
  }
}

// Get user's sound particles
export const getUserSoundParticles = async (req, res, next) => {
  try {
    const userId = req.user?.userId
    const { limit = 100, offset = 0 } = req.query

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const result = await query(
      `SELECT * FROM sound_particles 
       WHERE user_id = $1 
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, parseInt(limit), parseInt(offset)]
    )

    const countResult = await query(
      `SELECT COUNT(*) FROM sound_particles WHERE user_id = $1`,
      [userId]
    )

    res.json({
      success: true,
      particles: result.rows,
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

// Get sound types
export const getSoundTypes = async (req, res, next) => {
  try {
    const soundTypes = [
      {
        id: 'chime',
        name: 'Chime',
        description: 'Clear, bell-like tones',
        color: '#f59e0b',
        frequency: 523.25,
        icon: '🔔'
      },
      {
        id: 'wave',
        name: 'Wave',
        description: 'Smooth, oscillating sounds',
        color: '#3b82f6',
        frequency: 220,
        icon: '🌊'
      },
      {
        id: 'wind',
        name: 'Wind',
        description: 'Gentle, flowing whispers',
        color: '#10b981',
        frequency: 329.63,
        icon: '🍃'
      },
      {
        id: 'crystal',
        name: 'Crystal',
        description: 'Sharp, crystalline vibrations',
        color: '#8b5cf6',
        frequency: 659.25,
        icon: '✨'
      },
      {
        id: 'earth',
        name: 'Earth',
        description: 'Deep, resonant rumbles',
        color: '#92400e',
        frequency: 110,
        icon: '🌍'
      },
      {
        id: 'fire',
        name: 'Fire',
        description: 'Crackling, energetic bursts',
        color: '#ef4444',
        frequency: 880,
        icon: '🔥'
      }
    ]

    res.json({
      success: true,
      soundTypes
    })
  } catch (error) {
    next(error)
  }
}

// Get collaborative sound mix
export const getCollaborativeMix = async (req, res, next) => {
  try {
    const { duration = 300 } = req.query // 5 minutes default

    // Get recent particles and generate a sound mix
    const result = await query(
      `SELECT type, intensity, COUNT(*) as count
       FROM sound_particles 
       WHERE created_at > NOW() - INTERVAL '${duration} seconds'
       GROUP BY type, intensity
       ORDER BY count DESC`,
      []
    )

    // Generate mix parameters based on particle distribution
    const mix = {
      tempo: 60 + (result.rows.length / 10), // BPM based on activity
      volume: 0.5,
      layers: result.rows.map(row => ({
        type: row.type,
        volume: Math.min(0.3, row.count / 100),
        pan: (Math.random() - 0.5) * 2,
        filterFrequency: 200 + row.intensity * 8
      })),
      duration,
      particleCount: result.rows.reduce((sum, row) => sum + parseInt(row.count), 0)
    }

    res.json({
      success: true,
      mix,
      particles: result.rows
    })
  } catch (error) {
    next(error)
  }
}
