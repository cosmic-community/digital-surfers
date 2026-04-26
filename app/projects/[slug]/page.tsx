// app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProject, getMetafieldValue } from '@/lib/cosmic'
import CTASection from '@/components/CTASection'

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const title = getMetafieldValue(project.metadata?.title) || project.title
  const clientName = getMetafieldValue(project.metadata?.client_name)
  const description = getMetafieldValue(project.metadata?.description)
  const category = getMetafieldValue(project.metadata?.category)
  const featuredImage = project.metadata?.featured_image
  const gallery = project.metadata?.gallery || []
  const projectUrl = getMetafieldValue(project.metadata?.project_url)
  const relatedServices = project.metadata?.related_services || []

  return (
    <>
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <Link href="/projects" className="text-gray-500 hover:text-primary-600 text-sm mb-6 inline-block">
            ← Back to projects
          </Link>
          <div className="max-w-3xl">
            {category && (
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                {category}
              </span>
            )}
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">{title}</h1>
            {clientName && (
              <p className="text-xl text-gray-600 mb-6">For {clientName}</p>
            )}
            {projectUrl && (
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-primary-600 transition"
              >
                View Live Project ↗
              </a>
            )}
          </div>
        </div>
      </section>

      {featuredImage?.imgix_url && (
        <section className="py-12">
          <div className="container-custom">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={title}
              width={1200}
              height={675}
              className="w-full rounded-2xl"
            />
          </div>
        </section>
      )}

      {description && (
        <section className="py-12">
          <div className="container-custom max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">About this project</h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {description}
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="py-12">
          <div className="container-custom">
            <h2 className="text-3xl font-bold mb-8">Gallery</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {gallery.map((image, i) => (
                <img
                  key={i}
                  src={`${image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                  alt={`${title} gallery ${i + 1}`}
                  width={600}
                  height={450}
                  className="w-full rounded-2xl"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedServices.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="container-custom max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">Services used</h2>
            <div className="flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center px-5 py-2 rounded-full bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 transition font-medium"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}