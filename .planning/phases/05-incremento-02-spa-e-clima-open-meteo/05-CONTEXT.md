# Phase 5: Incremento 02 - SPA e Clima Open-Meteo - Context

**Gathered:** 2026-12-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Evoluir a aplicação **Arena Sunset (Sunset Sand Sports)** para uma Single Page Application (SPA) multi-páginas utilizando `react-router-dom` e integrar a API pública **Open-Meteo** com `axios` na nova aba de Clima (sem utilizar JSONPlaceholder), mantendo integralmente a identidade visual, paleta de cores, tipografia e responsividade do Incremento 01.

</domain>

<decisions>
## Implementation Decisions

### Roteamento e Navegação (SPA)
- Utilizar `react-router-dom` com padrão moderno: `createBrowserRouter`, `RouterProvider` e `<Outlet/>`.
- Substituir âncoras HTML (`<a>`) por `<Link>` na barra de navegação (`Navbar`) fixa do layout principal.
- Rotas definidas:
  - `/` — Página inicial de apresentação da arena (Hero, Modalidades, Diferenciais).
  - `/cadastro` — Página de cadastro e listagem de clientes/atletas (desenvolvida no Incremento 01).
  - `/clima` — Nova página de condições climáticas consumindo a API Open-Meteo.
- Manter o estado da lista de atletas cadastrados no componente de Layout/App (acima do `<Outlet/>` ou via contexto/props de rota) para que os cadastros não se percam ao navegar entre as rotas.

### Aba de Clima (Open-Meteo + Axios)
- Usar exclusivamente a API gratuita **Open-Meteo** (não usar JSONPlaceholder).
- Localização fixa: **Tabuleiro do Norte - CE** (cidade do campus).
- Consumo obrigatório com `axios`, usando `async/await` dentro de `useEffect`, armazenando dados e estados de carregamento/erro com `useState`, e tratamento de exceções com `try/catch`.
- Exibir: temperatura atual, velocidade do vento e uma recomendação dinâmica ao atleta para jogos ao ar livre (ex.: alerta de ventos fortes ou confirmação de condições ideais para Beach Tennis, Vôlei de Praia e Futevôlei).

### Identidade Visual e Didática
- Seguir rigorosamente as variáveis CSS (`variables.css`), paleta de cores, tipografia e responsividade do Incremento 01.
- Manter nomenclatura clara em português para componentes, variáveis e funções, com código limpo e fácil de explicar na defesa.

</decisions>

<specifics>
## Specific Ideas

- Requisitos do documento `incrementos/Incremento 02_N2 - Web 2.pdf` seguidos integralmente, optando pela aba de **Clima (Open-Meteo)** em vez de mural de comunicados (JSONPlaceholder).

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 05-incremento-02-spa-e-clima-open-meteo*
*Context gathered: 2026-12-16*
