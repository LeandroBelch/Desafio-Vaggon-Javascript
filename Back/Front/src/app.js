import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth/Auth';
import MyCalendar from './pages/Calendar/MyCalendar';

// Componente para Proteger Rotas (Guard)
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // Se não tem token, redireciona para o login (root)
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota Pública - Login/Registro */}
        <Route path="/" element={<Auth />} />
        
        {/* Rota Privada - Calendário */}
        <Route 
          path="/calendario" 
          element={
            <PrivateRoute>
              <MyCalendar />
            </PrivateRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;