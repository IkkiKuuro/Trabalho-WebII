import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Inicio from '../pages/Inicio.jsx'
import Cadastro from '../pages/Cadastro.jsx'
import Clima from '../pages/Clima.jsx'

/**
 * ==============================================================================
 * CONFIGURAÇÃO DE ROTAS (SPA): router.jsx
 * ==============================================================================
 * Utiliza o padrão moderno do react-router-dom (createBrowserRouter) com
 * rota raiz ('/') apontando para o layout 'App' e rotas filhas renderizadas
 * dentro do '<Outlet />'.
 * ==============================================================================
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Inicio />
      },
      {
        path: 'cadastro',
        element: <Cadastro />
      },
      {
        path: 'clima',
        element: <Clima />
      }
    ]
  }
])
