import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowRight, FaRocket } from 'react-icons/fa';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import bookService from '../services/bookService';
import './HomePage.css';

const GENRES = [
  { name: 'Fiction', icon: '📖', desc: 'Imaginative storytelling' },
  { name: 'Science Fiction', icon: '🚀', desc: 'Futuristic adventures' },
  { name: 'Fantasy', icon: '🧙', desc: 'Magic & wonder' },
  { name: 'Mystery', icon: '🔍', desc: 'Thrilling whodunits' },
  { name: 'Romance', icon: '💕', desc: 'Love stories' },
  { name: 'Non-Fiction', icon: '📚', desc: 'Real-world knowledge' },
  { name: 'Thriller', icon: '⚡', desc: 'Edge-of-your-seat' },
  { name: 'Biography', icon: '👤', desc: 'Life stories' },
  { name: 'History', icon: '🏛️', desc: 'Past discoveries' },
];

export default function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await bookService.getFeaturedBooks();
        setFeaturedBooks(data.books || data || []);
      } catch {
        try {
          const data = await bookService.getBooks({ limit: 8, sort: '-rating' });
          setFeaturedBooks(data.books || data || []);
        } catch {
          setFeaturedBooks([]);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home-page page-enter">
      {/* Hero */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <FaRocket /> New arrivals every week
            </div>
            <h1 className="hero-title">
              Discover Your Next <span>Great Read</span>
            </h1>
            <p className="hero-subtitle">
              Explore thousands of curated books across every genre. From bestsellers to hidden gems,
              find your perfect book at unbeatable prices.
            </p>
            <div className="hero-actions">
              <Link to="/books" className="btn btn-primary btn-lg">
                Browse Books <FaArrowRight />
              </Link>
              <Link to="/register" className="btn btn-secondary btn-lg">
                Join Free
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-books-display">📚</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Books Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5,000+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Authors</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Customer Support</div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="section">
        <div className="section-header">
          <h2>Featured Books</h2>
          <p>Hand-picked selections our readers love</p>
        </div>
        {loading ? (
          <LoadingSpinner text="Loading featured books..." />
        ) : featuredBooks.length > 0 ? (
          <div className="featured-grid">
            {featuredBooks.slice(0, 8).map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted">No featured books available yet.</p>
        )}
        <div className="text-center mt-8">
          <Link to="/books" className="btn btn-secondary">
            View All Books <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Genres */}
      <section className="section">
        <div className="section-header">
          <h2>Browse by Genre</h2>
          <p>Find exactly what you're in the mood for</p>
        </div>
        <div className="genres-grid">
          {GENRES.map((genre) => (
            <div
              key={genre.name}
              className="genre-card"
              onClick={() => navigate(`/books?genre=${genre.name}`)}
            >
              <div className="genre-card-icon">{genre.icon}</div>
              <div className="genre-card-info">
                <h3>{genre.name}</h3>
                <p>{genre.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="section-header">
          <h2>Stay in the Loop</h2>
          <p>Get notified about new arrivals and exclusive deals</p>
        </div>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            className="form-input"
            placeholder="Enter your email address"
          />
          <button type="submit" className="btn btn-primary">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
