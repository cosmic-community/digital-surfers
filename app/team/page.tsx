import TeamCard from '@/components/TeamCard'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Our Team - Digital Surfers',
  description: 'Meet the talented team behind Digital Surfers.',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <>
      <section className="py-20">
        <div className="container-custom">
          <SectionHeader
            eyebrow="The Team"
            title="Meet the surfers"
            description="A passionate team of designers, developers, and strategists ready to ride the next wave with you."
            centered
          />
          {members.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {members.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No team members listed yet.</p>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}