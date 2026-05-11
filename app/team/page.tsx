import { getTeamMembers } from '@/lib/cosmic'
import TeamCard from '@/components/TeamCard'

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the skilled professionals who make every project a success.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {team.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg">No team members listed yet.</p>
          )}
        </div>
      </section>
    </>
  )
}