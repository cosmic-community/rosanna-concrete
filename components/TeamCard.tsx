import Link from 'next/link'
import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.full_name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const photo = member.metadata?.photo
  const years = member.metadata?.years_experience

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-72 overflow-hidden bg-gray-100">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-primary-100">
            👤
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-transparent to-transparent" />
        {years && (
          <div className="absolute top-4 right-4 bg-accent-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            {years}+ Years
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary-900 mb-1 group-hover:text-accent-600 transition-colors">
          {name}
        </h3>
        {role && <p className="text-accent-600 font-semibold text-sm">{role}</p>}
      </div>
    </Link>
  )
}