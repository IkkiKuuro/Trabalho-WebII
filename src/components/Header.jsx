import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const { pathname } = useLocation()

  return (
    <header className="header-principal">
      <div className="container header-container">

        <Link to="/" className="header-logo" title="Ir para o início - Arena Sunset">
          <div className="header-logo-icone" aria-hidden="true">

            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          </div>
          <div className="header-logo-textos">
            <span className="header-logo-titulo">Arena Sunset</span>
            <span className="header-logo-subtitulo">Sunset Sand Sports</span>
          </div>
        </Link>

        <nav className="header-nav" aria-label="Navegação principal">
          <ul className="header-nav-lista">
            <li className="header-nav-item">
              <Link
                to="/"
                className={`header-nav-link ${pathname === '/' ? 'header-nav-link--ativo' : ''}`}
              >
                Início
              </Link>
            </li>
            <li className="header-nav-item">
              <Link
                to="/clima"
                className={`header-nav-link ${pathname === '/clima' ? 'header-nav-link--ativo' : ''}`}
              >
                Clima
              </Link>
            </li>
            <li className="header-nav-item">
              <Link
                to="/cadastro"
                className="header-nav-link header-nav-link--cta"
              >
                Garantir Cadastro
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
