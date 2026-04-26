import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import { getBlogPosts } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Blog - Digital Surfers',
  description: 'Insights on web design, development, branding, and digital marketing from the Digital Surfers team.',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Blog"
            title="Insights & Ideas"
            description="Thoughts on design, development, and digital strategy from our team."
            centered
          />
          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12">No posts published yet. Check back soon!</p>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}