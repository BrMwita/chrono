
import express from 'express'
import http from 'http'
import { Server } from 'socket.io'

const app = express()
const server = http.createServer(app)

// Enable CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`)
  next()
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Chrono-Culinary Garden API'
  })
})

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

// Recipe API
app.get('/api/recipes/eras', (req, res) => {
  const eras = [
    {
      id: 'ancient',
      name: 'Ancient',
      years: '3000 BC - 500 AD',
      description: 'Civilizations of Mesopotamia, Egypt, Greece, Rome, and China',
      color: '#f59e0b',
      icon: '🏛️',
      regions: ['rome', 'egypt', 'greece', 'china', 'mesopotamia']
    },
    {
      id: 'medieval',
      name: 'Medieval',
      years: '500 - 1500 AD',
      description: 'Middle Ages in Europe, Islamic Golden Age, Medieval Asia',
      color: '#10b981',
      icon: '🏰',
      regions: ['europe', 'middle_east', 'asia', 'africa']
    },
    {
      id: 'renaissance',
      name: 'Renaissance',
      years: '1500 - 1700 AD',
      description: 'Rebirth of arts and sciences in Europe',
      color: '#8b5cf6',
      icon: '🎨',
      regions: ['italy', 'france', 'england', 'spain', 'netherlands']
    }
  ]
  res.json({ success: true, eras })
})

app.post('/api/recipes/generate', (req, res) => {
  const { era } = req.body
  
  if (!era) {
    return res.status(400).json({ error: 'Missing era parameter' })
  }
  
  // Simulate processing delay
  setTimeout(() => {
    const recipe = mockRecipes[era] || mockRecipes.medieval
    res.json({
      success: true,
      recipe,
      message: `Generated ${era} recipe`
    })
  }, 1000)
})

app.post('/api/recipes/save', (req, res) => {
  const recipe = req.body
  
  res.json({
    success: true,
    recipe: {
      ...recipe,
      id: Date.now(),
      savedAt: new Date().toISOString(),
      saved: true
    },
    message: 'Recipe saved successfully'
  })
})

app.post('/api/recipes/:id/modernize', (req, res) => {
  setTimeout(() => {
    res.json({
      success: true,
      recipe: {
        title: 'Modern Honey-Glazed Roast',
        era: 'Modern Adaptation',
        region: 'Global',
        cookingTime: '1.5 hours',
        difficulty: 'Medium',
        ingredients: [
          '1 whole chicken (store-bought)',
          '1 cup honey',
          '2 tablespoons ground ginger',
          '1 tablespoon ground cinnamon',
          '1 teaspoon saffron threads (optional)',
          '2 cups red wine or broth',
          'Crusty bread for serving',
          'Salt and pepper to taste'
        ],
        instructions: [
          'Preheat oven to 375°F (190°C).',
          'Prepare chicken by patting dry and seasoning.',
          'Mix honey with ginger and cinnamon for glaze.',
          'Roast chicken in preheated oven, basting every 20 minutes.',
          'Serve on a plate with crusty bread on the side.',
          'Pour remaining glaze over the chicken before serving.'
        ],
        historicalNote: 'Modern adaptation using conventional oven and readily available ingredients.',
        originalRecipeId: req.params.id,
        modernizedAt: new Date().toISOString()
      },
      message: 'Recipe modernized successfully'
    })
  }, 1000)
})

// Sound API
app.get('/api/sound/statistics', (req, res) => {
  res.json({
    success: true,
    statistics: {
      totalParticles: Math.floor(Math.random() * 10000) + 5000,
      activeUsers: Math.floor(Math.random() * 1000) + 200,
      regions: {
        asia: Math.floor(Math.random() * 100),
        europe: Math.floor(Math.random() * 100),
        americas: Math.floor(Math.random() * 100),
        africa: Math.floor(Math.random() * 100),
        oceania: Math.floor(Math.random() * 100)
      },
      timestamp: new Date().toISOString()
    }
  })
})

app.post('/api/sound/particles', (req, res) => {
  const particle = req.body
  
  if (!particle.type || !particle.intensity || !particle.position) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  
  res.json({
    success: true,
    particle: {
      ...particle,
      id: Date.now(),
      timestamp: new Date().toISOString()
    },
    message: 'Sound particle added successfully'
  })
})

// Plant API
app.get('/api/plant', (req, res) => {
  res.json({
    success: true,
    plant: {
      name: 'Chrono Sprout',
      species: 'Temporalis Verdantia',
      health: 85,
      hydration: 75,
      nutrients: 65,
      height: 20,
      leafCount: 12,
      age: 5,
      level: 3,
      color: '#10b981',
      hasFlowers: false,
      traits: [{ name: 'Time-sensitive', icon: '⏳' }],
      energy: 80,
      lastCared: new Date().toISOString()
    }
  })
})

