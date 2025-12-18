import * as THREE from 'three'

// Create a simple plant geometry
export const createPlantGeometry = (options = {}) => {
  const {
    height = 10,
    stemRadius = 0.3,
    leafCount = 8,
    leafSize = 1,
    curvature = 0.5,
    color = 0x10b981
  } = options

  const group = new THREE.Group()

  // Create stem
  const stemGeometry = new THREE.CylinderGeometry(
    stemRadius * 0.8,
    stemRadius,
    height,
    8
  )
  const stemMaterial = new THREE.MeshPhongMaterial({ 
    color,
    shininess: 30 
  })
  const stem = new THREE.Mesh(stemGeometry, stemMaterial)
  group.add(stem)

  // Create leaves
  const leafGeometry = new THREE.ConeGeometry(leafSize * 0.5, leafSize, 4)
  const leafMaterial = new THREE.MeshPhongMaterial({ 
    color: color * 0.8,
    shininess: 50 
  })

  for (let i = 0; i < leafCount; i++) {
    const angle = (i / leafCount) * Math.PI * 2
    const leafHeight = height * (0.3 + Math.random() * 0.4)
    const leafDistance = stemRadius * 2 + Math.random() * 0.5

    const leaf = new THREE.Mesh(leafGeometry, leafMaterial)
    
    leaf.position.x = Math.sin(angle) * leafDistance
    leaf.position.y = leafHeight
    leaf.position.z = Math.cos(angle) * leafDistance
    
    leaf.rotation.x = Math.PI / 2
    leaf.rotation.z = angle + (Math.random() - 0.5) * curvature
    
    leaf.scale.set(
      0.8 + Math.random() * 0.4,
      0.8 + Math.random() * 0.4,
      0.8 + Math.random() * 0.4
    )

    group.add(leaf)
  }

  return group
}

// Create particle system
export const createParticleSystem = (count = 100, color = 0xffffff) => {
  const particles = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)

  const colorObj = new THREE.Color(color)

  for (let i = 0; i < count; i++) {
    // Positions
    positions[i * 3] = (Math.random() - 0.5) * 10
    positions[i * 3 + 1] = Math.random() * 5
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10

    // Colors
    colors[i * 3] = colorObj.r * (0.8 + Math.random() * 0.2)
    colors[i * 3 + 1] = colorObj.g * (0.8 + Math.random() * 0.2)
    colors[i * 3 + 2] = colorObj.b * (0.8 + Math.random() * 0.2)

    // Sizes
    sizes[i] = Math.random() * 0.1 + 0.05
  }

  particles.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particles.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

  const material = new THREE.PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  })

  return new THREE.Points(particles, material)
}

// Create a glowing material
export const createGlowingMaterial = (color = 0x10b981, intensity = 1) => {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.3 * intensity,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  })
}

// Create a gradient texture
export const createGradientTexture = (colors = ['#10b981', '#8b5cf6']) => {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 1

  const ctx = canvas.getContext('2d')
  const gradient = ctx.createLinearGradient(0, 0, 256, 0)

  colors.forEach((color, index) => {
    gradient.addColorStop(index / (colors.length - 1), color)
  })

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 256, 1)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true

  return texture
}

// Animate plant growth
export const animatePlantGrowth = (plantGroup, targetHeight, duration = 2000) => {
  const startHeight = plantGroup.scale.y
  const startTime = Date.now()

  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Ease out function
    const easeProgress = 1 - Math.pow(1 - progress, 3)
    
    plantGroup.scale.y = startHeight + (targetHeight - startHeight) * easeProgress
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  animate()
}

// Create a simple terrain
export const createTerrain = (width = 20, height = 20, segments = 32) => {
  const geometry = new THREE.PlaneGeometry(width, height, segments, segments)
  const material = new THREE.MeshPhongMaterial({ 
    color: 0x475569,
    shininess: 10 
  })

  const mesh = new THREE.Mesh(geometry, material)
  mesh.rotation.x = -Math.PI / 2
  
  // Add some random vertices for terrain variation
  const vertices = geometry.attributes.position.array
  for (let i = 0; i < vertices.length; i += 3) {
    const x = vertices[i]
    const z = vertices[i + 2]
    const distance = Math.sqrt(x * x + z * z)
    const noise = Math.sin(x * 0.5) * Math.cos(z * 0.5) * 0.3
    vertices[i + 1] = noise * Math.exp(-distance * 0.1)
  }

  geometry.computeVertexNormals()
  return mesh
}

// Create a simple sky
export const createSky = (radius = 50) => {
  const geometry = new THREE.SphereGeometry(radius, 32, 32)
  const material = new THREE.MeshBasicMaterial({
    color: 0x87ceeb,
    side: THREE.BackSide,
    transparent: true,
    opacity: 0.5
  })

  return new THREE.Mesh(geometry, material)
}

// Get camera position for orbit
export const getOrbitPosition = (angle, distance, height = 5) => {
  return {
    x: Math.sin(angle) * distance,
    y: height,
    z: Math.cos(angle) * distance
  }
}

// Create a light setup for plant scene
export const createPlantLights = () => {
  const lights = new THREE.Group()

  // Main directional light (sun)
  const sunLight = new THREE.DirectionalLight(0xffffff, 1)
  sunLight.position.set(5, 10, 5)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.width = 2048
  sunLight.shadow.mapSize.height = 2048
  lights.add(sunLight)

  // Fill light
  const fillLight = new THREE.DirectionalLight(0x87ceeb, 0.3)
  fillLight.position.set(-5, 5, -5)
  lights.add(fillLight)

  // Ambient light
  const ambientLight = new THREE.AmbientLight(0x404040, 0.5)
  lights.add(ambientLight)

  // Point light for glow effect
  const pointLight = new THREE.PointLight(0x10b981, 0.5, 10)
  pointLight.position.set(0, 3, 0)
  lights.add(pointLight)

  return lights
}

// Check WebGL support
export const isWebGLSupported = () => {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && 
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch (e) {
    return false
  }
}
