import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  return (
    <header className="main-header">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favoritos</Link>
      </nav>
    </header>
  );
}

export default Header;