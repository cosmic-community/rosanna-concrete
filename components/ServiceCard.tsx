import Link from 'next/link'
import type { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const description = getMetafieldValue(service.metadata?.short_description)
  const icon = getMetafieldValue(service.metadata?.icon) || '🔧'
  const price = service.metadata?.starting_price
  const image = service.metadata?.featured_image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-lg">
            {icon}
          </div>
        </div>
      )}
      <div className="p-6">
        {!image && (
          <div className="w-14 h-14 bg-accent-50 rounded-xl flex items-center justify-center text-3xl mb-4">
            {icon}
          </div>
        )}
        <h3 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-accent-600 transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        )}
        <div className="flex items-center justify-between">
          {price && (
            <div className="text-sm">
              <span className="text-gray-500">Starting at </span>
              <span className="font-bold text-accent-600">${price}</span>
            </div>
          )}
          <span className="text-accent-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
            Learn More →
          </span>
        </div>
      </div>
    </Link>
  )
}