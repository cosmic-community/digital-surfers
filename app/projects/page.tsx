import ProjectCard from '@/components/ProjectCard'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import { getProjects } from '@/lib/cosmic'

export const metadata = {
  title: 'Our Work - Digital Surfers',
  description: 'Explore our portfolio of digital projects and case studies.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <>
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Portfolio"
            title="Work we love"
            description="Projects that pushed boundaries and delivered real results."
            centered
          />
          {projects.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No projects to display yet.</p>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}