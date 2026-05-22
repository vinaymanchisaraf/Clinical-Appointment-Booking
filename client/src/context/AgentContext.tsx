import { createContext, useState } from 'react'

export const AgentContext = createContext<any>(null)

const AgentProvider = ({ children }: any) => {
  const [messages, setMessages] = useState([])

  return (
    <AgentContext.Provider value={{ messages, setMessages }}>
      {children}
    </AgentContext.Provider>
  )
}

export default AgentProvider