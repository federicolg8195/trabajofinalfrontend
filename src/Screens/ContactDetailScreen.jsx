import React, { useContext } from 'react'
import { Link, useParams } from 'react-router'
import { ContactContext } from '../Context/ContactContext'
import MessageForm from '../Components/MessageForm/MessageForm'


export default function ContactDetailScreen() {
  const params = useParams()
  const { contacts } = useContext(ContactContext)
  const contact = contacts.find((c)=> c.id===Number(params.contact_id))
  if (!contact){
    return(
      <div className="chat-empty">
        <h2>Contacto no Encontrado</h2>
        <Link to="/" className="button">Volver a los chats</Link>
      </div>
    )
  }
  return (
    <div className="chat">
        <header className="topbar">
          <Link to="/" className="back-link" aria-label="Volver a los chats">←</Link>
          <span className="avatar" aria-hidden="true">{contact.nombre[0]}</span>
          <div>
            <h2 className="chat__name">{contact.nombre}</h2>
            <p className="chat__status">{contact.ultima_conexion}</p>
          </div>
        </header>
        <ul className="messages">
          {contact.mensajes.map((m) => {
            return(
              <li key={m.id} className={m.autor === 'YO' ? 'message message--mine' : 'message message--other'}>
                {m.contenido}
                <span className="message__time">{m.fecha}</span>
              </li>
            )

          })}
        </ul>
        <MessageForm contactId={contact.id}/>
    </div>
  )
}
