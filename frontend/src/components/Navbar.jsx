import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { FiSun, FiMoon, FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <span className="fs-5 fw-bold">Gestion Formation</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {user && (
              <li className="nav-item me-2">
                <span className="text-light" style={{ fontSize: '0.85rem' }}>{user.username}</span>
              </li>
            )}
            <li className="nav-item me-2">
              <button className="theme-toggle" onClick={toggleTheme} title={darkMode ? 'Mode clair' : 'Mode sombre'}>
                {darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
              </button>
            </li>
            <li className="nav-item">
              <button className="btn btn-sm btn-outline-light" onClick={handleLogout} title="Déconnexion">
                <FiLogOut size={16} />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
