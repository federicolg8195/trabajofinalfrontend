import { createContext, useState, useEffect } from "react"
import { initialContactState } from "../data/contactData.js"

//Creamos el contexto
export const ContactContext = createContext()

function cargarContactos() {
  const guardados = localStorage.getItem('contacts')
  if (guardados === null) {
    return initialContactState
  }
  return JSON.parse(guardados)
}


export default function ContactContextProvider (props) {
const [contacts, setContacts] = useState(cargarContactos)

useEffect(() => {
  localStorage.setItem('contacts', JSON.stringify(contacts))
}, [contacts])

function addMessage(contact_id, contenido) {
  const nuevoMensaje = {
    id: Date.now(),          // número único: los milisegundos actuales
    autor: 'YO',
    contenido: contenido,
    estado: 'ENVIADO',
    fecha: new Date().toLocaleTimeString().slice(0, 5)   
  }

  const nuevosContactos = contacts.map((c) => {
    if (c.id === contact_id) {
      return { ...c, mensajes: [...c.mensajes, nuevoMensaje] }
    }
    return c
  })

  setContacts(nuevosContactos)
}
    
    
    const providerValues = {
        contacts: contacts,
        addMessage: addMessage
    }
  return (
            <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
  )
}
