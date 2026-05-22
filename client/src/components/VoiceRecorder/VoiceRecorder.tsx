import { Mic } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    webkitSpeechRecognition: any
  }
}

interface Props {
  onTranscript?: (text: string) => void
  language?: string
}

const VoiceRecorder = ({
  onTranscript,
  language = 'en-US'
}: Props) => {

  const [recording, setRecording] = useState(false)

  const recognitionRef = useRef<any>(null)

  useEffect(() => {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition

    const recognition = new SpeechRecognition()

    recognition.continuous = false

    recognition.interimResults = false

    recognition.lang = language

    recognition.onresult = (event: any) => {

      const transcript =
        event.results[0][0].transcript

      if (onTranscript) {
        onTranscript(transcript)
      }
    }

    recognition.onend = () => {
      setRecording(false)
    }

    recognitionRef.current = recognition

  }, [language, onTranscript])

  const toggleRecording = () => {

    if (!recording) {

      recognitionRef.current.start()

      setRecording(true)

    } else {

      recognitionRef.current.stop()

      setRecording(false)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold">
            Voice Assistant
          </h2>

          <p className="text-zinc-400 mt-2">
            Speak naturally in English, Hindi or Tamil
          </p>

        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          animate={{
            scale: recording ? [1, 1.1, 1] : 1,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          onClick={toggleRecording}
          className={`
            w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300
            
            ${
              recording
                ? 'bg-red-500 shadow-red-500/50'
                : 'bg-blue-600 shadow-blue-500/50'
            }
          `}
        >

          <Mic size={38} />

        </motion.button>

      </div>

      <div className="mt-20 flex flex-col items-center">

        <p className="text-3xl font-medium">

          {
            recording
              ? 'Listening...'
              : 'Tap microphone to start speaking'
          }

        </p>

      </div>

    </div>
  )
}

export default VoiceRecorder