// app/team/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTeamMember, getMetafieldValue } from '@/lib/cosmic'

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const member = await getTeamMember(slug)

  if (!member) {
    notFound()
  }

  const name = getMetafieldValue(member.metadata?.full_name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const email = getMetafieldValue(member.metadata?.email)
  const years = member.metadata?.years_experience
  const photo = member.metadata?.photo

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom max-w-5xl">
        <Link href="/team" className="text-accent-600 hover:text-accent-700 mb-6 inline-block font-semibold">
          ← Back to Team
        </Link>

        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-96 md:h-auto bg-gray-100">
              {photo ? (
                <img
                  src={`${photo.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-9xl bg-primary-100">
                  👤
                </div>
              )}
            </div>
            <div className="p-8 md:p-12">
              <h1 className="text-3xl md:text-4xl font-bold text-primary-900 mb-2">{name}</h1>
              {role && <p className="text-xl text-accent-600 font-semibold mb-6">{role}</p>}

              {years && (
                <div className="inline-block px-4 py-2 bg-accent-50 text-accent-700 rounded-full text-sm font-bold mb-6">
                  {years}+ Years of Experience
                </div>
              )}

              {bio && (
                <div className="prose text-gray-700 mb-6 whitespace-pre-line">
                  {bio}
                </div>
              )}

              {email && (
                <a href={`mailto:${email}`} className="btn-primary">
                  📧 Contact {name.split(' ')[0]}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}