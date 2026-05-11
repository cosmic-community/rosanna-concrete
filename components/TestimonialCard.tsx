import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const name = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const location = getMetafieldValue(testimonial.metadata?.location)
  const rating = testimonial.metadata?.rating || 5
  const photo = testimonial.metadata?.client_photo

  return (
    <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className="flex text-accent-500 mb-4 text-lg">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < rating ? '★' : '☆'}</span>
        ))}
      </div>
      <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
        "{quote}"
      </blockquote>
      <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={name}
            className="w-14 h-14 rounded-full object-cover"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-2xl">
            👤
          </div>
        )}
        <div>
          <div className="font-bold text-primary-900">{name}</div>
          {location && <div className="text-sm text-gray-500">{location}</div>}
        </div>
      </div>
    </div>
  )
}