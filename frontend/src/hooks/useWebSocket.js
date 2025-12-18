import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'

const useWebSocket = () => {
  const [connected, setConnected] = useState(false)
  const [soundscapeData, setSoundscapeData] = useState(null)
  const [ws, setWs] = useState(null)

  const connect = useCallback(() => {
    // In production, use actual WebSocket URL
    // const socket = new WebSocket('ws://localhost:5001')
    const socket = {
      send: () => {},
      close: () => {},
      onopen: null,
      onmessage: null,
      onclose: null,
      onerror: null,
    }

    // Simulate connection
    setTimeout(() => {
      setConnected(true)
      toast.success('Connected to global soundscape!')
    }, 1000)

    // Simulate incoming data
    const interval = setInterval(() => {
      setSoundscapeData({
        particleCount: Math.floor(Math.random() * 10000) + 5000,
        activeUsers: Math.floor(Math.random() * 1000) + 200,
        regionActivity: {
          asia: Math.floor(Math.random() * 100),
          europe: Math.floor(Math.random() * 100),
          americas: Math.floor(Math.random() * 100),
          africa: Math.floor(Math.random() * 100),
          oceania: Math.floor(Math.random() * 100),
        },
        timestamp: new Date().toISOString(),
      })
    }, 5000)

    setWs(socket)

    return () => {
      clearInterval(interval)
      socket.close?.()
    }
  }, [])

  useEffect(() => {
    const cleanup = connect()
    return cleanup
  }, [connect])

  const sendSoundParticle = useCallback((particle) => {
    if (ws && connected) {
      // In production: ws.send(JSON.stringify(particle))
      console.log('Sending sound particle:', particle)
      toast.success('Sound particle broadcasted globally!')
    } else {
      toast.error('Not connected to soundscape')
    }
  }, [ws, connected])

  const sendPlantUpdate = useCallback((update) => {
    if (ws && connected) {
      // In production: ws.send(JSON.stringify(update))
      console.log('Sending plant update:', update)
    }
  }, [ws, connected])

  return {
    connected,
    soundscapeData,
    sendSoundParticle,
    sendPlantUpdate,
    reconnect: connect,
  }
}

export default useWebSocket
