import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Star, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle,
  Shield,
  Crown,
  Target,
  Zap,
  ChevronDown,
  Phone,
  Mail
} from 'lucide-react'
import AnimatedCounter from '../components/AnimatedCounter'
import PackageDetailModal from '../components/PackageDetailModal'
import PremiumProPackage from '../components/PremiumProPackage'
import BusinessTradeLines from '../components/BusinessTradeLines'

interface ComprehensiveData {
  company: {
    name: string
    email: string
    phone: string
    address: string
  }
  tagline: string
  philosophy: string
  mission: string
  packages: Array<{
    id: string
    name: string
    subtitle: string
    price: number
    tagline: string
    transformationPromise: string
    fundingPotential: number
    scoreTarget: string
    creditHistory: string
    timeframe: string
    categories: Record<string, {
      title: string
      features: Array<{
        title: string
        items: string[]
      }>
    }>
    purposePower: string
  }>
  bundles: Array<{
    id: string
    name: string
    packages: string[]
    originalPrice: number
    bundlePrice: number
    savings: number
    description: string
  }>
  performanceMetrics: {
    creditImprovements: string
    fundingAccess: string
    timelineResults: string
    businessFormation: string
    digitalPresence: string
  }
}

const ComprehensiveLanding = () => {
  const [data, setData] = useState<ComprehensiveData | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data/comprehensive-packages.json')
        const comprehensiveData = await response.json()
        setData(comprehensiveData)
      } catch (error) {
        console.error('Error loading comprehensive packages data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleViewDetails = (packageId: string) => {
    const pkg = data?.packages.find(p => p.id === packageId)
    if (pkg) {
      setSelectedPackage(pkg)
      setIsModalOpen(true)
    }
  }

  const getPackageIcon = (packageId: string) => {
    switch (packageId) {
      case 'professional': return <Target className="w-8 h-8" />
      case 'premium-pro': return <Crown className="w-8 h-8" />
      case 'business-buildout': return <Zap className="w-8 h-8" />
      case 'rental-legacy': return <Shield className="w-8 h-8" />
      default: return <Star className="w-8 h-8" />
    }
  }

  const getPackageColor = (packageId: string) => {
    switch (packageId) {
      case 'professional': return 'from-blue-600 to-blue-800'
      case 'premium-pro': return 'from-purple-600 to-purple-800'
      case 'business-buildout': return 'from-green-600 to-green-800'
      case 'rental-legacy': return 'from-orange-600 to-orange-800'
      default: return 'from-gray-600 to-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Unable to load data.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/corporate-excellence.jpg" 
            alt="Corporate Excellence" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-playfair font-light mb-8 tracking-tight leading-tight">
              {data.company.name}
            </h1>
            <p className="text-2xl md:text-4xl font-light mb-6 text-gray-300">
              {data.tagline}
            </p>
            <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed">
              {data.mission}
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Link
              to="/services"
              className="bg-white text-black px-12 py-6 font-medium tracking-wider uppercase text-lg hover:bg-gray-100 transition-all duration-300 flex items-center space-x-3 group"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <button className="border-2 border-white text-white px-12 py-6 font-medium tracking-wider uppercase text-lg hover:bg-white hover:text-black transition-all duration-300 flex items-center space-x-3">
              <Phone className="w-6 h-6" />
              <span>{data.company.phone}</span>
            </button>
          </motion.div>

          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <ChevronDown className="w-8 h-8 mx-auto animate-bounce text-gray-400" />
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-light mb-8">Our Philosophy</h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              {data.philosophy}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-light mb-8">Proven Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our track record speaks for itself. These are the transformations we deliver consistently.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { 
                label: 'Credit Score Improvements', 
                value: data.performanceMetrics.creditImprovements,
                icon: <TrendingUp className="w-8 h-8" />
              },
              { 
                label: 'Funding Access', 
                value: data.performanceMetrics.fundingAccess,
                icon: <DollarSign className="w-8 h-8" />
              },
              { 
                label: 'Timeline to Results', 
                value: data.performanceMetrics.timelineResults,
                icon: <Clock className="w-8 h-8" />
              },
              { 
                label: 'Business Formation', 
                value: data.performanceMetrics.businessFormation,
                icon: <Shield className="w-8 h-8" />
              },
              { 
                label: 'Digital Presence', 
                value: data.performanceMetrics.digitalPresence,
                icon: <Star className="w-8 h-8" />
              }
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 flex justify-center text-blue-400">
                  {metric.icon}
                </div>
                <div className="text-3xl font-bold mb-2">{metric.value}</div>
                <div className="text-gray-300 text-sm">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Packages */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-light mb-8">Our Signature Packages</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Each package is a meticulously engineered pathway to unparalleled success, designed to be so overwhelmingly powerful that passing them up would be strategic self-sabotage.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {data.packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className="group relative bg-white border border-gray-200 hover:border-gray-400 transition-all duration-500 hover:shadow-2xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${getPackageColor(pkg.id)} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className="relative p-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className={`p-4 bg-gradient-to-br ${getPackageColor(pkg.id)} text-white rounded-xl`}>
                      {getPackageIcon(pkg.id)}
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-playfair font-light mb-1">
                        ${pkg.price.toLocaleString()}
                      </div>
                      <div className="text-gray-500 text-sm uppercase tracking-wider">Investment</div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-playfair font-medium mb-3">{pkg.name}</h3>
                  <p className="text-lg text-gray-600 mb-6">{pkg.subtitle}</p>
                  <p className="text-gray-700 mb-8 leading-relaxed">{pkg.transformationPromise}</p>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="text-center p-4 bg-gray-50">
                      <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                      <div className="font-medium">{pkg.scoreTarget}</div>
                      <div className="text-sm text-gray-600">Credit Target</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50">
                      <DollarSign className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <div className="font-medium">${pkg.fundingPotential.toLocaleString()}+</div>
                      <div className="text-sm text-gray-600">Funding Potential</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button
                      onClick={() => handleViewDetails(pkg.id)}
                      className="w-full bg-black text-white py-4 px-8 font-medium tracking-wider uppercase text-sm hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center space-x-3 group"
                    >
                      <span>Explore Complete Details</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                    
                    <Link
                      to="/services"
                      className="w-full border-2 border-gray-300 text-gray-700 py-4 px-8 font-medium tracking-wider uppercase text-sm hover:border-gray-400 transition-colors duration-300 flex items-center justify-center space-x-3 block text-center"
                    >
                      <span>Compare Packages</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Pro Package */}
      <PremiumProPackage />

      {/* Business Trade Lines */}
      <BusinessTradeLines />

      {/* Call to Action */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-playfair font-light mb-8">
              The Empire Awaits Your Command
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              The opportunity for financial transformation is before you. The only question is: will you seize it, or let it pass to your competitors?
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              <div className="text-center">
                <Phone className="w-8 h-8 mx-auto mb-4 text-blue-400" />
                <div className="text-2xl font-bold mb-2">{data.company.phone}</div>
                <div className="text-gray-300">Direct Strategy Line</div>
              </div>
              <div className="text-center">
                <Mail className="w-8 h-8 mx-auto mb-4 text-blue-400" />
                <div className="text-2xl font-bold mb-2">{data.company.email}</div>
                <div className="text-gray-300">Elite Consultation Portal</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/services"
                className="bg-white text-black px-12 py-6 font-medium tracking-wider uppercase text-lg hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-3 justify-center"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-12 py-6 font-medium tracking-wider uppercase text-lg hover:bg-white hover:text-black transition-colors duration-300 flex items-center space-x-3 justify-center"
              >
                <span>Schedule Consultation</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <PackageDetailModal
        package={selectedPackage}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}

export default ComprehensiveLanding