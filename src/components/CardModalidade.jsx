import React from 'react'
import { Link } from 'react-router-dom'
import './CardModalidade.css'

function CardModalidade({
  titulo,
  descricao,
  icone,
  detalhes = [],
  badge = 'Modalidade Oficial',
  tipo = 'padrao'
}) {
  return (
    <article className={`card-modalidade card-modalidade--${tipo}`}>

      <div className="card-modalidade-topo">
        <div className="card-modalidade-icone" aria-hidden="true">
          {icone}
        </div>
        <span className="card-modalidade-badge">{badge}</span>
      </div>

      <h3 className="card-modalidade-titulo">{titulo}</h3>

      <p className="card-modalidade-descricao">{descricao}</p>

      {detalhes && detalhes.length > 0 && (
        <ul className="card-modalidade-detalhes">
          {detalhes.map((item, index) => (
            <li key={index} className="card-modalidade-detalhe-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="card-modalidade-check" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="card-modalidade-rodape">
        <Link to="/cadastro" className="card-modalidade-link">
          <span>Praticar {titulo}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  )
}

export default CardModalidade
