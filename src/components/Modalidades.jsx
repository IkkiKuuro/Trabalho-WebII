import React from 'react'
import CardModalidade from './CardModalidade.jsx'
import './Modalidades.css'

function Modalidades() {

  const modalidades = [
    {
      id: 'beach-tennis',
      titulo: 'Beach Tennis',
      badge: 'Mais Popular',
      tipo: 'destaque',
      descricao:
        'Dinamismo, agilidade e fácil aprendizado em duplas na areia. A febre esportiva nacional praticada com raquetes e bolas despressurizadas.',
      detalhes: [
        'Partidas dinâmicas e divertidas em duplas',
        'Aulas do nível iniciante ao avançado',
        'Raquetes e bolinhas oficiais disponíveis'
      ],
      icone: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M4.93 4.93l4.24 4.24" />
          <path d="M14.83 14.83l4.24 4.24" />
          <path d="M14.83 9.17l4.24-4.24" />
          <path d="M4.93 19.07l4.24-4.24" />
        </svg>
      )
    },
    {
      id: 'futevolei',
      titulo: 'Futevôlei',
      badge: 'Alta Intensidade',
      tipo: 'solar',
      descricao:
        'Controle refinado de bola, impulsão atlética e agilidade utilizando pés, ombros e cabeça, combinando a paixão do futebol com o ambiente da areia.',
      detalhes: [
        'Excelente queima calórica e tônus muscular',
        'Trabalho de coordenação e reflexos rápidos',
        'Clínicas técnicas e treinos funcionais'
      ],
      icone: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      )
    },
    {
      id: 'volei-de-praia',
      titulo: 'Vôlei de Praia',
      badge: 'Tradição Olímpica',
      tipo: 'esporte',
      descricao:
        'Tradição consagrada com saques, levantamentos, ataques e bloqueios em areia limpa e fofa de padrão internacional.',
      detalhes: [
        'Tradição e cooperação em equipe',
        'Formações em duplas ou quartetos mistos',
        'Torneios internos e festivais mensais'
      ],
      icone: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      )
    }
  ]

  return (
    <section id="modalidades" className="modalidades-secao">
      <div className="container">

        <div className="modalidades-cabecalho">
          <span className="modalidades-categoria">Modalidades da Arena</span>
          <h2 className="modalidades-titulo">Modalidades Esportivas</h2>
          <p className="modalidades-subtitulo">
            Estrutura preparada para todos os níveis, do iniciante ao avançado
          </p>
        </div>

        <div className="modalidades-grid">
          {modalidades.map((modalidade) => (
            <CardModalidade
              key={modalidade.id}
              titulo={modalidade.titulo}
              descricao={modalidade.descricao}
              icone={modalidade.icone}
              detalhes={modalidade.detalhes}
              badge={modalidade.badge}
              tipo={modalidade.tipo}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Modalidades
