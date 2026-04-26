import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const photo = member.metadata?.photo
  const socialLinks = member.metadata?.social_links || {}

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-square mb-4">
        {photo?.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-6xl">
            👤
          </div>
        )}
      </div>
      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
      {role && <p className="text-primary-600 font-medium text-sm mb-2">{role}</p>}
      {bio && <p className="text-gray-600 text-sm line-clamp-3 mb-3">{bio}</p>}
      <div className="flex gap-3">
        {Object.entries(socialLinks).map(([platform, url]) => {
          if (!url) return null
          return (
            <a
              key={platform}
              href={url as string}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary-600 transition text-sm capitalize"
            >
              {platform}
            </a>
          )
        })}
      </div>
    </div>
  )
}