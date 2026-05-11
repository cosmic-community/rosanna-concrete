import Link from 'next/link'
import { getServices, getTeamMembers, getCaseStudies, getTestimonials } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import TeamCard from '@/components/TeamCard'
import TestimonialCard from '@/components/TestimonialCard'
import CaseStudyCard from '@/components/CaseStudyCard'

export default async function HomePage() {
  const [services, team, caseStudies, testimonials] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getCaseStudies(),
    getTestimonials()
  ])

  const featuredServices = services.slice(0, 6)
  const featuredTeam = team.slice(0, 4)
  const featuredCaseStudies = caseStudies.slice(0, 3)
  const featuredTestimonials = testimonials.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
              Our Services
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">
              What We Do Best
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional concrete services tailored to your needs, delivered with precision and pride.
            </p>
          </div>

          {featuredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No services available yet.</p>
          )}

          {services.length > 6 && (
            <div className="text-center mt-12">
              <Link href="/services" className="btn-primary">
                View All Services →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-6">
                Built on Trust & Quality
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                With over two decades of experience, we deliver concrete solutions that stand the test of time. Every project gets our full attention from start to finish.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🏆', title: 'Expert Craftsmanship', desc: 'Skilled team with decades of experience' },
                  { icon: '⚡', title: 'Fast Turnaround', desc: 'Projects completed on time, every time' },
                  { icon: '💯', title: 'Quality Guarantee', desc: '100% satisfaction guaranteed on all work' },
                  { icon: '💰', title: 'Fair Pricing', desc: 'Transparent quotes with no hidden fees' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-accent-50 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-bold text-primary-900">{item.title}</div>
                      <div className="text-gray-600">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&h=900&fit=crop&auto=format"
                alt="Concrete work"
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -top-6 -right-6 bg-accent-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold">20+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {featuredCaseStudies.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
                Our Work
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">
                Featured Case Studies
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See how we've helped clients transform their properties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCaseStudies.map((cs) => (
                <CaseStudyCard key={cs.id} caseStudy={cs} />
              ))}
            </div>

            {caseStudies.length > 3 && (
              <div className="text-center mt-12">
                <Link href="/case-studies" className="btn-primary">
                  View All Case Studies →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Team */}
      {featuredTeam.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
                Our Team
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">
                Meet the Experts
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Skilled professionals dedicated to delivering excellence on every project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTeam.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {featuredTestimonials.length > 0 && (
        <section className="section-padding bg-primary-950 text-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1 bg-accent-600 text-white rounded-full text-sm font-semibold mb-4">
                Testimonials
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTestimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-accent-600 to-accent-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get a free quote today and discover why we're the trusted choice for concrete work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:5045551234" className="inline-flex items-center justify-center px-8 py-4 bg-white text-accent-700 hover:bg-gray-100 font-bold rounded-lg transition-colors shadow-lg text-lg">
              📞 Call (504) 555-1234
            </a>
            <Link href="/services" className="inline-flex items-center justify-center px-8 py-4 bg-primary-900 hover:bg-primary-950 text-white font-bold rounded-lg transition-colors text-lg">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}