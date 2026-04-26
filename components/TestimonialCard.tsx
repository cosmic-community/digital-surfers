import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const clientName = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const company = getMetafieldValue(testimonial.metadata?.company)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const photo = testimonial.metadata?.photo
  const ratingValue = testimonial.metadata?.rating
  const rating = typeof ratingValue === 'number' ? ratingValue : parseInt(getMetafieldValue(ratingValue) || '5', 10)

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-200'}>
            ★
          </span>
        ))}
      </div>
      {quote && (
        <blockquote className="text-lg text-gray-800 mb-6 leading-relaxed">
          "{quote}"
        </blockquote>
      )}
      <div className="flex items-center gap-3">
        {photo?.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={clientName}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold">
            {clientName.charAt(0)}
          </div>
        )}
        <div>
          <div className="font-semibold text-gray-900">{clientName}</div>
          {company && <div className="text-sm text-gray-500">{company}</div>}
        </div>
      </div>
    </div>
  )
}