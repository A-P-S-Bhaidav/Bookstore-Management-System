import './LoadingSpinner.css';

export default function LoadingSpinner({ fullpage = false, text = 'Loading...' }) {
  return (
    <div className={`spinner-overlay${fullpage ? ' fullpage' : ''}`}>
      <div className="spinner-container">
        <div className={`spinner${fullpage ? ' lg' : ''}`} />
        {text && <p className="spinner-text">{text}</p>}
      </div>
    </div>
  );
}
