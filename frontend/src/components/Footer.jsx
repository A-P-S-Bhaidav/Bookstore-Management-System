import { Link } from 'react-router-dom';
import { FaTwitter, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const genres = ['Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Romance'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>📚 BookVault</h3>
          <p>
            Your premium destination for discovering, buying, and managing books.
            Curated collections, competitive prices, and a reading experience like no other.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="GitHub"><FaGithub /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/books">Browse Books</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Genres</h4>
          <ul>
            {genres.map((g) => (
              <li key={g}>
                <Link to={`/books?genre=${g}`}>{g}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:support@bookvault.com">support@bookvault.com</a></li>
            <li><a href="tel:+18001234567">+1 (800) 123-4567</a></li>
            <li><span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>123 Book Street, NY 10001</span></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BookVault. All rights reserved. Built with ❤️ for book lovers.</p>
      </div>
    </footer>
  );
}
