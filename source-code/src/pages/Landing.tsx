import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Check } from 'lucide-react'

interface PackageData {
  company: {
    name: string
    owner: string
    website: string
    address: string
    email: string
    phone: string
    business: string
  }
  tagline: string
  philosophy: string
  packages: Array<{
    id: string
    name: string
    price: number
    subtitle: string
    description: string
    services: Array<{
      title: string
      description: string
    }>
  }>
}

const Landing = () => {
  const [data, setData] = useState<PackageData | null>(null)

  useEffect(() => {
    fetch('/data/packages.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-black border-t-transparent rounded-full"></div>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white"></div>
        <div className="container-padding relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight">
                  Elevate Your
                  <br />
                  <span className="italic">Enterprise</span>
                </h1>
                <div className="luxury-divider"></div>
                <p className="text-xl lg:text-2xl luxury-text max-w-lg">
                  {data.tagline}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="cta-button">
                  Schedule Consultation
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link to="/services" className="secondary-button">
                  View Services
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-8">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-black text-black" />
                    ))}
                  </div>
                  <span className="font-inter text-sm text-gray-600">Trusted by industry leaders</span>
                </div>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="aspect-square bg-black relative overflow-hidden">
                <img 
                  src="/images/business-leader.jpg" 
                  alt="Business Excellence" 
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="font-playfair text-lg italic">
                    "Excellence is not a skill,
                    <br />
                    it's an attitude."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              The Atom Aura
              <span className="italic ml-3">Difference</span>
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg lg:text-xl luxury-text leading-relaxed">
              {data.philosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="text-center space-y-8 mb-16">
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Our Signature
              <span className="italic ml-3">Packages</span>
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg luxury-text max-w-2xl mx-auto">
              Three meticulously crafted service levels, each designed to meet the unique needs 
              of ambitious business leaders at different stages of their journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {data.packages.map((pkg, index) => (
              <div 
                key={pkg.id}
                className={`package-card p-8 ${
                  index === 1 ? 'lg:scale-105 lg:shadow-xl border-black' : ''
                }`}
              >
                <div className="space-y-6">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-playfair font-medium">
                      {pkg.name}
                    </h3>
                    <div className="text-4xl font-playfair font-light">
                      ${pkg.price.toLocaleString()}
                    </div>
                    <p className="text-sm font-inter text-gray-600 uppercase tracking-wider">
                      {pkg.subtitle}
                    </p>
                  </div>

                  <div className="luxury-divider"></div>

                  <p className="luxury-text text-center leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3">
                    {pkg.services.slice(0, 3).map((service, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check size={16} className="text-black mt-1 flex-shrink-0" />
                        <span className="font-inter text-sm text-gray-700">
                          {service.title}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    to="/services"
                    className="block text-center w-full py-3 border border-black text-black 
                             font-medium tracking-wider uppercase text-sm transition-all 
                             duration-300 hover:bg-black hover:text-white"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-4xl lg:text-5xl font-playfair font-light">
                500+
              </div>
              <p className="font-inter text-gray-300 uppercase tracking-wider text-sm">
                Successful Businesses Elevated
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl lg:text-5xl font-playfair font-light">
                $50M+
              </div>
              <p className="font-inter text-gray-300 uppercase tracking-wider text-sm">
                In Client Funding Secured
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl lg:text-5xl font-playfair font-light">
                98%
              </div>
              <p className="font-inter text-gray-300 uppercase tracking-wider text-sm">
                Client Satisfaction Rate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Ready to
              <span className="italic ml-3">Transform</span>
              <br />
              Your Business?
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg luxury-text">
              Schedule a confidential consultation with our team and discover how 
              we can elevate your enterprise to new heights of success.
            </p>
            <Link to="/contact" className="cta-button text-lg px-12 py-5">
              Schedule Your Consultation
              <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
