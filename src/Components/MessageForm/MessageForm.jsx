import React, { useState, useContext } from "react"
import {ContactContext} from "../../Context/ContactContext"


export default function MessageForm(props) {
const [text, setText] = useState('')
const { addMessage } = useContext (ContactContext)
function handleChange(evento) {
  setText(evento.target.value)
}

function handleSubmit(evento) {
  evento.preventDefault()
  if (text.trim()===''){
    return
  }
  addMessage(props.contactId,text)
  setText('')
}
  return (
        <form className="message-form" onSubmit={handleSubmit}>
            <input className="message-form__input" aria-label="Mensaje" type="text" placeholder="Escribí un mensaje" value={text} onChange={handleChange}></input>
            <button className="button" type ="submit" >Enviar</button>
        </form>
  )
}
