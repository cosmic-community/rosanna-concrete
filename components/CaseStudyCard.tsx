import Link from 'next/link'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const title = getMetafieldValue(caseStudy.metadata?.case_title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client_name)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const image = caseStudy.metadata?.featured_image

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
    >
      {image && (
        <div className="relative h-56 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=1000&h=600&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 to-transparent" />
          {client && (
            <div className="absolute bottom-4 left-4 bg-accent-600 text-white px-3 py-1 rounded-full text-xs font-bold">
              {client}
            </div>
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-600 transition-colors">
          {title}
        </h3>
        {challenge && (
          <p className="text-gray-600 line-clamp-3 mb-4">{challenge}</p>
        )}
        <span className="text-accent-600 font-semibold text-sm group-hover:translate-x-1 inline-block transition-transform">
          Read Case Study →
        </span>
      </div>
    </Link>
  )
}