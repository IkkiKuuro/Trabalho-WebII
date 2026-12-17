import React from 'react'
import { useOutletContext } from 'react-router-dom'
import FormularioCadastro from '../components/FormularioCadastro.jsx'
import ListaAtletas from '../components/ListaAtletas.jsx'

function Cadastro() {
  const { atletas, onCadastrarAtleta, onRemoverAtleta } = useOutletContext()

  return (
    <section id="cadastro" className="cadastro-secao">
      <div className="container">

        <FormularioCadastro onCadastrarAtleta={onCadastrarAtleta} />

        <ListaAtletas
          atletas={atletas}
          onRemoverAtleta={onRemoverAtleta}
        />
      </div>
    </section>
  )
}

export default Cadastro
