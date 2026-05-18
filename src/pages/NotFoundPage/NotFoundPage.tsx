import { Link } from 'react-router-dom';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="not-found-page__code" aria-hidden="true">
        404
      </p>
      <h1>Page not found</h1>
      <p className="not-found-page__message">
        The page you are looking for does not exist or has been moved.
      </p>
      <p>
        <Link className="not-found-page__link" to="/?page=1">
          Back to home
        </Link>
      </p>
    </main>
  );
}

export default NotFoundPage;
