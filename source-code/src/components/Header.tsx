import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' }
  ]

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-100' 
          : 'bg-white'
      }`}
    >
      <div className="container-padding">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="text-2xl lg:text-3xl font-playfair font-light tracking-wide text-black group-hover:text-gray-700 transition-colors duration-300">
              ATOM AURA
              <span className="block text-xs font-inter font-light tracking-widest uppercase text-gray-600 mt-1">
                LLC
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-inter font-medium tracking-wide text-sm uppercase transition-all duration-300 hover:text-gray-600 relative group ${
                  location.pathname === link.to ? 'text-black' : 'text-gray-700'
                }`}
              >
                {link.label}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-px bg-black transition-transform duration-300 ${
                    location.pathname === link.to ? 'scale-x-100' : 'scale-x-0'
                  } group-hover:scale-x-100`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <a 
              href="tel:(888) 884-6265"
              className="flex items-center space-x-2 text-gray-700 hover:text-black transition-colors duration-300"
            >
              <Phone size={16} />
              <span className="font-inter text-sm font-medium">(888) 884-6265</span>
            </a>
            <Link 
              to="/contact"
              className="cta-button"
            >
              Schedule Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-black hover:text-gray-700 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen 
              ? 'max-h-96 opacity-100 pb-6' 
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <nav className="flex flex-col space-y-4 pt-6 border-t border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`font-inter font-medium tracking-wide text-sm uppercase transition-all duration-300 hover:text-gray-600 py-2 ${
                  location.pathname === link.to ? 'text-black' : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a 
              href="tel:(888) 884-6265"
              className="flex items-center space-x-2 text-gray-700 hover:text-black transition-colors duration-300 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Phone size={16} />
              <span className="font-inter text-sm font-medium">(888) 884-6265</span>
            </a>
            <Link 
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="cta-button mt-4 self-start"
            >
              Schedule Consultation
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
