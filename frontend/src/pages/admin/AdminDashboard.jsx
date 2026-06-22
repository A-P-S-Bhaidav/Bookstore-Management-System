import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaShoppingBag, FaDollarSign, FaClock, FaPlus, FaList } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/LoadingSpinner';
import bookService from '../../services/bookService';
import orderService from '../../services/orderService';
import './AdminDashboard.css';

const STATUS_COLORS = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({ books: 0, orders: 0, revenue: 0, pending: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksData, ordersData] = await Promise.all([
          bookService.getBooks({ limit: 1 }),
          orderService.getAllOrders(1),
        ]);

        const orders = ordersData.orders || ordersData || [];
        const totalBooks = booksData.total || booksData.books?.length || 0;
        const totalOrders = ordersData.total || orders.length || 0;
        const revenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        const pending = orders.filter((o) => o.status === 'pending').length;

        setStats({ books: totalBooks, orders: totalOrders, revenue, pending });
        setRecentOrders(orders.slice(0, 5));
      } catch {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  return (
    <div className="admin-dashboard page-enter">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p className="text-secondary">Welcome back! Here's your store overview.</p>
        </div>

        <div className="stats-cards">
          <div className="stat-card-admin glass-card">
            <div className="stat-icon stat-icon-purple"><FaBook /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.books}</span>
              <span className="stat-label-admin">Total Books</span>
            </div>
          </div>
          <div className="stat-card-admin glass-card">
            <div className="stat-icon stat-icon-blue"><FaShoppingBag /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.orders}</span>
              <span className="stat-label-admin">Total Orders</span>
            </div>
          </div>
          <div className="stat-card-admin glass-card">
            <div className="stat-icon stat-icon-green"><FaDollarSign /></div>
            <div className="stat-info">
              <span className="stat-value">${stats.revenue.toFixed(2)}</span>
              <span className="stat-label-admin">Revenue</span>
            </div>
          </div>
          <div className="stat-card-admin glass-card">
            <div className="stat-icon stat-icon-amber"><FaClock /></div>
            <div className="stat-info">
              <span className="stat-value">{stats.pending}</span>
              <span className="stat-label-admin">Pending Orders</span>
            </div>
          </div>
        </div>

        <div className="admin-actions">
          <Link to="/admin/books" className="btn btn-primary"><FaPlus /> Manage Books</Link>
          <Link to="/admin/orders" className="btn btn-secondary"><FaList /> Manage Orders</Link>
        </div>

        <div className="recent-orders glass-card">
          <h3>Recent Orders</h3>
          {recentOrders.length === 0 ? (
            <p className="text-muted">No orders yet.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td>
                        <Link to={`/orders/${order._id}`} className="text-primary">
                          #{order._id?.slice(-8)}
                        </Link>
                      </td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td className="font-semibold">${order.totalPrice?.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="text-muted">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
