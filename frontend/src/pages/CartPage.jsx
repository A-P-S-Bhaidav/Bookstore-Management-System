import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './CartPage.css';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-enter">
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any books yet.</p>
            <Link to="/books" className="btn btn-primary btn-lg">
              <FaShoppingBag /> Browse Books
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <Link to="/books" className="back-link">
          <FaArrowLeft /> Continue Shopping
        </Link>

        <h1 className="cart-title">Shopping Cart ({cartCount} items)</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.book._id} className="cart-item glass-card">
                <div className="cart-item-image">
                  {item.book.imageUrl || item.book.coverImage ? (
                    <img src={item.book.imageUrl || item.book.coverImage} alt={item.book.title} />
                  ) : (
                    <div className="cart-item-image-fallback">📖</div>
                  )}
                </div>

                <div className="cart-item-details">
                  <Link to={`/books/${item.book._id}`} className="cart-item-title">
                    {item.book.title}
                  </Link>
                  <p className="cart-item-author">by {item.book.author}</p>
                  <span className="badge badge-primary">{item.book.genre}</span>
                </div>

                <div className="cart-item-price">${item.book.price?.toFixed(2)}</div>

                <div className="cart-item-quantity">
                  <button
                    className="btn btn-icon"
                    onClick={() => updateQuantity(item.book._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    className="btn btn-icon"
                    onClick={() => updateQuantity(item.book._id, item.quantity + 1)}
                    disabled={item.quantity >= (item.book.stock || 99)}
                  >
                    <FaPlus />
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(item.book.price * item.quantity).toFixed(2)}
                </div>

                <button
                  className="btn btn-icon cart-item-remove"
                  onClick={() => removeFromCart(item.book._id)}
                  title="Remove item"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary glass-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartCount} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="text-success">Free</span>
            </div>
            <div className="summary-row">
              <span>Tax (estimated)</span>
              <span>${(cartTotal * 0.08).toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${(cartTotal * 1.08).toFixed(2)}</span>
            </div>
            <button className="btn btn-primary btn-lg cart-checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
