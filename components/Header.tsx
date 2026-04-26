import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌊</span>
            <span className="text-xl font-bold gradient-text">Digital Surfers</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Home</Link>
            <Link href="/services" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Services</Link>
            <Link href="/projects" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Work</Link>
            <Link href="/blog" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Blog</Link>
            <Link href="/team" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Team</Link>
            <Link href="/testimonials" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">Reviews</Link>
          </nav>
          <Link
            href="/services"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-primary-600 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}