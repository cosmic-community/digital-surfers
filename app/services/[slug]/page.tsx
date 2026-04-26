// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService, getMetafieldValue } from '@/lib/cosmic'
import CTASection from '@/components/CTASection'

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const description = getMetafieldValue(service.metadata?.description)
  const icon = getMetafieldValue(service.metadata?.icon) || '✨'
  const startingPrice = getMetafieldValue(service.metadata?.starting_price)
  const features = service.metadata?.features || []

  return (
    <>
      <section className="py-20 gradient-bg text-white">
        <div className="container-custom">
          <Link href="/services" className="text-white/80 hover:text-white text-sm mb-4 inline-block">
            ← Back to services
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl">{icon}</div>
            <h1 className="text-5xl md:text-6xl font-bold">{name}</h1>
          </div>
          {description && (
            <p className="text-xl text-white/90 max-w-3xl">{description}</p>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="container-custom max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            {features.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold mb-6">What's included</h2>
                <ul className="space-y-3">
                  {features.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-bold">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {startingPrice && (
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="text-sm text-gray-500 mb-2">Starting at</div>
                <div className="text-5xl font-bold gradient-text mb-4">{startingPrice}</div>
                <p className="text-gray-600 mb-6">Custom packages available based on your specific needs.</p>
                <Link
                  href="/projects"
                  className="block text-center px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-primary-600 transition"
                >
                  See our work →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}