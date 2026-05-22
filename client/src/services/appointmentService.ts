import axios from 'axios'

const API = 'http://localhost:8000'

export const getAppointments = async () => {
  const response = await axios.get(`${API}/appointments`)
  return response.data
}