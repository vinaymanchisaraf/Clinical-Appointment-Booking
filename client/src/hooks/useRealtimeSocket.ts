import { useEffect } from 'react'
import { createSocketConnection } from '../services/websocketService'

const useRealtimeSocket = () => {
  useEffect(() => {
    const socket = createSocketConnection()

    socket.onopen = () => {
      console.log('Connected')
    }

    return () => {
      socket.close()
    }
  }, [])
}

export default useRealtimeSocket