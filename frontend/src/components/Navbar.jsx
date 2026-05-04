import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const isDashboard = location.pathname.includes('dashboard');

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          LUXE PHOTOGRAPHY
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>PORTFOLIO</Link>
          <Link to="/booking" className={location.pathname.includes('/booking') ? 'active' : ''}>BOOKINGS</Link>
          {isDashboard && (
            <>
              <Link to="/dashboard" className="active">ARSIP</Link>
              <Link to="/dashboard">FAKTUR</Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {isDashboard ? (
            <>
              <button className="icon-btn"><Bell size={20} /></button>
              <Link to="/login" className="icon-btn"><User size={20} /></Link>
            </>
          ) : (
            <>
              <Link to="/login" className="icon-btn"><User size={20} /></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
