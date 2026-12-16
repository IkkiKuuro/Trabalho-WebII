import React from 'react'
import Hero from '../components/Hero.jsx'
import Modalidades from '../components/Modalidades.jsx'
import Diferenciais from '../components/Diferenciais.jsx'

/**
 * ==============================================================================
 * PÁGINA: Inicio (Apresentação Institucional da Arena Sunset)
 * ==============================================================================
 * Reúne as seções de boas-vindas (Hero), modalidades esportivas e diferenciais
 * da infraestrutura na rota raiz ('/').
 * ==============================================================================
 */
function Inicio() {
  return (
    <>
      {/* Seção Hero com Slogan, Badges e Botões CTA */}
      <Hero />

      {/* Seção com Cards das 3 Modalidades Esportivas */}
      <Modalidades />

      {/* Seção com Cards dos 4 Diferenciais da Infraestrutura */}
      <Diferenciais />
    </>
  )
}

export default Inicio
