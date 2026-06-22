import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';
import orderService from '../../services/orderService';
import './AdminBooks.css';

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const PAYMENT_OPTIONS = ['pending', 'paid', 'failed'];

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

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getAllOrders(page);
      setOrders(data.orders || data || []);
      setTotalPages(data.pages || 1);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, [page]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      toast.success(`Order status updated to "${newStatus}"`);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handlePaymentChange = async (orderId, newPayment) => {
    try {
      const order = orders.find((o) => o._id === orderId);
      await orderService.updateOrderStatus(orderId, order?.status || 'pending', newPayment);
      toast.success(`Payment status updated to "${newPayment}"`);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update payment');
    }
  };

  if (loading) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="admin-orders-page page-enter">
      <div className="container">
        <div className="admin-page-header">
          <h1>Manage Orders</h1>
          <span className="text-secondary">{orders.length} orders</span>
        </div>

        {orders.length === 0 ? (
          <div className="admin-empty glass-card">
            <p>No orders found.</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td className="font-semibold" style={{ color: 'var(--color-text)' }}>
                        #{order._id?.slice(-8)}
                      </td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td>{order.items?.length || 0}</td>
                      <td className="font-semibold">${order.totalPrice?.toFixed(2)}</td>
                      <td>
                        <select
                          className="form-select admin-status-select"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select
                          className="form-select admin-status-select"
                          value={order.paymentStatus}
                          onChange={(e) => handlePaymentChange(order._id, e.target.value)}
                        >
                          {PAYMENT_OPTIONS.map((p) => (
                            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                          ))}
                        </select>
                      </td>
                      <td className="text-muted">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <Link to={`/orders/${order._id}`} className="btn btn-icon" title="View">
                          <FaEye />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
