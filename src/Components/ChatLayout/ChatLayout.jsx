import React, { useContext } from 'react'
import { Navigate, Outlet, useParams } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'
import ContactList from '../ContactList/ContactList'


export default function ChatLayout() {
  const params = useParams()
  const hayChatAbierto = params.contact_id !== undefined
  const { usuario } = useContext(AuthContext)

if (usuario === null) {
  return <Navigate to="/login" />
}

  return (
    <div className={hayChatAbierto ? 'layout layout--chat-open' : 'layout'}>
      <ContactList />
      <section className="layout__main">
        <Outlet />
      </section>
    </div>
  )
}
