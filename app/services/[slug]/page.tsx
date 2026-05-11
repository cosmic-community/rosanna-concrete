// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService, getMetafieldValue } from '@/lib/cosmic'

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.service_name) || service.title
  const shortDesc = getMetafieldValue(service.metadata?.short_description)
  const fullDesc = getMetafieldValue(service.metadata?.full_description)
  const icon = getMetafieldValue(service.metadata?.icon) || '🔧'
  const price = service.metadata?.starting_price
  const image = service.metadata?.featured_image

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-16">
        <div className="container-custom">
          <Link href="/services" className="text-accent-400 hover:text-accent-300 mb-4 inline-block">
            ← All Services
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-accent-600 rounded-xl flex items-center justify-center text-4xl">
              {icon}
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold">{name}</h1>
              {price && (
                <p className="text-accent-400 text-lg mt-2">Starting at ${price}</p>
              )}
            </div>
          </div>
          {shortDesc && (
            <p className="text-xl text-gray-300 max-w-3xl mt-4">{shortDesc}</p>
          )}
        </div>
      </section>

      {image && (
        <div className="container-custom -mt-8 relative z-10">
          <img
            src={`${image.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
          />
        </div>
      )}

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {fullDesc && (
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                {fullDesc}
              </div>
            </div>
          )}

          <div className="mt-12 p-8 bg-accent-50 rounded-2xl border-2 border-accent-200">
            <h3 className="text-2xl font-bold text-primary-900 mb-3">Ready to get started?</h3>
            <p className="text-gray-700 mb-6">Contact us for a free quote on your {name.toLowerCase()} project.</p>
            <a href="tel:5045551234" className="btn-primary">
              📞 Get Free Quote
            </a>
          </div>
        </div>
      </section>
    </>
  )
}