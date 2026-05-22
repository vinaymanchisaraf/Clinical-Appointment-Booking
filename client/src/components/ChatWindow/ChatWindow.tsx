import { useEffect, useRef, useState } from 'react'

interface Props {
  transcript: string
  aiResponse: string
}

interface Message {
  sender: 'user' | 'ai'
  text: string
}

const ChatWindow = ({
  transcript,
  aiResponse
}: Props) => {

  const [messages, setMessages] = useState<Message[]>([])

  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  // ADD USER MESSAGE

  useEffect(() => {

    if (!transcript) return

    setMessages(prev => {

      const alreadyExists = prev.some(
        msg => msg.text === transcript
      )

      if (alreadyExists) return prev

      return [
        ...prev,
        {
          sender: 'user',
          text: transcript
        }
      ]
    })

  }, [transcript])


  useEffect(() => {

    if (!aiResponse) return

    setMessages(prev => {

      const alreadyExists = prev.some(
        msg => msg.text === aiResponse
      )

      if (alreadyExists) return prev

      return [
        ...prev,
        {
          sender: 'ai',
          text: aiResponse
        }
      ]
    })

    const speech = new SpeechSynthesisUtterance(aiResponse)

    speech.lang = 'en-US'

    speech.rate = 1

    speech.pitch = 1

    window.speechSynthesis.speak(speech)

  }, [aiResponse])

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    })

  }, [messages])

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl min-h-[650px] flex flex-col">

      {/* HEADER */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-bold">
            AI Conversation
          </h2>

          <p className="text-zinc-400 mt-2">
            Real-time clinical voice assistant
          </p>

        </div>

        <div className="flex items-center gap-2">

          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

          <span className="text-sm text-zinc-400">
            Online
          </span>

        </div>

      </div>

      {/* CHAT AREA */}

      <div className="flex-1 overflow-y-auto space-y-6 pr-2">

        {messages.map((message, index) => (

          <div
            key={index}
            className={`flex ${
              message.sender === 'user'
                ? 'justify-end'
                : 'justify-start'
            }`}
          >

            <div
              className={`
                px-6 py-4 rounded-3xl max-w-[80%] text-lg leading-relaxed shadow-lg

                ${
                  message.sender === 'user'
                    ? 'bg-zinc-800 rounded-tr-sm'
                    : 'bg-blue-600 rounded-tl-sm'
                }
              `}
            >

              {message.text}

            </div>

          </div>

        ))}
        {aiResponse && (

          <div className="flex justify-start">

            <div className="bg-blue-600/30 px-5 py-4 rounded-3xl rounded-tl-sm flex gap-2">

              <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>

              <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></div>

              <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></div>

            </div>

          </div>

        )}

        <div ref={messagesEndRef} />

      </div>

      <div className="mt-8 border-t border-white/10 pt-5">

        <div className="bg-zinc-900/70 border border-zinc-700 rounded-2xl px-5 py-4">

          <p className="text-zinc-400">

            🎤 Speak naturally to interact with the AI assistant

          </p>

        </div>

      </div>

    </div>
  )
}

export default ChatWindow