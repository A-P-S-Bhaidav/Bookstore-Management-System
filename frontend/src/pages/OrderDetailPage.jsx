import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaCreditCard, FaBox } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner';
import orderService from '../services/orderService';
import './OrderDetailPage.css';

const STATUS_COLORS = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
};

const PAYMENT_COLORS = {
  pending: 'badge-warning',
  paid: 'badge-success',
  failed: 'badge-danger',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrder(id);
        setOrder(data.order || data);
      } catch {
        toast.error('Failed to load order');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <LoadingSpinner text="Loading order details..." />;
  if (!order) {
    return (
      <div className="order-detail-page page-enter">
        <div className="container">
          <div className="orders-empty">
            <h2>Order Not Found</h2>
            <Link to="/orders" className="btn btn-primary">Back to Orders</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-page page-enter">
      <div className="container">
        <Link to="/orders" className="back-link">
          <FaArrowLeft /> Back to Orders
        </Link>

        <div className="order-detail-header">
          <div>
            <h1>Order #{order._id?.slice(-8)}</h1>
            <p className="text-muted">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </div>
          <div className="order-detail-badges">
            <span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`}>
              <FaBox /> {order.status}
            </span>
            <span className={`badge ${PAYMENT_COLORS[order.paymentStatus] || 'badge-neutral'}`}>
              <FaCreditCard /> {order.paymentStatus}
            </span>
          </div>
        </div>

        <div className="order-detail-grid">
          <div className="order-detail-items glass-card">
            <h3>Order Items</h3>
            <div className="order-items-list">
              {(order.items || []).map((item, index) => (
                <div key={index} className="order-detail-item">
                  <div className="order-detail-item-info">
                    <span className="order-detail-item-title">{item.title || 'Book'}</span>
                    <span className="order-detail-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="order-detail-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="order-detail-total">
              <span>Total</span>
              <span>${order.totalPrice?.toFixed(2)}</span>
            </div>
          </div>

          <div className="order-detail-shipping glass-card">
            <h3><FaMapMarkerAlt /> Shipping Address</h3>
            {order.shippingAddress ? (
              <div className="shipping-address">
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            ) : (
              <p className="text-muted">No shipping address provided</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
