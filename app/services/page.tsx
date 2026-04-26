import ServiceCard from '@/components/ServiceCard'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services - Digital Surfers',
  description: 'Explore our full range of digital services including web design, development, branding and marketing.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Our Services"
            title="Everything you need to grow"
            description="Comprehensive digital solutions tailored to your business goals."
            centered
          />
          {services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No services available at the moment.</p>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}