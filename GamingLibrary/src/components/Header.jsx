// src/components/Header.jsx
import './Header.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { sanitizeInput } from '../utils/security';

function Header({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuth();

  const handleSearch = () => {
    const cleanQuery = sanitizeInput(searchQuery);
    if (cleanQuery && onSearch) {
      onSearch(cleanQuery);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header className="header">
      <h1 className="header-title">Gaming Library</h1>
      <nav className="header-nav">
        <Link to="/" className="header-link">Home</Link>
        <Link to="/saved" className="header-link">Saved Games</Link>
        {isAuthenticated ? (
          <div className="header-auth-section" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="header-user" style={{ fontSize: '0.9rem', color: '#555' }}>
              Hi, {user?.name}
            </span>
            <button 
              onClick={logout} 
              className="header-logout-btn"
              style={{
                padding: '0.3rem 0.6rem',
                backgroundColor: '#dc3545',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="header-link">Login</Link>
        )}
      </nav>
      <div className="header-search">
        <input
          type="text"
          placeholder="Search games..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>
    </header>
  );
}

export default Header;