import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getBlogPost, getBlogPosts, getMetafieldValue } from '@/lib/cosmic'
import CTASection from '@/components/CTASection'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return {}
  return {
    title: getMetafieldValue(post.metadata?.meta_title) || post.title,
    description: getMetafieldValue(post.metadata?.meta_description) || getMetafieldValue(post.metadata?.excerpt),
  }
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) notFound()

  const category = getMetafieldValue(post.metadata?.category)
  const readTime = getMetafieldValue(post.metadata?.read_time)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const content = getMetafieldValue(post.metadata?.content)
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const authorName = author ? getMetafieldValue(author.metadata?.name) || author.title : null
  const authorRole = author ? getMetafieldValue(author.metadata?.role) : null
  const authorPhoto = author?.metadata?.photo
  const tags = getMetafieldValue(post.metadata?.tags)

  const publishedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      {/* Hero */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom max-w-3xl">
          <Link href="/blog" className="text-gray-500 hover:text-primary-600 text-sm mb-6 inline-block">
            ← Back to blog
          </Link>
          {category && (
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              {category}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {post.title}
          </h1>
          {excerpt && (
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">{excerpt}</p>
          )}
          <div className="flex items-center gap-4 flex-wrap">
            {author && (
              <div className="flex items-center gap-2">
                {authorPhoto?.imgix_url ? (
                  <img
                    src={`${authorPhoto.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                    alt={authorName || ''}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                    {authorName?.charAt(0) || '?'}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900">{authorName}</p>
                  {authorRole && <p className="text-xs text-gray-500">{authorRole}</p>}
                </div>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{publishedDate}</span>
              {readTime && <><span>·</span><span>{readTime}</span></>}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {featuredImage?.imgix_url && (
        <section className="py-8">
          <div className="container-custom">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={post.title}
              width={1200}
              height={675}
              className="w-full rounded-2xl"
            />
          </div>
        </section>
      )}

      {/* Content */}
      {content && (
        <section className="py-12">
          <div className="container-custom max-w-3xl">
            <div className="prose prose-lg prose-gray max-w-none prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-800">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </section>
      )}

      {/* Tags */}
      {tags && (
        <section className="pb-12">
          <div className="container-custom max-w-3xl">
            <div className="flex flex-wrap gap-2">
              {tags.split(',').map((tag) => (
                <span
                  key={tag.trim()}
                  className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}