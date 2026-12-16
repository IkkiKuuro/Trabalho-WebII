import React, { useEffect, useState } from 'react'
import { buscarClimaArena } from '../services/climaService.js'
import BadgeExemplo from '../components/BadgeExemplo.jsx'
import './Clima.css'

/**
 * ==============================================================================
 * PÁGINA: Clima (Condições Climáticas em Tempo Real - Open-Meteo)
 * ==============================================================================
 *
 * CONCEITOS IMPORTANTES PARA A DEFESA / APRESENTAÇÃO:
 *
 * 1. EFEITOS COLATERAIS COM useEffect:
 *    O hook 'useEffect(..., [])' executa a busca assíncrona na API Open-Meteo
 *    assim que o componente é montado na tela.
 *
 * 2. REQUISIÇÃO ASSÍNCRONA COM async/await E try/catch:
 *    Como operações de rede são assíncronas, declaramos uma função 'async'
 *    interna ao 'useEffect' utilizando 'await' para aguardar a resposta do
 *    'axios', tratando falhas com 'try/catch' e encerrando o carregamento no
 *    bloco 'finally'.
 *
 * 3. GERENCIAMENTO DE ESTADO COM useState:
 *    Controlamos três estados essenciais de UX para consumo de APIs:
 *    - 'clima': armazena os dados retornados pela Open-Meteo.
 *    - 'carregando': exibe feedback visual enquanto a requisição está em curso.
 *    - 'erro': exibe mensagem amigável caso haja falha de conexão ou API.
 * ==============================================================================
 */

/**
 * Gera uma recomendação esportiva dinâmica com base na temperatura e no vento.
 * @param {number} temperatura - Temperatura atual em °C
 * @param {number} velocidadeVento - Velocidade do vento em km/h
 * @returns {Object} Objeto com nível ('ideal' | 'atencao' | 'alerta'), título e mensagem
 */
function gerarRecomendacaoAtleta(temperatura, velocidadeVento) {
  if (velocidadeVento >= 25) {
    return {
      nivel: 'alerta',
      selo: 'Atenção ao Vento Forte',
      titulo: 'Rajadas intensas nas quadras de areia',
      mensagem:
        'O vento está acima de 25 km/h. Em jogos de Beach Tennis e Vôlei de Praia, ajuste a força dos saques e evite bolas muito altas.'
    }
  }

  if (temperatura >= 34) {
    return {
      nivel: 'atencao',
      selo: 'Calor Intenso',
      titulo: 'Hidratação reforçada recomendada',
      mensagem:
        'A temperatura está elevada na areia. Use protetor solar, faça pausas regulares na sombra e mantenha a garrafa de água sempre por perto.'
    }
  }

  return {
    nivel: 'ideal',
    selo: 'Condições Ideais',
    titulo: 'Clima perfeito para jogar na Arena Sunset!',
    mensagem:
      'Temperatura agradável e vento controlado para partidas de Beach Tennis, Vôlei de Praia e Futevôlei com máxima performance.'
  }
}

function Clima() {
  const [clima, setClima] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const carregarDadosClima = async () => {
    setCarregando(true)
    setErro('')

    try {
      const dados = await buscarClimaArena()
      setClima(dados.current)
    } catch (err) {
      setErro(
        'Não foi possível consultar as condições climáticas no momento. Verifique sua conexão e tente novamente.'
      )
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarDadosClima()
  }, [])

  const recomendacao = clima
    ? gerarRecomendacaoAtleta(clima.temperature_2m, clima.wind_speed_10m)
    : null

  return (
    <section className="clima-secao">
      <div className="container">
        {/* Cabeçalho da Seção */}
        <header className="clima-cabecalho">
          <div className="clima-badges">
            <BadgeExemplo texto="Tempo Real • Open-Meteo" tipo="esporte" />
            <BadgeExemplo texto="Tabuleiro do Norte - CE" tipo="destaque" />
          </div>
          <h1 className="clima-titulo">Condições Climáticas da Arena</h1>
          <p className="clima-subtitulo">
            Acompanhe temperatura e vento antes de entrar em quadra para aproveitar
            melhor o seu jogo na areia.
          </p>
        </header>

        {/* Estado de Carregamento */}
        {carregando && (
          <div className="clima-estado clima-estado--carregando" role="status">
            <div className="clima-spinner" aria-hidden="true"></div>
            <p className="clima-estado-texto">
              Consultando previsão meteorológica em tempo real...
            </p>
          </div>
        )}

        {/* Estado de Erro */}
        {!carregando && erro && (
          <div className="clima-estado clima-estado--erro" role="alert">
            <h2 className="clima-erro-titulo">Falha ao carregar o clima</h2>
            <p className="clima-estado-texto">{erro}</p>
            <button
              type="button"
              className="clima-btn-atualizar"
              onClick={carregarDadosClima}
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {/* Exibição dos Dados Climáticos e Recomendação */}
        {!carregando && !erro && clima && (
          <div className="clima-conteudo">
            <div className="clima-grid">
              {/* Card 1: Temperatura Atual */}
              <article className="clima-card clima-card--temperatura">
                <div className="clima-card-topo">
                  <span className="clima-card-rotulo">Temperatura Atual</span>
                  <div className="clima-card-icone clima-card-icone--sol" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                    </svg>
                  </div>
                </div>
                <p className="clima-card-valor">{clima.temperature_2m} °C</p>
                <p className="clima-card-detalhe">
                  Sensação térmica na área das quadras abertas
                </p>
              </article>

              {/* Card 2: Velocidade do Vento */}
              <article className="clima-card clima-card--vento">
                <div className="clima-card-topo">
                  <span className="clima-card-rotulo">Velocidade do Vento</span>
                  <div className="clima-card-icone clima-card-icone--vento" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                    </svg>
                  </div>
                </div>
                <p className="clima-card-valor">{clima.wind_speed_10m} km/h</p>
                <p className="clima-card-detalhe">
                  Medição a 10m de altura para esportes de rede
                </p>
              </article>
            </div>

            {/* Painel de Recomendação Dinâmica ao Atleta */}
            {recomendacao && (
              <article className={`clima-recomendacao clima-recomendacao--${recomendacao.nivel}`}>
                <div className="clima-recomendacao-cabecalho">
                  <span className="clima-recomendacao-selo">{recomendacao.selo}</span>
                  <button
                    type="button"
                    className="clima-btn-atualizar clima-btn-atualizar--secundario"
                    onClick={carregarDadosClima}
                  >
                    Atualizar Agora
                  </button>
                </div>
                <h2 className="clima-recomendacao-titulo">{recomendacao.titulo}</h2>
                <p className="clima-recomendacao-mensagem">{recomendacao.mensagem}</p>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Clima
