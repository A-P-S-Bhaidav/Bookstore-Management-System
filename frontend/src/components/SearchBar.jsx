import { useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import './SearchBar.css';

const GENRES = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Romance', 'Thriller', 'Horror', 'Biography', 'History',
  'Self-Help', 'Science', 'Technology', 'Poetry', 'Other',
];

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: '-createdAt', label: 'Newest' },
  { value: 'price', label: 'Price: Low → High' },
  { value: '-price', label: 'Price: High → Low' },
  { value: 'title', label: 'Title A → Z' },
  { value: '-title', label: 'Title Z → A' },
];

export default function SearchBar({ filters, onFilterChange, onClear }) {
  const [localFilters, setLocalFilters] = useState({
    search: filters.search || '',
    genre: filters.genre || '',
    sort: filters.sort || '',
    minPrice: filters.minPrice || '',
    maxPrice: filters.maxPrice || '',
  });

  const handleChange = (field, value) => {
    setLocalFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onFilterChange(localFilters);
  };

  const handleClear = () => {
    const cleared = { search: '', genre: '', sort: '', minPrice: '', maxPrice: '' };
    setLocalFilters(cleared);
    onClear ? onClear() : onFilterChange(cleared);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleApply();
  };

  return (
    <div className="search-bar">
      <div className="search-bar-row">
        <div className="search-bar-field search-field">
          <label>Search</label>
          <div className="search-input-wrap">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search by title, author, ISBN..."
              value={localFilters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        <div className="search-bar-field">
          <label>Genre</label>
          <select
            className="form-select"
            value={localFilters.genre}
            onChange={(e) => handleChange('genre', e.target.value)}
          >
            <option value="">All Genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        <div className="search-bar-field">
          <label>Sort By</label>
          <select
            className="form-select"
            value={localFilters.sort}
            onChange={(e) => handleChange('sort', e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="search-bar-field">
          <label>Price Range</label>
          <div className="price-range">
            <input
              type="number"
              className="form-input"
              placeholder="Min"
              min="0"
              value={localFilters.minPrice}
              onChange={(e) => handleChange('minPrice', e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <span>–</span>
            <input
              type="number"
              className="form-input"
              placeholder="Max"
              min="0"
              value={localFilters.maxPrice}
              onChange={(e) => handleChange('maxPrice', e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>

        <div className="search-bar-actions">
          <button className="btn btn-primary btn-sm" onClick={handleApply}>
            <FaSearch /> Search
          </button>
          <button className="btn btn-ghost btn-sm" onClick={handleClear}>
            <FaTimes /> Clear
          </button>
        </div>
      </div>
    </div>
  );
}
