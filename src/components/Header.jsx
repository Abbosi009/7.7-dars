import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');

  function handleLogout() {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <header className="header">
      <div className="brand">
        <img src={logo} alt="logo" style={{width:36,height:36}} />
        <Link to="/" style={{fontWeight:700,fontSize:18}}>MyApp</Link>
      </div>

      <nav className="nav">
        <Link to="/register">Register</Link>
        {!token ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={handleLogout} style={{background:'transparent',border:'1px solid rgba(255,255,255,0.06)',padding:'6px 10px',borderRadius:8}}>Logout</button>
        )}
      </nav>
    </header>
  );
};

export default Header;
