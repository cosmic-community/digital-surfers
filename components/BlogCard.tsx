import Link from 'next/link'
import type { BlogPost } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface BlogCardProps {
  post: BlogPost
}

export default function BlogCard({ post }: BlogCardProps) {
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const category = getMetafieldValue(post.metadata?.category)
  const readTime = getMetafieldValue(post.metadata?.read_time)
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const authorName = author ? getMetafieldValue(author.metadata?.name) || author.title : null
  const authorPhoto = author?.metadata?.photo

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 flex flex-col">
      {featuredImage?.imgix_url && (
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden aspect-video">
          <img
            src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          {category && (
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold uppercase tracking-wider">
              {category}
            </span>
          )}
          {readTime && (
            <span className="text-xs text-gray-400">{readTime}</span>
          )}
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors leading-snug">
            {post.title}
          </h2>
        </Link>
        {excerpt && (
          <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">{excerpt}</p>
        )}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          {author && (
            <div className="flex items-center gap-2">
              {authorPhoto?.imgix_url ? (
                <img
                  src={`${authorPhoto.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={authorName || ''}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs">
                  {authorName?.charAt(0) || '?'}
                </div>
              )}
              <span className="text-sm font-medium text-gray-700">{authorName}</span>
            </div>
          )}
          <Link
            href={`/blog/${post.slug}`}
            className="text-sm font-semibold text-primary-600 hover:text-primary-800 transition"
          >
            Read more →
          </Link>
        </div>
      </div>
    </article>
  )
}