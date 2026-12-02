 export const initialContactState = [
  {
    id: 1,
    nombre: 'Pepe',
    ultima_conexion: 'Hoy 17:30',
    estado: 'Disponible',
    mensajes: [
      { id: 1, autor: 'YO', contenido: 'Hola!', estado: 'VISTO', fecha: '15:30' },
      { id: 2, autor: 'Pepe', contenido: '¿Qué tal? ¿Todo bien?', estado: 'VISTO', fecha: '15:32' }
    ]
  },
  {
    id: 2,
    nombre: 'María',
    ultima_conexion: 'Ayer 22:15',
    estado: 'Ocupado',
    mensajes: [
      { id: 1, autor: 'María', contenido: '¿Mañana nos vemos?', estado: 'VISTO', fecha: '21:40' },
      { id: 2, autor: 'YO', contenido: 'Sí, a las 10', estado: 'RECIBIDO', fecha: '21:45' }
    ]
  },
  {
    id: 3,
    nombre: 'Juan',
    ultima_conexion: 'Hoy 09:05',
    estado: 'Ausente',
    mensajes: [
      { id: 1, autor: 'YO', contenido: '¿Me pasás el informe?', estado: 'ENVIADO', fecha: '08:50' }
    ]
  },
  {
    id: 4,
    nombre: 'Lucía',
    ultima_conexion: 'En línea',
    estado: 'Disponible',
    mensajes: [
      { id: 1, autor: 'Lucía', contenido: 'Te mandé las fotos', estado: 'VISTO', fecha: '12:10' },
      { id: 2, autor: 'YO', contenido: '¡Gracias! Están geniales', estado: 'VISTO', fecha: '12:12' },
      { id: 3, autor: 'Lucía', contenido: 'De nada :)', estado: 'VISTO', fecha: '12:13' }
    ]
  }
]
