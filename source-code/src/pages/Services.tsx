import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Star, Minus, Plus } from 'lucide-react'

interface PackageData {
  packages: Array<{
    id: string
    name: string
    price: number
    subtitle: string
    description: string
    includes?: string
    services: Array<{
      title: string
      description: string
    }>
  }>
  supplementaryServices: Array<{
    id: string
    name: string
    subtitle: string
    description: string
    bundleDiscount: number
  }>
}

const Services = () => {
  const [data, setData] = useState<PackageData | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<string>('')
  const [selectedSupplementary, setSelectedSupplementary] = useState<string[]>([])

  useEffect(() => {
    fetch('/data/packages.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
  }, [])

  const calculateTotal = () => {
    if (!data || !selectedPackage) return 0
    
    const mainPackage = data.packages.find(p => p.id === selectedPackage)
    if (!mainPackage) return 0
    
    let total = mainPackage.price
    
    selectedSupplementary.forEach(suppId => {
      const supp = data.supplementaryServices.find(s => s.id === suppId)
      if (supp) {
        // Assuming supplementary services have a base price (you may need to adjust this)
        const basePrice = 1500 // Base price for supplementary services
        const discountedPrice = basePrice * (1 - supp.bundleDiscount / 100)
        total += discountedPrice
      }
    })
    
    return total
  }

  const toggleSupplementary = (id: string) => {
    setSelectedSupplementary(prev => 
      prev.includes(id) 
        ? prev.filter(x => x !== id)
        : [...prev, id]
    )
  }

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
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight">
              Our Signature
              <br />
              <span className="italic">Services</span>
            </h1>
            <div className="w-24 h-px bg-white mx-auto"></div>
            <p className="text-xl lg:text-2xl font-inter font-light leading-relaxed text-gray-300">
              Three meticulously crafted service levels, each designed to meet the unique needs 
              of ambitious business leaders at different stages of their journey.
            </p>
          </div>
        </div>
      </section>

      {/* Package Comparison */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {data.packages.map((pkg, index) => (
              <div 
                key={pkg.id}
                className={`package-card p-8 relative ${
                  selectedPackage === pkg.id ? 'border-black shadow-2xl -translate-y-2' : ''
                } ${index === 1 ? 'lg:scale-105' : ''}`}
                onClick={() => setSelectedPackage(pkg.id)}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-black text-white px-4 py-2 text-xs font-inter font-medium tracking-wider uppercase">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="space-y-6">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl lg:text-3xl font-playfair font-medium">
                      {pkg.name}
                    </h3>
                    <div className="text-4xl lg:text-5xl font-playfair font-light">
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

                  {pkg.includes && (
                    <div className="bg-gray-50 p-4 text-center">
                      <p className="font-inter text-sm font-medium text-gray-700">
                        {pkg.includes}
                      </p>
                    </div>
                  )}

                  <ul className="space-y-4">
                    {pkg.services.map((service, idx) => (
                      <li key={idx} className="space-y-2">
                        <div className="flex items-start space-x-3">
                          <Check size={16} className="text-black mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-inter font-medium text-sm text-black">
                              {service.title}
                            </h4>
                            <p className="font-inter text-xs text-gray-600 mt-1">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <button 
                    className={`w-full py-3 font-medium tracking-wider uppercase text-sm transition-all duration-300 ${
                      selectedPackage === pkg.id
                        ? 'bg-black text-white'
                        : 'border border-black text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {selectedPackage === pkg.id ? 'Selected' : 'Select Package'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Supplementary Services */}
          <div className="bg-gray-50 p-8 lg:p-12">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl lg:text-4xl vogue-heading">
                Supplementary
                <span className="italic ml-3">Services</span>
              </h2>
              <div className="luxury-divider"></div>
              <p className="text-lg luxury-text max-w-2xl mx-auto">
                Enhance your package with specialized services designed to provide additional 
                protection and opportunities for growth.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {data.supplementaryServices.map((service) => (
                <div 
                  key={service.id}
                  className={`bg-white p-6 border transition-all duration-300 cursor-pointer ${
                    selectedSupplementary.includes(service.id)
                      ? 'border-black shadow-lg'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                  onClick={() => toggleSupplementary(service.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-playfair font-medium mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm font-inter text-gray-600 uppercase tracking-wider mb-3">
                        {service.subtitle}
                      </p>
                    </div>
                    <button className="text-black">
                      {selectedSupplementary.includes(service.id) ? <Minus size={20} /> : <Plus size={20} />}
                    </button>
                  </div>
                  
                  <p className="luxury-text text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-inter font-medium text-green-600">
                      {service.bundleDiscount}% Bundle Discount
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="fill-black text-black" />
                      <span className="text-xs font-inter text-gray-600">Premium Add-on</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selection Summary */}
          {selectedPackage && (
            <div className="mt-12 bg-black text-white p-8">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-playfair font-medium mb-6 text-center">
                  Your Custom Solution
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                    <span className="font-inter">
                      {data.packages.find(p => p.id === selectedPackage)?.name}
                    </span>
                    <span className="font-playfair text-lg">
                      ${data.packages.find(p => p.id === selectedPackage)?.price.toLocaleString()}
                    </span>
                  </div>
                  
                  {selectedSupplementary.map(suppId => {
                    const supp = data.supplementaryServices.find(s => s.id === suppId)
                    if (!supp) return null
                    
                    const basePrice = 1500
                    const discountedPrice = basePrice * (1 - supp.bundleDiscount / 100)
                    
                    return (
                      <div key={suppId} className="flex justify-between items-center border-b border-gray-700 pb-2">
                        <span className="font-inter">
                          {supp.name} <span className="text-green-400 text-sm">(-{supp.bundleDiscount}%)</span>
                        </span>
                        <span className="font-playfair">
                          ${discountedPrice.toLocaleString()}
                        </span>
                      </div>
                    )
                  })}
                </div>
                
                <div className="flex justify-between items-center text-xl font-playfair border-t border-gray-700 pt-4 mb-8">
                  <span>Total Investment:</span>
                  <span>${calculateTotal().toLocaleString()}</span>
                </div>
                
                <div className="text-center">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-black 
                             font-medium tracking-wider uppercase text-sm transition-all duration-300 
                             hover:bg-gray-100 hover:scale-105 active:scale-95"
                  >
                    Schedule Consultation
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-5xl vogue-heading">
                Our Proven
                <span className="italic ml-3">Process</span>
              </h2>
              <div className="luxury-divider"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {[
                { number: '01', title: 'Discovery', description: 'Comprehensive analysis of your current business structure and goals' },
                { number: '02', title: 'Strategy', description: 'Custom strategy development tailored to your unique requirements' },
                { number: '03', title: 'Implementation', description: 'Expert execution of all recommended solutions and optimizations' },
                { number: '04', title: 'Optimization', description: 'Ongoing support and refinement to ensure sustained success' }
              ].map((step, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="text-4xl font-playfair font-light text-gray-300">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-playfair font-medium">
                    {step.title}
                  </h3>
                  <p className="luxury-text text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
