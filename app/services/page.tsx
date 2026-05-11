import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive concrete solutions for residential and commercial projects.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg">No services available yet.</p>
          )}
        </div>
      </section>
    </>
  )
}