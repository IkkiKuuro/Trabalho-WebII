import React from 'react'
import './CardDiferencial.css'

function CardDiferencial({ titulo, descricao, destaque, icone }) {
  return (
    <div className="card-diferencial">

      <div className="card-diferencial-topo">
        <div className="card-diferencial-icone" aria-hidden="true">
          {icone}
        </div>
        {destaque && (
          <span className="card-diferencial-destaque">
            {destaque}
          </span>
        )}
      </div>

      <h3 className="card-diferencial-titulo">{titulo}</h3>

      <p className="card-diferencial-descricao">{descricao}</p>
    </div>
  )
}

export default CardDiferencial
