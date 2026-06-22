import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaTimes, FaSave } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';
import ConfirmDialog from '../../components/ConfirmDialog';
import bookService from '../../services/bookService';
import './AdminBooks.css';

const GENRES = [
  'Fiction', 'Non-Fiction', 'Science', 'Technology', 'History',
  'Biography', 'Fantasy', 'Mystery', 'Romance', 'Self-Help', 'Children', 'Other'
];

const EMPTY_BOOK = {
  title: '', author: '', price: '', genre: 'Fiction', stock: '',
  isbn: '', description: '', imageUrl: '', featured: false,
};

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState(EMPTY_BOOK);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      const data = await bookService.getBooks(params);
      setBooks(data.books || data || []);
      setTotalPages(data.pages || 1);
    } catch {
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchBooks();
  };

  const openAddModal = () => {
    setEditingBook(null);
    setFormData(EMPTY_BOOK);
    setShowModal(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title || '',
      author: book.author || '',
      price: book.price || '',
      genre: book.genre || 'Fiction',
      stock: book.stock || '',
      isbn: book.isbn || '',
      description: book.description || '',
      imageUrl: book.imageUrl || book.coverImage || '',
      featured: book.featured || false,
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.price || !formData.isbn || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0,
      };
      if (editingBook) {
        await bookService.updateBook(editingBook._id, payload);
        toast.success('Book updated successfully');
      } else {
        await bookService.createBook(payload);
        toast.success('Book created successfully');
      }
      setShowModal(false);
      fetchBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await bookService.deleteBook(confirmDelete._id);
      toast.success('Book deleted successfully');
      setConfirmDelete(null);
      fetchBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="admin-books page-enter">
      <div className="container">
        <div className="admin-page-header">
          <h1>Manage Books</h1>
          <button className="btn btn-primary" onClick={openAddModal}>
            <FaPlus /> Add New Book
          </button>
        </div>

        <form className="admin-search" onSubmit={handleSearch}>
          <div className="form-input-icon" style={{ flex: 1 }}>
            <FaSearch className="icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search books by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-secondary">Search</button>
        </form>

        {loading ? (
          <LoadingSpinner text="Loading books..." />
        ) : books.length === 0 ? (
          <div className="admin-empty glass-card">
            <p>No books found. Add your first book!</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Genre</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book._id}>
                      <td className="font-semibold" style={{ color: 'var(--color-text)' }}>{book.title}</td>
                      <td>{book.author}</td>
                      <td><span className="badge badge-primary">{book.genre}</span></td>
                      <td className="font-semibold">${book.price?.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${book.stock > 10 ? 'badge-success' : book.stock > 0 ? 'badge-warning' : 'badge-danger'}`}>
                          {book.stock}
                        </span>
                      </td>
                      <td>{book.featured ? '⭐' : '—'}</td>
                      <td>
                        <div className="table-actions">
                          <button className="btn btn-icon" onClick={() => openEditModal(book)} title="Edit">
                            <FaEdit />
                          </button>
                          <button className="btn btn-icon cart-item-remove" onClick={() => setConfirmDelete(book)} title="Delete">
                            <FaTrash />
                          </button>
                        </div>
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

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
                <button className="btn btn-icon" onClick={() => setShowModal(false)}><FaTimes /></button>
              </div>
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-row-modal">
                  <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input type="text" name="title" className="form-input" value={formData.title} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Author *</label>
                    <input type="text" name="author" className="form-input" value={formData.author} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-row-modal">
                  <div className="form-group">
                    <label className="form-label">Price *</label>
                    <input type="number" name="price" className="form-input" step="0.01" min="0" value={formData.price} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock</label>
                    <input type="number" name="stock" className="form-input" min="0" value={formData.stock} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-row-modal">
                  <div className="form-group">
                    <label className="form-label">Genre *</label>
                    <select name="genre" className="form-select" value={formData.genre} onChange={handleChange}>
                      {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">ISBN *</label>
                    <input type="text" name="isbn" className="form-input" value={formData.isbn} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input type="url" name="imageUrl" className="form-input" placeholder="https://..." value={formData.imageUrl} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea name="description" className="form-textarea" rows="3" value={formData.description} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label className="form-checkbox">
                    <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
                    <span>Featured Book</span>
                  </label>
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving...' : <><FaSave /> {editingBook ? 'Update' : 'Create'} Book</>}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation */}
        {confirmDelete && (
          <ConfirmDialog
            title="Delete Book"
            message={`Are you sure you want to delete "${confirmDelete.title}"? This action cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setConfirmDelete(null)}
          />
        )}
      </div>
    </div>
  );
}
