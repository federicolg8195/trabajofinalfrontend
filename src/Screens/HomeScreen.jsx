import React from 'react'

/* Panel derecho cuando todavía no se abrió ningún chat */
export default function HomeScreen() {
  return (
    <div className="chat-empty">
      <h2>Elegí un chat para empezar</h2>
      <p>Seleccioná un contacto de la lista para ver sus mensajes.</p>
    </div>
  )
}
