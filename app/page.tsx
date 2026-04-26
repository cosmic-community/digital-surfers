import Link from 'next/link'
import Hero from '@/components/Hero'
import SectionHeader from '@/components/SectionHeader'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import TestimonialCard from '@/components/TestimonialCard'
import CTASection from '@/components/CTASection'
import { getServices, getProjects, getTestimonials } from '@/lib/cosmic'

export default async function HomePage() {
  const [services, projects, testimonials] = await Promise.all([
    getServices(),
    getProjects(),
    getTestimonials(),
  ])

  const featuredServices = services.slice(0, 3)
  const featuredProjects = projects.slice(0, 4)
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <>
      <Hero />

      {featuredServices.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <SectionHeader
              eyebrow="What we do"
              title="Services that make an impact"
              description="From strategy to execution, we deliver results that move the needle."
              centered
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-primary-600 transition"
              >
                View all services →
              </Link>
            </div>
          </div>
        </section>
      )}

      {featuredProjects.length > 0 && (
        <section className="py-20">
          <div className="container-custom">
            <SectionHeader
              eyebrow="Our work"
              title="Projects we're proud of"
              description="A selection of recent work for clients across industries."
              centered
            />
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-primary-600 transition"
              >
                View all projects →
              </Link>
            </div>
          </div>
        </section>
      )}

      {featuredTestimonials.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <SectionHeader
              eyebrow="Testimonials"
              title="Words from happy clients"
              centered
            />
            <div className="grid md:grid-cols-3 gap-6">
              {featuredTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}