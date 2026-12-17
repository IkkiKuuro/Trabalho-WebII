import axios from 'axios'

const LATITUDE_ARENA = -5.2528
const LONGITUDE_ARENA = -38.1303

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast'

export async function buscarClimaArena() {
  const resposta = await axios.get(OPEN_METEO_URL, {
    params: {
      latitude: LATITUDE_ARENA,
      longitude: LONGITUDE_ARENA,
      current: 'temperature_2m,wind_speed_10m,weather_code',
      timezone: 'America/Fortaleza'
    }
  })

  return resposta.data
}
