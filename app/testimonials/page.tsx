import TestimonialCard from '@/components/TestimonialCard'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import { getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Testimonials - Digital Surfers',
  description: 'Hear what our clients have to say about working with Digital Surfers.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Reviews"
            title="What clients say"
            description="Don't just take our word for it. Here's what our clients have to say about working with us."
            centered
          />
          {testimonials.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No testimonials available yet.</p>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}