import { verifyToken } from '../middleware/auth.js'

export const initSocketIO = (io) => {
  // Socket.IO connection handling
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token
      if (token) {
        const decoded = await verifyToken(token)
        socket.userId = decoded.userId
        socket.username = decoded.username
      }
      next()
    } catch (error) {
      next(new Error('Authentication error'))
    }
  })

  io.on('connection', (socket) => {
    console.log(`🔗 Socket connected: ${socket.id} (User: ${socket.userId || 'anonymous'})`)

    // Join user to their personal room
    if (socket.userId) {
      socket.join(`user:${socket.userId}`)
      socket.join('authenticated')
    }

    // Join global rooms
    socket.join('global')
    socket.join('soundscape')

    // Broadcast user connection
    socket.broadcast.emit('user_connected', {
      userId: socket.userId,
      username: socket.username,
      timestamp: new Date().toISOString()
    })

    // Sound particle events
    socket.on('sound_particle', async (data) => {
      try {
        const particle = {
          ...data,
          userId: socket.userId,
          username: socket.username,
          timestamp: new Date().toISOString()
        }

        // Broadcast to all clients
        io.to('soundscape').emit('sound_particle_added', particle)
        
        // Update soundscape statistics
        updateSoundscapeStats(io)
      } catch (error) {
        console.error('Error handling sound particle:', error)
      }
    })

    // Plant update events
    socket.on('plant_update', (data) => {
      if (socket.userId) {
        const update = {
          ...data,
          userId: socket.userId,
          timestamp: new Date().toISOString()
        }
        
        // Broadcast to user's room and plant watchers
        io.to(`user:${socket.userId}`).emit('plant_updated', update)
        socket.broadcast.to('plant_watchers').emit('plant_activity', update)
      }
    })

    // Cooking events
    socket.on('cooking_event', (data) => {
      const event = {
        ...data,
        userId: socket.userId,
        username: socket.username,
        timestamp: new Date().toISOString()
      }
      
      // Broadcast cooking events globally
      io.emit('cooking_activity', event)
    })

    // Global events (special recipes, mutations, etc.)
    socket.on('global_event', (data) => {
      const event = {
        ...data,
        userId: socket.userId,
        username: socket.username,
        timestamp: new Date().toISOString()
      }
      
      io.emit('global_announcement', event)
    })

    // Request soundscape data
    socket.on('get_soundscape', () => {
      const soundscape = getCurrentSoundscape()
      socket.emit('soundscape_data', soundscape)
    })

    // Join plant watching
    socket.on('watch_plant', (userId) => {
      socket.join(`plant:${userId}`)
    })

    // Leave plant watching
    socket.on('unwatch_plant', (userId) => {
      socket.leave(`plant:${userId}`)
    })

    // Disconnect handling
    socket.on('disconnect', (reason) => {
      console.log(`🔌 Socket disconnected: ${socket.id} (${reason})`)
      
      socket.broadcast.emit('user_disconnected', {
        userId: socket.userId,
        username: socket.username,
        timestamp: new Date().toISOString()
      })
    })
  })

  console.log('✅ WebSocket server initialized')
}

// Helper function to get current soundscape statistics
const getCurrentSoundscape = () => {
  // In a real app, this would fetch from database
  return {
    particleCount: Math.floor(Math.random() * 10000) + 5000,
    activeUsers: Math.floor(Math.random() * 1000) + 200,
    regions: {
      asia: Math.floor(Math.random() * 100),
      europe: Math.floor(Math.random() * 100),
      americas: Math.floor(Math.random() * 100),
      africa: Math.floor(Math.random() * 100),
      oceania: Math.floor(Math.random() * 100)
    },
    topSounds: [
      { type: 'chime', count: 2345 },
      { type: 'wave', count: 1876 },
      { type: 'wind', count: 1567 }
    ],
    timestamp: new Date().toISOString()
  }
}

// Update soundscape statistics periodically
const updateSoundscapeStats = (io) => {
  const stats = getCurrentSoundscape()
  io.to('soundscape').emit('soundscape_stats', stats)
}

// Periodic updates
setInterval(() => {
  const io = require('../server.js').io
  if (io) {
    updateSoundscapeStats(io)
  }
}, 30000) // Update every 30 seconds
