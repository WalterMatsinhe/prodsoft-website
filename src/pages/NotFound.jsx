import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background-dark text-foreground flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-2xl mb-8">Page not found</p>
        <Link to="/" className="btn-orange">
          Go Home
        </Link>
      </div>
    </div>
  );
}
