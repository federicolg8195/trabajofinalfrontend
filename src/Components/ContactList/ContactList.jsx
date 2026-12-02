import React, { useContext } from 'react'
import { NavLink, useSearchParams } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import { AuthContext } from '../../Context/AuthContext'

export default function ContactList() {
const { contacts } = useContext(ContactContext)
const { usuario, logout } = useContext(AuthContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const contactosFiltrados = contacts.filter((c)=>c.nombre.toLowerCase().includes(search.toLowerCase()))
  function handleChange(evento) {
    setSearchParams({ search: evento.target.value })
  }
  return (
    <aside className="sidebar">
      <header className="topbar">
        <h1 className="topbar__title">Chats</h1>
        <span className="topbar__user">{usuario}</span>
        <button className="button button--ghost" type="button" onClick={logout}>Salir</button>
      </header>
      <div className="search">
        <input className="search__input" aria-label="Buscar contacto" type="search" placeholder="Buscar contacto" value={search} onChange={handleChange}></input>
      </div>
      <ul className="chat-list">
        {contactosFiltrados.map((contact) => {
          return (
            <li key={contact.id} className="chat-list__item">
              <NavLink to={`/contact/${contact.id}`} className="chat-list__link">
                <span className="avatar" aria-hidden="true">{contact.nombre[0]}</span>
                <span className="chat-list__name">{contact.nombre}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
