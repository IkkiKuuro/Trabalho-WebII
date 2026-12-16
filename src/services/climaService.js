import axios from 'axios'

/**
 * ==============================================================================
 * SERVIÇO DE CLIMA: climaService.js (Open-Meteo API)
 * ==============================================================================
 *
 * CONCEITOS IMPORTANTES PARA A DEFESA / APRESENTAÇÃO:
 *
 * 1. CONSUMO DE API EXTERNA COM AXIOS:
 *    Utilizamos a biblioteca 'axios' para realizar requisições HTTP GET à API
 *    pública e gratuita Open-Meteo, obtendo dados meteorológicos em tempo real
 *    para Tabuleiro do Norte - CE (onde fica o campus do IFCE).
 *
 * 2. SEPARAÇÃO DE RESPONSABILIDADES:
 *    Isolar a chamada da API em 'src/services/' mantém os componentes React
 *    limpos, focados apenas na interface e no gerenciamento de estado.
 * ==============================================================================
 */

// Coordenadas geográficas de Tabuleiro do Norte - CE
const LATITUDE_ARENA = -5.2528
const LONGITUDE_ARENA = -38.1303

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast'

/**
 * Busca as condições climáticas atuais da Arena Sunset na API Open-Meteo.
 * @returns {Promise<Object>} Dados atuais de temperatura, vento e horário
 */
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
