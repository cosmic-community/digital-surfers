import Link from 'next/link'
import type { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProjectCard({ project }: { project: Project }) {
  const title = getMetafieldValue(project.metadata?.title) || project.title
  const clientName = getMetafieldValue(project.metadata?.client_name)
  const category = getMetafieldValue(project.metadata?.category)
  const featuredImage = project.metadata?.featured_image

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3] mb-4">
        {featuredImage?.imgix_url ? (
          <img
            src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
            <span className="text-6xl">🎨</span>
          </div>
        )}
        {category && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900">
            {category}
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition">{title}</h3>
      {clientName && (
        <p className="text-sm text-gray-500 mt-1">{clientName}</p>
      )}
    </Link>
  )
}