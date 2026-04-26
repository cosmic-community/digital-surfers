import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-bg text-white py-24 md:py-32">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-400 rounded-full blur-3xl"></div>
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-3xl animate-slide-up">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-6">
            🌊 Creative Digital Agency
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            We craft <span className="italic">stunning</span> digital experiences
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl">
            Web design, development, branding & marketing for ambitious brands ready to make waves.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 rounded-full bg-white text-primary-700 font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              View Services →
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm text-white font-semibold hover:bg-white/20 transition border border-white/30"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}