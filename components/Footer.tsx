import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌊</span>
              <span className="text-xl font-bold text-white">Digital Surfers</span>
            </Link>
            <p className="text-sm text-gray-400">Crafting beautiful digital experiences that drive results.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/team" className="hover:text-white transition">Team</Link></li>
              <li><Link href="/projects" className="hover:text-white transition">Work</Link></li>
              <li><Link href="/testimonials" className="hover:text-white transition">Reviews</Link></li>
              <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white transition">All Services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <p className="text-sm text-gray-400">hello@digitalsurfers.com</p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Digital Surfers. All rights reserved.
        </div>
      </div>
    </footer>
  )
}