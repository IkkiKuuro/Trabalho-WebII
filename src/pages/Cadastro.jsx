import React from 'react'
import { useOutletContext } from 'react-router-dom'
import FormularioCadastro from '../components/FormularioCadastro.jsx'
import ListaAtletas from '../components/ListaAtletas.jsx'

/**
 * ==============================================================================
 * PÁGINA: Cadastro (Registro e Listagem de Atletas)
 * ==============================================================================
 * Consome o estado compartilhado 'atletas' e as funções manipuladoras fornecidas
 * pelo componente pai (App.jsx) através do hook 'useOutletContext()'.
 * Assim, os atletas cadastrados permanecem salvos durante a navegação na SPA.
 * ==============================================================================
 */
function Cadastro() {
  const { atletas, onCadastrarAtleta, onRemoverAtleta } = useOutletContext()

  return (
    <section id="cadastro" className="cadastro-secao">
      <div className="container">
        {/* Formulário Controlado para Registro de Atletas */}
        <FormularioCadastro onCadastrarAtleta={onCadastrarAtleta} />

        {/* Listagem Reativa de Atletas Cadastrados com Remoção e Empty State */}
        <ListaAtletas
          atletas={atletas}
          onRemoverAtleta={onRemoverAtleta}
        />
      </div>
    </section>
  )
}

export default Cadastro
