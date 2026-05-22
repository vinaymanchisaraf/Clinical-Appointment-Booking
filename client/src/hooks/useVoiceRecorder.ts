import { useState } from 'react'

const useVoiceRecorder = () => {
  const [recording, setRecording] = useState(false)

  const startRecording = () => {
    setRecording(true)
  }

  const stopRecording = () => {
    setRecording(false)
  }

  return {
    recording,
    startRecording,
    stopRecording,
  }
}

export default useVoiceRecorder