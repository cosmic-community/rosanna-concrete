import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }} />
      </div>

      <div className="container-custom section-padding relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1 bg-accent-600 rounded-full text-sm font-semibold mb-6">
              ⭐ Trusted Concrete Specialists
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Quality Concrete <span className="text-accent-500">Built to Last</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              From driveways and patios to foundations and decorative work, Rosanna Concrete delivers exceptional craftsmanship for every project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="btn-primary">
                View Our Services →
              </Link>
              <a href="tel:5045551234" className="btn-secondary">
                📞 Get Free Quote
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-primary-700">
              <div>
                <div className="text-3xl font-bold text-accent-500">20+</div>
                <div className="text-sm text-gray-300">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-500">500+</div>
                <div className="text-sm text-gray-300">Projects Done</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-500">100%</div>
                <div className="text-sm text-gray-300">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=900&fit=crop&auto=format"
                alt="Concrete work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-primary-900 p-6 rounded-xl shadow-xl max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex text-accent-500">
                  {'★★★★★'}
                </div>
                <span className="font-bold">5.0</span>
              </div>
              <p className="text-sm text-gray-700">"Outstanding quality and service from start to finish!"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}