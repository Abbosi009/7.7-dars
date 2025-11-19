
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

function Home() {
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  return (
    <div style={{ padding: 20 }}>
      <h1>Uy sahifa</h1>
      {token ? (
        <p style={{ color: 'green' }}>Siz tizimga kirgansiz. Token: {token}</p>
      ) : (
        <p>Hozir tizimga kirmagansiz.</p>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main className="main">
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;