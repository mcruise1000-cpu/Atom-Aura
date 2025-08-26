import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container-padding">
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Company Info */}
            <div className="space-y-6">
              <div>
                <div className="text-2xl lg:text-3xl font-playfair font-light tracking-wide text-white">
                  ATOM AURA
                  <span className="block text-xs font-inter font-light tracking-widest uppercase text-gray-400 mt-1">
                    LLC
                  </span>
                </div>
              </div>
              <p className="text-gray-300 font-inter font-light leading-relaxed max-w-md">
                Strategic partners to established business owners, offering a bespoke, 
                high-touch experience that refines and elevates your enterprise.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-lg font-playfair font-medium tracking-wide text-white uppercase">
                Contact
              </h3>
              <div className="space-y-4">
                <a 
                  href="tel:(888) 884-6265"
                  className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300 group"
                >
                  <Phone size={18} className="group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-inter">(888) 884-6265</span>
                </a>
                <a 
                  href="mailto:support@atom-aura.com"
                  className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300 group"
                >
                  <Mail size={18} className="group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-inter">support@atom-aura.com</span>
                </a>
                <div className="flex items-start space-x-3 text-gray-300">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <span className="font-inter">
                    18850 N 56th St<br />
                    Phoenix, AZ 85050
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-lg font-playfair font-medium tracking-wide text-white uppercase">
                Quick Links
              </h3>
              <nav className="space-y-3">
                <Link 
                  to="/"
                  className="block text-gray-300 hover:text-white font-inter transition-colors duration-300"
                >
                  Home
                </Link>
                <Link 
                  to="/services"
                  className="block text-gray-300 hover:text-white font-inter transition-colors duration-300"
                >
                  Services
                </Link>
                <Link 
                  to="/contact"
                  className="block text-gray-300 hover:text-white font-inter transition-colors duration-300"
                >
                  Contact
                </Link>
              </nav>
              <div className="pt-4">
                <Link 
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-black 
                           font-medium tracking-wider uppercase text-sm transition-all duration-300 
                           hover:bg-gray-100 hover:scale-105 active:scale-95"
                >
                  Schedule Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <p className="text-gray-400 font-inter text-sm">
              © {new Date().getFullYear()} Atom Aura LLC. All rights reserved.
            </p>
            <div className="flex items-center space-x-8">
              <span className="text-gray-400 font-inter text-sm">
                Designed for Excellence
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
