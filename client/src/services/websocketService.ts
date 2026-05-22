const SOCKET_URL = 'ws://localhost:8000/ws'

export const createSocketConnection = () => {
  return new WebSocket(SOCKET_URL)
}