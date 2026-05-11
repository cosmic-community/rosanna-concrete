// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy, getMetafieldValue } from '@/lib/cosmic'

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.case_title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client_name)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const solution = getMetafieldValue(caseStudy.metadata?.solution)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const relatedService = caseStudy.metadata?.related_service

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-16">
        <div className="container-custom">
          <Link href="/case-studies" className="text-accent-400 hover:text-accent-300 mb-4 inline-block">
            ← All Case Studies
          </Link>
          {client && (
            <div className="inline-block px-4 py-1 bg-accent-600 rounded-full text-sm font-semibold mb-4">
              Client: {client}
            </div>
          )}
          <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
        </div>
      </section>

      {image && (
        <div className="container-custom -mt-8 relative z-10">
          <img
            src={`${image.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
          />
        </div>
      )}

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="space-y-12">
            {challenge && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-2xl">
                    🎯
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-900">The Challenge</h2>
                </div>
                <div className="text-gray-700 text-lg leading-relaxed whitespace-pre-line pl-15">
                  {challenge}
                </div>
              </div>
            )}

            {solution && (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                    💡
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-900">Our Solution</h2>
                </div>
                <div className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                  {solution}
                </div>
              </div>
            )}

            {results && (
              <div className="bg-accent-50 p-8 rounded-2xl border-2 border-accent-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-accent-600 rounded-lg flex items-center justify-center text-2xl">
                    🏆
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-900">The Results</h2>
                </div>
                <div className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                  {results}
                </div>
              </div>
            )}

            {relatedService && (
              <div className="border-t pt-8">
                <p className="text-sm text-gray-500 mb-2">Related Service</p>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="inline-flex items-center gap-2 text-accent-600 hover:text-accent-700 font-semibold text-lg"
                >
                  {relatedService.title} →
                </Link>
              </div>
            )}
          </div>

          <div className="mt-12 p-8 bg-primary-950 text-white rounded-2xl">
            <h3 className="text-2xl font-bold mb-3">Want similar results?</h3>
            <p className="text-gray-300 mb-6">Let's discuss how we can help with your project.</p>
            <a href="tel:5045551234" className="btn-primary">
              📞 Call (504) 555-1234
            </a>
          </div>
        </div>
      </section>
    </>
  )
}