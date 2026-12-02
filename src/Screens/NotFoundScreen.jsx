import React from 'react'
import { Link } from 'react-router'

export default function NotFoundScreen() {
  return (
    <main className="screen centered">
        <h1>404 - Página no encontrada</h1>
        <Link to="/" className="button">Volver a los chats</Link>
    </main>
  )
}
