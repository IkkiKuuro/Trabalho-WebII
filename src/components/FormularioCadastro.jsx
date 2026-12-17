import React, { useState } from 'react'
import './FormularioCadastro.css'

function FormularioCadastro({ onCadastrarAtleta }) {

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [modalidade, setModalidade] = useState('beach-tennis')

  const [erros, setErros] = useState({})
  const [mensagemSucesso, setMensagemSucesso] = useState(false)

  const opcoesModalidades = [
    { id: 'beach-tennis', nome: 'Beach Tennis' },
    { id: 'futevolei', nome: 'Futevôlei' },
    { id: 'volei-praia', nome: 'Vôlei de Praia' }
  ]

  const validarCampos = (dados) => {
    const novosErros = {}

    if (!dados.nome || dados.nome.trim().length < 3) {
      novosErros.nome = 'Informe o nome completo do atleta (mínimo de 3 caracteres).'
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!dados.email || !regexEmail.test(dados.email.trim())) {
      novosErros.email = 'Informe um endereço de e-mail válido (ex: atleta@exemplo.com).'
    }

    const digitosTelefone = dados.telefone ? dados.telefone.replace(/\D/g, '') : ''
    if (!dados.telefone || digitosTelefone.length < 10) {
      novosErros.telefone = 'Informe um número de telefone com DDD para contato.'
    }

    const modalidadesValidas = ['beach-tennis', 'futevolei', 'volei-praia']
    if (!dados.modalidade || !modalidadesValidas.includes(dados.modalidade)) {
      novosErros.modalidade = 'Selecione uma das modalidades esportivas disponíveis.'
    }

    return novosErros
  }

  const limparErroCampo = (campo) => {
    if (erros[campo]) {
      setErros((prev) => {
        const atualizados = { ...prev }
        delete atualizados[campo]
        return atualizados
      })
    }
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    const dadosFormulario = { nome, email, telefone, modalidade }
    const validacoes = validarCampos(dadosFormulario)

    if (Object.keys(validacoes).length > 0) {
      setErros(validacoes)
      setMensagemSucesso(false)
      return
    }

    setErros({})

    const novoAtleta = {
      id: Date.now().toString(),
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      telefone: telefone.trim(),
      modalidade,
      dataCadastro: new Date().toLocaleDateString('pt-BR')
    }

    if (onCadastrarAtleta) {
      onCadastrarAtleta(novoAtleta)
    }

    setMensagemSucesso(true)

    setNome('')
    setEmail('')
    setTelefone('')
    setModalidade('beach-tennis')
  }

  return (
    <div className="formulario-cadastro-container">
      <div className="formulario-cabecalho">
        <span className="formulario-tag">Área de Membros</span>
        <h3 className="formulario-titulo">Cadastro de Atletas e Alunos</h3>
        <p className="formulario-subtitulo">
          Preencha os dados abaixo para registrar novos praticantes nas modalidades de Beach Tennis, Futevôlei e Vôlei de Praia.
        </p>
      </div>

      {Object.keys(erros).length > 0 && (
        <div className="banner-alerta-erro" role="alert">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>Preencha todos os campos obrigatórios corretamente antes de confirmar o cadastro.</span>
        </div>
      )}

      {mensagemSucesso && (
        <div className="banner-alerta-sucesso" role="status">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>Cadastro realizado com sucesso! O atleta foi adicionado à lista da Arena Sunset.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="formulario-corpo" noValidate>

        <div className="grupo-campo">
          <label className="label-campo">Modalidade Esportiva Preferida *</label>
          <div className="chips-modalidades" role="group" aria-label="Seleção de modalidade esportiva">
            {opcoesModalidades.map((opcao) => (
              <button
                key={opcao.id}
                type="button"
                className={`chip-modalidade ${modalidade === opcao.id ? 'chip-ativo' : ''}`}
                onClick={() => {
                  setModalidade(opcao.id)
                  limparErroCampo('modalidade')
                  setMensagemSucesso(false)
                }}
              >
                {opcao.nome}
              </button>
            ))}
          </div>
          {erros.modalidade && (
            <span className="msg-erro-campo" role="alert">
              {erros.modalidade}
            </span>
          )}
        </div>

        <div className="grupo-campo">
          <label htmlFor="campo-nome" className="label-campo">
            Nome Completo *
          </label>
          <input
            id="campo-nome"
            type="text"
            className={`input-campo ${erros.nome ? 'campo-invalido' : ''}`}
            placeholder="Ex: Gabriel Medina da Silva"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value)
              limparErroCampo('nome')
              setMensagemSucesso(false)
            }}
            aria-invalid={!!erros.nome}
            aria-describedby={erros.nome ? 'erro-nome' : undefined}
          />
          {erros.nome && (
            <span id="erro-nome" className="msg-erro-campo" role="alert">
              {erros.nome}
            </span>
          )}
        </div>

        <div className="grupo-campo">
          <label htmlFor="campo-email" className="label-campo">
            E-mail *
          </label>
          <input
            id="campo-email"
            type="email"
            className={`input-campo ${erros.email ? 'campo-invalido' : ''}`}
            placeholder="Ex: atleta@exemplo.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              limparErroCampo('email')
              setMensagemSucesso(false)
            }}
            aria-invalid={!!erros.email}
            aria-describedby={erros.email ? 'erro-email' : undefined}
          />
          {erros.email && (
            <span id="erro-email" className="msg-erro-campo" role="alert">
              {erros.email}
            </span>
          )}
        </div>

        <div className="grupo-campo">
          <label htmlFor="campo-telefone" className="label-campo">
            Telefone *
          </label>
          <input
            id="campo-telefone"
            type="tel"
            className={`input-campo ${erros.telefone ? 'campo-invalido' : ''}`}
            placeholder="Ex: (88) 99876-5432"
            value={telefone}
            onChange={(e) => {
              setTelefone(e.target.value)
              limparErroCampo('telefone')
              setMensagemSucesso(false)
            }}
            aria-invalid={!!erros.telefone}
            aria-describedby={erros.telefone ? 'erro-telefone' : undefined}
          />
          {erros.telefone && (
            <span id="erro-telefone" className="msg-erro-campo" role="alert">
              {erros.telefone}
            </span>
          )}
        </div>

        <button type="submit" className="btn-cadastrar-atleta">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Cadastrar Atleta</span>
        </button>
      </form>
    </div>
  )
}

export default FormularioCadastro
