import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="notfound-page page-enter">
      <div className="notfound-content">
        <div className="notfound-code">404</div>
        <h1>Page Not Found</h1>
        <p>Oops! The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary btn-lg">
          <FaHome /> Go Home
        </Link>
      </div>
    </div>
  );
}
