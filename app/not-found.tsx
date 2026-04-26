import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="py-32">
      <div className="container-custom text-center">
        <h1 className="text-7xl font-bold gradient-text mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page not found</h2>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-primary-600 transition"
        >
          Go home →
        </Link>
      </div>
    </section>
  )
}