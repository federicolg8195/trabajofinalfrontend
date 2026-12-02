import { createContext, useState, useEffect } from "react"

export const AuthContext = createContext()

function cargarUsuario() {
  return localStorage.getItem('usuario')
}

export default function AuthContextProvider(props) {
  const [usuario, setUsuario] = useState(cargarUsuario)

  useEffect(() => {
    if (usuario === null) {
      localStorage.removeItem('usuario')
    } else {
      localStorage.setItem('usuario', usuario)
    }
  }, [usuario])

  function login(nombre) {
    setUsuario(nombre)
  }

  function logout() {
    setUsuario(null)
  }

  const providerValues = {
    usuario: usuario,
    login: login,
    logout: logout
  }

  return (
    <AuthContext.Provider value={providerValues}>
      {props.children}
    </AuthContext.Provider>
  )
}