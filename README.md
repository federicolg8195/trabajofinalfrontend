# TP Final Frontend — App de mensajería

Aplicación web de mensajería inspirada en WhatsApp Web, desarrollada como trabajo final de la cursada de Frontend (UTN).

- **Deploy:** https://trabajofinalfrontend.vercel.app
- **Repositorio:** https://github.com/federicolg8195/trabajofinalfrontend

## El desafío

Elegí el tema recomendado: una aplicación de mensajería similar a WhatsApp. La app permite:

- **Iniciar sesión** con un nombre (login simulado, sin backend).
- Ver la **lista de contactos** y **buscarlos por nombre**.
- **Abrir un chat** y ver el historial de mensajes de ese contacto.
- **Enviar mensajes** nuevos.
- **Cerrar sesión**.
- Los mensajes y la sesión se **guardan en el navegador** (localStorage), así que no se pierden al recargar la página.

En pantallas grandes la lista de contactos y el chat se ven lado a lado; en el celular se muestra una sola columna por vez, como en la app del teléfono.

## Cómo cumple la consigna

| Requisito | Implementación |
|---|---|
| React | Proyecto creado con Vite + React |
| Estados | `useState` para el texto del mensaje, el nombre del login, los contactos y el usuario |
| Contextos | `ContactContext` (contactos y función para enviar mensajes) y `AuthContext` (usuario logueado, login y logout) |
| react-router | Rutas en `App.jsx`, con una ruta "padre" (`ChatLayout`) que usa `<Outlet />` |
| Parámetros de búsqueda | `useSearchParams` para el buscador (`/?search=ma`) y `useParams` para el chat (`/contact/:contact_id`) |
| Formularios | Formulario de login y formulario de envío de mensajes |
| Componentes | `ContactList`, `ChatLayout`, `MessageForm` y las pantallas en `Screens/` |
| Al menos 2 páginas | Login → Chats → Chat de un contacto (+ página 404) |
| Responsive | De 320px a 2000px |
| Accesibilidad | Tema oscuro con letras claras y buen contraste, `label` / `aria-label` en los inputs y foco visible al navegar con teclado |

## Rutas

| Ruta | Qué muestra |
|---|---|
| `/login` | Formulario de inicio de sesión |
| `/` | Lista de contactos + "Elegí un chat" |
| `/?search=texto` | Lista filtrada por nombre |
| `/contact/:contact_id` | Lista de contactos + chat del contacto |
| cualquier otra | Página 404 |

Las rutas de chats están protegidas: si no hay un usuario logueado, redirigen a `/login`.

## Librerías usadas

- **React 19**
- **React Router** (`react-router`)
- **Vite** (entorno de desarrollo y build)
- CSS puro (sin librerías de estilos)

## Estructura

```
src/
├── Components/
│   ├── ChatLayout/      → layout de dos columnas, protege las rutas
│   ├── ContactList/     → buscador + lista de contactos + botón salir
│   └── MessageForm/     → formulario para enviar mensajes
├── Context/
│   ├── AuthContext.jsx     → usuario logueado
│   └── ContactContext.jsx  → contactos y mensajes
├── data/
│   └── contactData.js   → contactos de ejemplo
├── Screens/             → Home, Login, ContactDetail, NotFound
├── App.jsx              → rutas
└── main.jsx             → BrowserRouter + providers
```

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

## Dificultades

- **Imports con y sin llaves:** al principio confundía `export default` (se importa sin llaves) con `export const` (se importa con llaves), y la página quedaba en blanco. Aprendí a revisar la consola del navegador (F12) para encontrar el error.
- **El id de la URL llega como texto:** `useParams` devuelve `"1"` y los contactos tienen `id: 1`, así que `===` daba `false`. Lo resolví convirtiendo con `Number()`.
- **No modificar el estado directamente:** para agregar un mensaje no alcanza con `push`; hay que crear un array y un objeto nuevos (con `...` spread) para que React detecte el cambio.
- **Guardar en localStorage:** solo guarda texto, así que hay que usar `JSON.stringify` para guardar y `JSON.parse` para leer, y un `useEffect` que guarde cada vez que cambian los contactos.
- **Mostrar la lista y el chat al mismo tiempo:** lo resolví con rutas anidadas y `<Outlet />`.
- **Deploy de una SPA:** en Vercel, recargar una ruta como `/contact/1` daba 404; se soluciona con el archivo `vercel.json`, que redirige todas las rutas a `index.html`.
