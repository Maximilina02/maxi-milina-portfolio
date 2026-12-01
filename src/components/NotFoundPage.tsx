import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="shell not-found">
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="button button-outline">
        Back to portfolio
      </Link>
    </div>
  )
}
