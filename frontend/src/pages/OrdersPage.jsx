import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import orderService from '../services/orderService';
import './OrdersPage.css';

const STATUS_COLORS = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const data = await orderService.getMyOrders(page);
        setOrders(data.orders || data || []);
        setTotalPages(data.pages || 1);
      } catch {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [page]);

  if (loading) return <LoadingSpinner text="Loading your orders..." />;

  return (
    <div className="orders-page page-enter">
      <div className="container">
        <h1 className="orders-title"><FaBox /> My Orders</h1>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">📦</div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders. Start browsing our collection!</p>
            <Link to="/books" className="btn btn-primary btn-lg">Browse Books</Link>
          </div>
        ) : (
          <>
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order._id} className="order-card glass-card">
                  <div className="order-card-header">
                    <div>
                      <span className="order-card-id">Order #{order._id?.slice(-8)}</span>
                      <span className="order-card-date">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric', month: 'long', day: 'numeric'
                        })}
                      </span>
                    </div>
                    <span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="order-card-body">
                    <div className="order-card-items">
                      {(order.items || []).slice(0, 3).map((item, i) => (
                        <span key={i} className="order-item-name">{item.title || 'Book'}</span>
                      ))}
                      {(order.items || []).length > 3 && (
                        <span className="text-muted">+{order.items.length - 3} more</span>
                      )}
                    </div>
                    <div className="order-card-total">${order.totalPrice?.toFixed(2)}</div>
                  </div>
                  <div className="order-card-footer">
                    <Link to={`/orders/${order._id}`} className="btn btn-secondary btn-sm">
                      <FaEye /> View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination page={page} pages={totalPages} onPageChange={setPage} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
