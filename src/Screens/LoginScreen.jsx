import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router'
import { AuthContext } from '../Context/AuthContext'

export default function LoginScreen() {
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  function handleSubmit(evento) {
    evento.preventDefault()
    if (nombre.trim() === '') {
      setError('Ingresá tu nombre para continuar')
      return
    }
    login(nombre.trim())
    navigate('/')
  }

  return (
    <main className="screen centered">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Iniciar sesión</h1>
        <div className="field">
          <label htmlFor="nombre">Tu nombre</label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
          />
        </div>
        {error !== '' && <p className="form-error">{error}</p>}
        <button className="button" type="submit">Entrar</button>
      </form>
    </main>
  )
}