app.post('/api/plant/care', (req, res) => {
  const { action } = req.body
  
  if (!action) {
    return res.status(400).json({ error: 'Missing action parameter' })
  }
  
  const responses = {
    water: { message: 'Plant watered! Hydration increased.', health: +5, hydration: +25 },
    feed: { message: 'Plant fed! Nutrients increased.', health: +3, nutrients: +20 },
    prune: { message: 'Plant pruned! Health improved.', health: +10 },
    talk: { message: 'You talked to your plant. It seems happier!', health: +2 }
  }
  
  const response = responses[action] || { message: 'Action completed', health: +1 }
  
  res.json({
    success: true,
    ...response,
    plant: {
      health: 90,
      hydration: 85,
      nutrients: 70,
      energy: 75,
      lastCared: new Date().toISOString()
    }
  })
})

app.post('/api/plant/mutate', (req, res) => {
  const { mutationType } = req.body
  
  const mutations = {
    bioluminescent: {
      name: 'Bioluminescent',
      icon: '✨',
      color: '#f59e0b',
      description: 'Plant emits soft light in darkness'
    },
    crystalline: {
      name: 'Crystalline',
      icon: '💎',
      color: '#8b5cf6',
      description: 'Leaves transform into crystal structures'
    }
  }
  
  const mutation = mutations[mutationType] || mutations.bioluminescent
  
  res.json({
    success: true,
    mutation,
    plant: {
      level: 4,
      traits: [{ name: 'Time-sensitive', icon: '⏳' }, mutation],
      color: mutation.color,
      hasFlowers: true
    },
    message: `Mutation applied: ${mutation.name}`
  })
})

// User API (mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  
  res.json({
    success: true,
    user: {
      id: 1,
      username: 'demo-user',
      email,
      createdAt: new Date().toISOString()
    },
    token: 'mock-jwt-token',
    message: 'Login successful'
  })
})

app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body
  
  res.json({
    success: true,
    user: {
      id: Date.now(),
      username,
      email,
      createdAt: new Date().toISOString()
    },
    token: 'mock-jwt-token',
    message: 'Registration successful'
  })
})

app.get('/api/auth/profile', (req, res) => {
  res.json({
    success: true,
    user: {
      id: 1,
      username: 'demo-user',
      email: 'demo@example.com',
      createdAt: new Date().toISOString(),
      stats: {
        recipesGenerated: 5,
        recipesCooked: 3,
        soundParticlesAdded: 12,
        plantLevel: 3,
        totalPlayTime: 3600
      }
    }
  })
})

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

// WebSocket handling
io.on('connection', (socket) => {
  console.log('🔗 New client connected:', socket.id)

  // Send initial soundscape data
  socket.emit('soundscape_update', {
    particleCount: Math.floor(Math.random() * 10000) + 5000,
    activeUsers: Math.floor(Math.random() * 1000) + 200,
    timestamp: new Date().toISOString()
  })

  // Handle sound particles
  socket.on('sound_particle', (data) => {
    console.log('🎵 Sound particle received:', data.type)
    
    const particle = {
      ...data,
      id: Date.now(),
      timestamp: new Date().toISOString()
    }
    
    // Broadcast to all other clients
    socket.broadcast.emit('sound_particle_added', particle)
    // Also send back to sender for confirmation
    socket.emit('sound_particle_added', particle)
  })

  // Handle plant updates
  socket.on('plant_update', (data) => {
    console.log('🌿 Plant update received')
    
    const update = {
      ...data,
      timestamp: new Date().toISOString()
    }
    
    socket.broadcast.emit('plant_updated', update)
    socket.emit('plant_updated', update)
  })

  // Handle cooking events
  socket.on('cooking_event', (data) => {
    console.log('🍳 Cooking event received:', data.action)
    
    const event = {
      ...data,
      timestamp: new Date().toISOString()
    }
    
    // Broadcast to all clients including sender
    io.emit('cooking_activity', event)
  })

  // Handle get soundscape request
  socket.on('get_soundscape', () => {
    socket.emit('soundscape_data', {
      particleCount: Math.floor(Math.random() * 10000) + 5000,
      activeUsers: Math.floor(Math.random() * 1000) + 200,
      timestamp: new Date().toISOString()
    })
  })

  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id)
  })
})

console.log('✅ WebSocket server initialized')

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack)
  res.status(500).json({
    error: {
      message: 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  })
})

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`🔗 API: http://localhost:${PORT}/api`)
  console.log(`🌐 WebSocket: ws://localhost:${PORT}`)
  console.log(`📁 Press Ctrl+C to stop`)
})

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...')
  server.close(() => {
    console.log('✅ Server closed')
    process.exit(0)
  })
})
