import React from 'react'
import CardAtleta from './CardAtleta.jsx'
import './ListaAtletas.css'

function ListaAtletas({ atletas = [], onRemoverAtleta }) {
  const total = atletas.length

  return (
    <section className="lista-atletas-secao" aria-labelledby="titulo-lista-atletas">

      <div className="lista-atletas-cabecalho">
        <div>
          <h3 id="titulo-lista-atletas" className="lista-atletas-titulo">
            Atletas Inscritos na Sessão
          </h3>
          <p className="lista-atletas-subtitulo">
            Listagem dinâmica atualizada em tempo real via controle de estado do React.
          </p>
        </div>

        <span className="badge-contador" aria-live="polite">
          {total} {total === 1 ? 'atleta' : 'atletas'}
        </span>
      </div>

      {total === 0 ? (
        <div className="lista-vazia" role="region" aria-label="Nenhum atleta cadastrado">
          <div className="icone-vazio-container" aria-hidden="true">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M7 15h0" />
              <path d="M2 9.5h20" />
              <circle cx="12" cy="14" r="2" />
            </svg>
          </div>
          <h4 className="titulo-vazio">Nenhum atleta cadastrado ainda</h4>
          <p className="texto-vazio">
            Preencha o formulário acima para registrar o primeiro atleta na arena e acompanhar as inscrições em tempo real.
          </p>
        </div>
      ) : (
        <div className="grade-atletas" role="list">
          {atletas.map((atleta) => (
            <CardAtleta
              key={atleta.id}
              id={atleta.id}
              nome={atleta.nome}
              email={atleta.email}
              telefone={atleta.telefone}
              modalidade={atleta.modalidade}
              dataCadastro={atleta.dataCadastro}
              onRemover={onRemoverAtleta}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListaAtletas
