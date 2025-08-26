import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  BarChart3, 
  Star, 
  TrendingUp, 
  DollarSign, 
  Clock,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Crown,
  Target
} from 'lucide-react'
import PackageDetailModal from '../components/PackageDetailModal'
import PackageComparisonMatrix from '../components/PackageComparisonMatrix'
import ContentExplorer from '../components/ContentExplorer'

interface ComprehensiveData {
  company: {
    name: string
    email: string
    phone: string
  }
  tagline: string
  philosophy: string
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
    includes?: string
    categories: Record<string, {
      title: string
      icon: string
      features: Array<{
        title: string
        items: string[]
      }>
    }>
    purposePower: string
    deliveryTimeline: Array<{
      step: number
      title: string
      duration: string
      description: string
    }>
    successEvidence?: string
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
  guarantees: string[]
  performanceMetrics: {
    creditImprovements: string
    fundingAccess: string
    timelineResults: string
    businessFormation: string
    digitalPresence: string
  }
}

const ComprehensiveServices = () => {
  const [data, setData] = useState<ComprehensiveData | null>(null)
  const [activeView, setActiveView] = useState<'overview' | 'details' | 'compare' | 'explore'>('overview')
  const [selectedPackage, setSelectedPackage] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([])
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

  const handleComparisonToggle = (packageId: string) => {
    setSelectedForComparison(prev => 
      prev.includes(packageId) 
        ? prev.filter(id => id !== packageId)
        : [...prev, packageId]
    )
  }

  const getPackageIcon = (packageId: string) => {
    switch (packageId) {
      case 'professional': return <Target className="w-6 h-6" />
      case 'premium-pro': return <Crown className="w-6 h-6" />
      case 'business-buildout': return <Zap className="w-6 h-6" />
      case 'rental-legacy': return <Shield className="w-6 h-6" />
      default: return <Star className="w-6 h-6" />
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
          <p className="text-gray-600">Loading comprehensive services...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Unable to load services data.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black opacity-90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-5xl md:text-7xl font-playfair font-light mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {data.tagline}
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {data.philosophy}
          </motion.p>
          
          {/* View Toggle */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-1 flex space-x-1">
              {[
                { id: 'overview', label: 'Overview', icon: Grid },
                { id: 'details', label: 'Full Details', icon: List },
                { id: 'compare', label: 'Compare', icon: BarChart3 },
                { id: 'explore', label: 'Explore', icon: Search }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveView(id as any)}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-300 flex items-center space-x-2 ${
                    activeView === id 
                      ? 'bg-white text-black' 
                      : 'text-white hover:bg-white hover:bg-opacity-20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Overview Mode */}
        {activeView === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
              {data.packages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  className="group relative overflow-hidden bg-white border border-gray-200 hover:border-gray-400 transition-all duration-500 hover:shadow-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${getPackageColor(pkg.id)} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  <div className="relative p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-3 bg-gradient-to-br ${getPackageColor(pkg.id)} text-white rounded-lg`}>
                        {getPackageIcon(pkg.id)}
                      </div>
                      <span className="text-3xl font-playfair font-light">
                        ${pkg.price.toLocaleString()}
                      </span>
                    </div>

                    <h3 className="text-2xl font-playfair font-medium mb-2">{pkg.name}</h3>
                    <p className="text-gray-600 mb-4">{pkg.subtitle}</p>
                    <p className="text-sm text-gray-700 mb-6 leading-relaxed">{pkg.tagline}</p>

                    <div className="space-y-3 mb-8">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Target: {pkg.scoreTarget}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">History: {pkg.creditHistory}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-purple-600" />
                        <span className="text-sm">Potential: ${pkg.fundingPotential.toLocaleString()}+</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => handleViewDetails(pkg.id)}
                        className="w-full bg-black text-white py-3 px-6 font-medium tracking-wider uppercase text-sm hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>Explore Full Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleComparisonToggle(pkg.id)}
                        className={`w-full py-3 px-6 font-medium tracking-wider uppercase text-sm transition-colors duration-300 border-2 ${
                          selectedForComparison.includes(pkg.id)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {selectedForComparison.includes(pkg.id) ? 'Remove from Compare' : 'Add to Compare'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bundle Options */}
            <motion.div 
              className="bg-gray-50 p-8 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-3xl font-playfair font-medium text-center mb-8">Strategic Bundle Options</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {data.bundles.map((bundle, index) => (
                  <div key={bundle.id} className="bg-white p-6 border border-gray-200">
                    <h3 className="text-xl font-medium mb-3">{bundle.name}</h3>
                    <p className="text-gray-600 mb-4">{bundle.description}</p>
                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between">
                        <span className="text-gray-500 line-through">${bundle.originalPrice.toLocaleString()}</span>
                        <span className="text-green-600 font-medium">Save ${bundle.savings}</span>
                      </div>
                      <div className="text-2xl font-bold">${bundle.bundlePrice.toLocaleString()}</div>
                    </div>
                    <button className="w-full bg-black text-white py-3 font-medium text-sm tracking-wider uppercase hover:bg-gray-900 transition-colors duration-300">
                      Select Bundle
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Performance Guarantees */}
            <motion.div 
              className="bg-black text-white p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-playfair font-medium text-center mb-8">Our Performance Guarantees</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                  { label: 'Credit Improvements', value: data.performanceMetrics.creditImprovements },
                  { label: 'Funding Access', value: data.performanceMetrics.fundingAccess },
                  { label: 'Timeline Results', value: data.performanceMetrics.timelineResults },
                  { label: 'Business Formation', value: data.performanceMetrics.businessFormation },
                  { label: 'Digital Presence', value: data.performanceMetrics.digitalPresence }
                ].map((metric, index) => (
                  <div key={metric.label} className="text-center">
                    <div className="text-2xl font-bold mb-2">{metric.value}</div>
                    <div className="text-gray-300 text-sm">{metric.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-700">
                <h3 className="text-xl font-medium mb-4 text-center">Service Guarantees</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {data.guarantees.map((guarantee, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{guarantee}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Full Details Mode */}
        {activeView === 'details' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-playfair font-medium mb-4">Complete Package Details</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Explore every feature, benefit, and component of our comprehensive service packages. Click any package to view complete details.
              </p>
            </div>
            
            <div className="space-y-8">
              {data.packages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  className="bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={`bg-gradient-to-r ${getPackageColor(pkg.id)} text-white p-6`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {getPackageIcon(pkg.id)}
                        <div>
                          <h3 className="text-2xl font-bold">{pkg.name}</h3>
                          <p className="text-gray-200">{pkg.subtitle}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold">${pkg.price.toLocaleString()}</div>
                        <div className="text-gray-200">Investment</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                      <div>
                        <h4 className="font-medium mb-3">Transformation Promise</h4>
                        <p className="text-gray-700 leading-relaxed">{pkg.transformationPromise}</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">Purpose & Power</h4>
                        <p className="text-gray-700 leading-relaxed">{pkg.purposePower}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-gray-50">
                        <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                        <div className="font-medium">{pkg.scoreTarget}</div>
                        <div className="text-sm text-gray-600">Target Score</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <div className="font-medium">{pkg.creditHistory}</div>
                        <div className="text-sm text-gray-600">Credit History</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <DollarSign className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                        <div className="font-medium">${pkg.fundingPotential.toLocaleString()}+</div>
                        <div className="text-sm text-gray-600">Funding Potential</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <Clock className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                        <div className="font-medium">{pkg.timeframe}</div>
                        <div className="text-sm text-gray-600">Timeline</div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <button
                        onClick={() => handleViewDetails(pkg.id)}
                        className="bg-black text-white py-3 px-6 font-medium tracking-wider uppercase text-sm hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>View Complete Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleComparisonToggle(pkg.id)}
                        className={`py-3 px-6 font-medium tracking-wider uppercase text-sm transition-colors duration-300 border-2 ${
                          selectedForComparison.includes(pkg.id)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {selectedForComparison.includes(pkg.id) ? 'Remove from Compare' : 'Add to Compare'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Compare Mode */}
        {activeView === 'compare' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl font-playfair font-medium mb-4">Package Comparison Matrix</h2>
              <p className="text-gray-600 max-w-3xl mx-auto mb-6">
                Compare packages side-by-side to see exactly what's included. Select packages below to add them to the comparison.
              </p>
              
              {selectedForComparison.length === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 text-center">
                  <p className="text-yellow-800">Select packages to compare by clicking the buttons below.</p>
                </div>
              )}
            </div>

            {/* Package Selection */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {data.packages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => handleComparisonToggle(pkg.id)}
                  className={`px-6 py-3 border-2 font-medium text-sm transition-colors duration-300 ${
                    selectedForComparison.includes(pkg.id)
                      ? 'bg-black text-white border-black'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {pkg.name}
                </button>
              ))}
            </div>

            {selectedForComparison.length > 0 && (
              <PackageComparisonMatrix
                packages={data.packages}
                selectedPackages={selectedForComparison}
                onPackageToggle={handleComparisonToggle}
              />
            )}
          </motion.div>
        )}

        {/* Explore Mode */}
        {activeView === 'explore' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl font-playfair font-medium mb-4">Content Explorer</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Search and filter through all service features and details. Find exactly what you're looking for.
              </p>
            </div>

            <ContentExplorer
              packages={data.packages}
              onViewDetails={handleViewDetails}
            />
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16 pt-16 border-t border-gray-200"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-4xl font-playfair font-medium mb-6">Ready to Build Your Empire?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            The opportunity for financial transformation is before you. The only question is: will you seize it, or let it pass to your competitors?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 font-medium tracking-wider uppercase text-sm hover:bg-gray-900 transition-colors duration-300">
              Schedule Strategic Session
            </button>
            <button className="border-2 border-black text-black px-8 py-4 font-medium tracking-wider uppercase text-sm hover:bg-black hover:text-white transition-colors duration-300">
              Contact: {data.company.phone}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <PackageDetailModal
        package={selectedPackage}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}

export default ComprehensiveServices