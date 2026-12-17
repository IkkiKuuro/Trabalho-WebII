import React from 'react'
import './BadgeExemplo.css'

function BadgeExemplo({ texto, tipo = 'destaque' }) {

  const classeTipo = `badge-exemplo badge-exemplo--${tipo}`

  return (
    <span className={classeTipo}>
      {texto}
    </span>
  )
}

export default BadgeExemplo
