import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import LoginScreen from './Screens/LoginScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ChatLayout from './Components/ChatLayout/ChatLayout'

export default function App() {
  return (
    <Routes>
      <Route
        path='/login'
        element={<LoginScreen/>}
      />

      {/* Ruta "padre" sin path: dibuja la lista + un <Outlet /> para la hija */}
      <Route element={<ChatLayout/>}>
        <Route
          index
          element={<HomeScreen/>}
        />
        <Route
          path='/home'
          element={<HomeScreen/>}
        />
        <Route
          path='/contact/:contact_id'
          element={<ContactDetailScreen/>}
        />
      </Route>

      <Route
        path='/*'
        element={<NotFoundScreen/>}
      />

    </Routes>
  )
}
