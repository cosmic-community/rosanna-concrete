import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-900 rounded-lg flex items-center justify-center text-white text-xl">
              🏗️
            </div>
            <div>
              <div className="text-xl font-bold text-primary-900">Rosanna Concrete</div>
              <div className="text-xs text-gray-500">Quality Craftsmanship</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-accent-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-accent-600 font-medium transition-colors">
              Services
            </Link>
            <Link href="/team" className="text-gray-700 hover:text-accent-600 font-medium transition-colors">
              Team
            </Link>
            <Link href="/case-studies" className="text-gray-700 hover:text-accent-600 font-medium transition-colors">
              Case Studies
            </Link>
            <Link href="/testimonials" className="text-gray-700 hover:text-accent-600 font-medium transition-colors">
              Testimonials
            </Link>
          </nav>

          <a href="tel:5045551234" className="hidden md:inline-flex btn-primary text-sm">
            📞 Call Now
          </a>
        </div>
      </div>
    </header>
  )
}