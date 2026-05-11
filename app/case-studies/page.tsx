import { getCaseStudies } from '@/lib/cosmic'
import CaseStudyCard from '@/components/CaseStudyCard'

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Case Studies</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real projects, real results. See how we've helped our clients succeed.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {caseStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg">No case studies available yet.</p>
          )}
        </div>
      </section>
    </>
  )
}