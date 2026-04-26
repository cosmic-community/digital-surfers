import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl gradient-bg text-white p-12 md:p-16">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to make waves?</h2>
            <p className="text-xl text-white/90 mb-8">
              Let's create something extraordinary together. Get in touch to start your project.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 rounded-full bg-white text-primary-700 font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Get Started Today →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}