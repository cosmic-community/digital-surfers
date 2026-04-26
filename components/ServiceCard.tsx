import Link from 'next/link'
import type { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.name) || service.title
  const description = getMetafieldValue(service.metadata?.description)
  const icon = getMetafieldValue(service.metadata?.icon) || '✨'
  const startingPrice = getMetafieldValue(service.metadata?.starting_price)
  const features = service.metadata?.features || []

  return (
    <div className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-3 text-gray-900">{name}</h3>
      {description && (
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
      )}
      {features.length > 0 && (
        <ul className="space-y-2 mb-6">
          {features.slice(0, 4).map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-primary-500 mt-0.5">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {startingPrice && (
        <div className="mb-4">
          <span className="text-sm text-gray-500">Starting at</span>
          <div className="text-3xl font-bold gradient-text">{startingPrice}</div>
        </div>
      )}
      <Link
        href={`/services/${service.slug}`}
        className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition"
      >
        Learn more →
      </Link>
    </div>
  )
}