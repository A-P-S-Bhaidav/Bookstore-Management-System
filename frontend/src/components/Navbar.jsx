import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaBook, FaHome, FaClipboardList, FaCrown, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          📚 BookVault
        </Link>

        <button
          className={`navbar-toggle${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-menu${menuOpen ? ' open' : ''}`}>
          <div className="navbar-nav">
            <NavLink to="/" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
              <FaHome /> Home
            </NavLink>
            <NavLink to="/books" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
              <FaBook /> Books
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/orders" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                <FaClipboardList /> Orders
              </NavLink>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`} onClick={closeMenu}>
                <FaCrown /> Admin
              </NavLink>
            )}
          </div>

          <div className="navbar-actions">
            <Link to="/cart" className="navbar-cart" onClick={closeMenu}>
              <FaShoppingCart />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            {isAuthenticated ? (
              <>
                <div className="navbar-user">
                  <span className="user-icon"><FaUser /></span>
                  <span>{user?.name?.split(' ')[0]}</span>
                </div>
                <button className="navbar-logout" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
