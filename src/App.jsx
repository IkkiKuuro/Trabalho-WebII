import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header.jsx'

function App() {

  const [atletas, setAtletas] = useState([
    {
      id: 'atleta-demo-1',
      nome: 'Mariana Souza Lima',
      email: 'mariana.souza@praia.com.br',
      telefone: '(88) 99745-1234',
      modalidade: 'beach-tennis',
      dataCadastro: '05/11/2026'
    },
    {
      id: 'atleta-demo-2',
      nome: 'Rodrigo Silveira Duarte',
      email: 'rodrigo.fute@sunset.com',
      telefone: '(88) 98821-5678',
      modalidade: 'futevolei',
      dataCadastro: '05/11/2026'
    }
  ])

  const handleCadastrarAtleta = (novoAtleta) => {
    setAtletas((prev) => [novoAtleta, ...prev])
  }

  const handleRemoverAtleta = (id) => {
    setAtletas((prev) => prev.filter((atleta) => atleta.id !== id))
  }

  return (
    <div className="app-arena-sunset">

      <Header />

      <main>
        <Outlet
          context={{
            atletas,
            onCadastrarAtleta: handleCadastrarAtleta,
            onRemoverAtleta: handleRemoverAtleta
          }}
        />
      </main>

      <footer style={{
        textAlign: 'center',
        padding: 'var(--space-xl) var(--space-md)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border-subtle)',
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-muted)'
      }}>
        <p>© 2026 Arena Sunset — Sunset Sand Sports. Todos os direitos reservados.</p>
        <p style={{ marginTop: 'var(--space-xs)', fontSize: 'var(--font-size-xs)' }}>
          IFCE Campus Tabuleiro do Norte • Desenvolvimento Web 2 (N2 - Incremento 02)
        </p>
      </footer>
    </div>
  )
}

export default App
