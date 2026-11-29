import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center text-center">
      <div>
        <h1 className="text-[64px] font-bold text-[#064675]">404</h1>
        <p>The page you requested could not be found.</p>
        <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#064675] px-5 font-extrabold text-white transition hover:bg-[#09283e]" to="/">Return Home</Link>
      </div>
    </div>
  )
}
