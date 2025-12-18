class WebSocketService {
  constructor() {
    this.socket = null
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.reconnectDelay = 1000
    this.listeners = new Map()
    this.connected = false
  }

  connect(url) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      return
    }

    try {
      this.socket = new WebSocket(url)

      this.socket.onopen = () => {
        console.log('WebSocket connected')
        this.connected = true
        this.reconnectAttempts = 0
        this.emit('connected', null)
      }

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          const { type, payload } = data
          this.emit(type, payload)
        } catch (error) {
          console.error('Error parsing WebSocket message:', error)
        }
      }

      this.socket.onclose = () => {
        console.log('WebSocket disconnected')
        this.connected = false
        this.emit('disconnected', null)
        this.attemptReconnect(url)
      }

      this.socket.onerror = (error) => {
        console.error('WebSocket error:', error)
        this.emit('error', error)
      }
    } catch (error) {
      console.error('Error connecting WebSocket:', error)
    }
  }

  attemptReconnect(url) {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.log('Max reconnection attempts reached')
      return
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)

    setTimeout(() => {
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`)
      this.connect(url)
    }, Math.min(delay, 30000)) // Max 30 second delay
  }

  send(type, payload) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      const message = JSON.stringify({ type, payload })
      this.socket.send(message)
    } else {
      console.warn('WebSocket not connected')
    }
  }

  on(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set())
    }
    this.listeners.get(type).add(callback)
  }

  off(type, callback) {
    if (this.listeners.has(type)) {
      this.listeners.get(type).delete(callback)
    }
  }

  emit(type, payload) {
    if (this.listeners.has(type)) {
      this.listeners.get(type).forEach(callback => {
        try {
          callback(payload)
        } catch (error) {
          console.error(`Error in listener for ${type}:`, error)
        }
      })
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close()
      this.socket = null
      this.connected = false
      this.listeners.clear()
    }
  }

  // Convenience methods for our app
  sendSoundParticle(particle) {
    this.send('sound_particle', particle)
  }

  sendPlantUpdate(update) {
    this.send('plant_update', update)
  }

  sendCookingEvent(event) {
    this.send('cooking_event', event)
  }

  onSoundscapeUpdate(callback) {
    this.on('soundscape_update', callback)
  }

  onPlantSync(callback) {
    this.on('plant_sync', callback)
  }

  onGlobalEvent(callback) {
    this.on('global_event', callback)
  }
}

// Create singleton instance
const websocketService = new WebSocketService()

export default websocketService
