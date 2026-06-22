import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaArrowLeft, FaMinus, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import bookService from '../services/bookService';
import './BookDetailPage.css';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await bookService.getBook(id);
        setBook(data.book || data);
      } catch {
        toast.error('Book not found');
        navigate('/books');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!book || book.stock < 1) {
      toast.error('This book is out of stock');
      return;
    }
    addToCart(book, quantity);
    toast.success(`Added ${quantity} × "${book.title}" to cart`);
  };

  if (loading) return <LoadingSpinner text="Loading book details..." />;
  if (!book) return null;

  const stockStatus = book.stock > 10
    ? { label: 'In Stock', className: 'badge-success' }
    : book.stock > 0
    ? { label: `Only ${book.stock} left`, className: 'badge-warning' }
    : { label: 'Out of Stock', className: 'badge-danger' };

  return (
    <div className="book-detail-page page-enter">
      <div className="container">
        <Link to="/books" className="back-link">
          <FaArrowLeft /> Back to Books
        </Link>

        <div className="book-detail-content">
          <div className="book-detail-image">
            {book.imageUrl || book.coverImage ? (
              <img src={book.imageUrl || book.coverImage} alt={book.title} />
            ) : (
              <div className="book-detail-image-fallback">📖</div>
            )}
          </div>

          <div className="book-detail-info">
            <span className="badge badge-primary">{book.genre}</span>
            <h1 className="book-detail-title">{book.title}</h1>
            <p className="book-detail-author">by {book.author}</p>

            <div className="book-detail-rating">
              <StarRating rating={book.rating || 0} />
              <span className="text-muted">({book.numReviews || 0} reviews)</span>
            </div>

            <div className="book-detail-price">${book.price?.toFixed(2)}</div>

            <div className="book-detail-meta">
              <div className="meta-item">
                <span className="meta-label">ISBN</span>
                <span className="meta-value">{book.isbn}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status</span>
                <span className={`badge ${stockStatus.className}`}>{stockStatus.label}</span>
              </div>
            </div>

            <div className="book-detail-description">
              <h3>Description</h3>
              <p>{book.description}</p>
            </div>

            {book.stock > 0 && (
              <div className="book-detail-actions">
                <div className="quantity-selector">
                  <button
                    className="btn btn-icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button
                    className="btn btn-icon"
                    onClick={() => setQuantity(Math.min(book.stock, quantity + 1))}
                    disabled={quantity >= book.stock}
                  >
                    <FaPlus />
                  </button>
                </div>
                <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
