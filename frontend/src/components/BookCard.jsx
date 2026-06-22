import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import './BookCard.css';

export default function BookCard({ book }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const stockStatus = book.stock > 10
    ? { label: 'In Stock', className: 'in-stock' }
    : book.stock > 0
    ? { label: `Only ${book.stock} left`, className: 'low-stock' }
    : { label: 'Out of Stock', className: 'out-of-stock' };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (book.stock < 1) {
      toast.error('This book is out of stock');
      return;
    }
    addToCart(book, 1);
    toast.success(`"${book.title}" added to cart`);
  };

  return (
    <div className="book-card" onClick={() => navigate(`/books/${book._id}`)}>
      <div className="book-card-image">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} loading="lazy" />
        ) : (
          <div className="book-card-image-fallback">📖</div>
        )}
        <span className="book-card-genre badge badge-primary">{book.genre}</span>
      </div>
      <div className="book-card-body">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        <StarRating rating={book.rating || 0} />
        <div className="book-card-meta">
          <span className="book-card-price">${book.price?.toFixed(2)}</span>
          <span className={`book-card-stock ${stockStatus.className}`}>
            {stockStatus.label}
          </span>
        </div>
      </div>
      <div className="book-card-footer">
        <button
          className="btn btn-primary btn-sm"
          onClick={handleAddToCart}
          disabled={book.stock < 1}
        >
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
}
