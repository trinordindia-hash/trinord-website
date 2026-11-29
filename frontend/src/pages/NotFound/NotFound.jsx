import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="not-found">
      <div>
        <h1 style={{ color: 'var(--navy)', fontSize: 64 }}>404</h1>
        <p>The page you requested could not be found.</p>
        <Link className="btn btn-navy" to="/">Return Home</Link>
      </div>
    </div>
  )
}
