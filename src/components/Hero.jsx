import React from 'react'
import { Link } from 'react-router-dom'
import BadgeExemplo from './BadgeExemplo.jsx'
import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero-secao">
      <div className="container hero-container">

        <div className="hero-badges">
          <BadgeExemplo texto="Sunset Sand Sports" tipo="destaque" />
          <BadgeExemplo texto="Complexo Esportivo de Areia" tipo="esporte" />
        </div>

        <p className="hero-slogan">
          Onde o esporte na areia encontra a energia do pôr do sol
        </p>

        <h1 className="hero-titulo">
          Viva a Experiência dos Esportes de Areia na Arena Sunset
        </h1>

        <p className="hero-descricao">
          Quadras profissionais de Beach Tennis, Futevôlei e Vôlei de Praia em um
          complexo esportivo completo com iluminação noturna e areia de padrão oficial.
        </p>

        <div className="hero-acoes">
          <Link to="/cadastro" className="hero-btn hero-btn--primary">
            <span>Garantir Meu Cadastro</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
          <a href="#modalidades" className="hero-btn hero-btn--secondary">
            <span>Conhecer as Modalidades</span>
          </a>
        </div>

        <div className="hero-destaques">
          <div className="hero-destaque-item">
            <span className="hero-destaque-ponto" aria-hidden="true"></span>
            <span>4 Quadras Oficiais</span>
          </div>
          <div className="hero-destaque-item">
            <span className="hero-destaque-ponto" aria-hidden="true"></span>
            <span>Areia Padrão Torneio</span>
          </div>
          <div className="hero-destaque-item">
            <span className="hero-destaque-ponto" aria-hidden="true"></span>
            <span>Iluminação Noturna</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
