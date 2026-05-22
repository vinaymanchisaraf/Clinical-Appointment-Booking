import { useEffect, useState } from 'react'
import axios from 'axios'

import VoiceRecorder from '../../components/VoiceRecorder/VoiceRecorder'
import ChatWindow from '../../components/ChatWindow/ChatWindow'
import LanguageSwitcher from '../../components/LanguageSwitcher/LanguageSwitcher'

const Home = () => {

  const [transcript, setTranscript] = useState('')

  const [aiResponse, setAiResponse] = useState('')

  const [language, setLanguage] = useState('en-US')

  useEffect(() => {

    if (!transcript) return

    const fetchAIResponse = async () => {

      try {

        const response = await axios.post(
          'https://clinical-appointment-booking.onrender.com/voice/chat',
          {
            text: transcript
          }
        )

        setAiResponse(response.data.response)

      } catch (error) {

        console.log(error)

      }
    }

    fetchAIResponse()

  }, [transcript])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white overflow-hidden">

      <div className="flex items-center justify-between px-10 py-6 border-b border-zinc-800">

        <div>
          <h1 className="text-5xl font-bold tracking-tight">
            Voice AI Agent
          </h1>

          <p className="text-zinc-400 mt-2">
            Real-Time Clinical Appointment Assistant
          </p>
        </div>

        <LanguageSwitcher
          language={language}
          setLanguage={setLanguage}
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-8 p-10">

        <VoiceRecorder
          onTranscript={setTranscript}
          language={language}
        />

        <ChatWindow
          transcript={transcript}
          aiResponse={aiResponse}
        />

      </div>

    </div>
  )
}

export default Home