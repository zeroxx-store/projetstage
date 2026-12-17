import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiBook, FiUsers, FiCalendar, FiBarChart2 } from 'react-icons/fi';

const Sidebar = () => {
  const links = [
    { to: '/', label: 'Dashboard', icon: <FiHome /> },
    { to: '/etablissements', label: 'Établissements', icon: <FiBook /> },
    { to: '/enseignants', label: 'Enseignants', icon: <FiUsers /> },
    { to: '/formations', label: 'Formations', icon: <FiCalendar /> },
    { to: '/statistiques', label: 'Statistiques', icon: <FiBarChart2 /> },
  ];

  return (
    <div className="sidebar d-flex flex-column p-3 text-white">
      <div className="text-center mb-4 mt-2">
        <img src="/images/dpe-tantan.png" alt="DPÉ Tan-Tan" height="65" style={{ filter: 'brightness(1.1)' }} />
      </div>
      <hr className="text-white opacity-25" />
      <ul className="nav flex-column">
        {links.map((link) => (
          <li className="nav-item" key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 px-3 py-2 mb-1 rounded ${isActive ? 'bg-primary' : ''}`
              }
              end={link.to === '/'}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="mt-auto text-center small text-white-50">
        v1.0.0
      </div>
    </div>
  );
};

export default Sidebar;
