import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header.jsx'

/**
 * ==============================================================================
 * COMPONENTE DE LAYOUT PRINCIPAL: App.jsx (Arena Sunset - SPA)
 * ==============================================================================
 *
 * CONCEITOS IMPORTANTES PARA A DEFESA / APRESENTAÇÃO:
 *
 * 1. LAYOUT PERSISTENTE COM <Outlet /> (React Router):
 *    No Incremento 02, o 'App.jsx' atua como o layout raiz da aplicação.
 *    O 'Header' (Navbar fixa) e o 'footer' permanecem fixos na tela enquanto
 *    o componente '<Outlet />' renderiza dinamicamente a página ativa ('/',
 *    '/cadastro' ou '/clima') sem recarregar o navegador.
 *
 * 2. GERENCIAMENTO CENTRALIZADO DE ESTADO (useState + Outlet Context):
 *    O estado 'atletas' continua elevado no topo da árvore de componentes.
 *    Repassamos 'atletas', 'onCadastrarAtleta' e 'onRemoverAtleta' via propriedade
 *    'context' do '<Outlet />', garantindo que os dados não se percam quando o
 *    usuário navega entre as rotas da SPA.
 * ==============================================================================
 */
function App() {
  // Estado central de atletas cadastrados na sessão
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

  /**
   * Adiciona um novo atleta ao estado central preservando a imutabilidade
   * @param {Object} novoAtleta - Objeto contendo dados do atleta recém-cadastrado
   */
  const handleCadastrarAtleta = (novoAtleta) => {
    setAtletas((prev) => [novoAtleta, ...prev])
  }

  /**
   * Remove um atleta do estado central por seu identificador único
   * @param {string} id - Identificador único do atleta a ser excluído
   */
  const handleRemoverAtleta = (id) => {
    setAtletas((prev) => prev.filter((atleta) => atleta.id !== id))
  }

  return (
    <div className="app-arena-sunset">
      {/* 1. Cabeçalho Fixo com Navegação SPA */}
      <Header />

      {/* 2. Conteúdo Dinâmico da Rota Ativa */}
      <main>
        <Outlet
          context={{
            atletas,
            onCadastrarAtleta: handleCadastrarAtleta,
            onRemoverAtleta: handleRemoverAtleta
          }}
        />
      </main>

      {/* 3. Rodapé Institucional */}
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
