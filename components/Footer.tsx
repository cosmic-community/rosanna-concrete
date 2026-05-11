import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center text-xl">
                🏗️
              </div>
              <div className="text-xl font-bold">Rosanna Concrete</div>
            </div>
            <p className="text-gray-300 text-sm">
              Professional concrete services with decades of experience. Quality you can trust.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-accent-500">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-300 hover:text-white">Home</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-white">Services</Link></li>
              <li><Link href="/team" className="text-gray-300 hover:text-white">Team</Link></li>
              <li><Link href="/case-studies" className="text-gray-300 hover:text-white">Case Studies</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-accent-500">Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Concrete Driveways</li>
              <li>Patios & Walkways</li>
              <li>Foundations</li>
              <li>Decorative Concrete</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-accent-500">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>📞 (504) 555-1234</li>
              <li>📧 info@rosannaconcrete.com</li>
              <li>📍 New Orleans, LA</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Rosanna Concrete. All rights reserved.
        </div>
      </div>
    </footer>
  )
}