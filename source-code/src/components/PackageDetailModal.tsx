import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, DollarSign, TrendingUp, Clock, CheckCircle, Star, ChevronDown, ChevronRight } from 'lucide-react'

interface Package {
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
}

interface PackageDetailModalProps {
  package: Package | null
  isOpen: boolean
  onClose: () => void
}

const PackageDetailModal = ({ package: pkg, isOpen, onClose }: PackageDetailModalProps) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [expandedFeatures, setExpandedFeatures] = useState<Record<string, boolean>>({})

  if (!pkg) return null

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }))
  }

  const toggleFeature = (featureId: string) => {
    setExpandedFeatures(prev => ({
      ...prev,
      [featureId]: !prev[featureId]
    }))
  }

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, any> = {
      'shield': CheckCircle,
      'crown': Star,
      'building': Calendar,
      'vault': DollarSign,
      'globe': TrendingUp,
      'graduation-cap': Calendar,
      'umbrella': CheckCircle,
      'home': Calendar,
      'check-circle': CheckCircle,
      'trending-up': TrendingUp,
      'library': Calendar,
      'banknote': DollarSign,
      'award': Star,
      'headphones': Calendar,
      'book': Calendar
    }
    const IconComponent = icons[iconName] || CheckCircle
    return <IconComponent className="w-5 h-5" />
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Star className="w-4 h-4" /> },
    { id: 'features', label: 'Features & Benefits', icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'timeline', label: 'Process & Timeline', icon: <Clock className="w-4 h-4" /> },
    { id: 'investment', label: 'Investment & ROI', icon: <DollarSign className="w-4 h-4" /> }
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
              <div className="flex items-center justify-between p-6">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-playfair font-medium">
                    {pkg.name}
                  </h2>
                  <p className="text-gray-600 font-inter">{pkg.subtitle}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[70vh] p-6">
              <AnimatePresence mode="wait">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="text-center p-4 bg-gray-50">
                        <div className="text-2xl font-bold text-green-600">
                          ${pkg.fundingPotential.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Funding Potential</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <div className="text-2xl font-bold text-blue-600">
                          {pkg.scoreTarget}
                        </div>
                        <div className="text-sm text-gray-600">FICO Target</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <div className="text-2xl font-bold text-purple-600">
                          {pkg.creditHistory}
                        </div>
                        <div className="text-sm text-gray-600">Credit History</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50">
                        <div className="text-2xl font-bold text-orange-600">
                          {pkg.timeframe}
                        </div>
                        <div className="text-sm text-gray-600">Initial Delivery</div>
                      </div>
                    </div>

                    {/* Transformation Promise */}
                    <div className="bg-gradient-to-r from-gray-50 to-white p-6 border-l-4 border-black">
                      <h3 className="text-xl font-playfair font-medium mb-4">Transformation Promise</h3>
                      <p className="luxury-text text-lg leading-relaxed">
                        {pkg.transformationPromise}
                      </p>
                    </div>

                    {/* Tagline */}
                    <div className="text-center py-8">
                      <p className="text-lg font-medium italic text-gray-700">
                        "{pkg.tagline}"
                      </p>
                    </div>

                    {/* Purpose & Power */}
                    <div className="bg-black text-white p-6">
                      <h3 className="text-xl font-playfair font-medium mb-4">Purpose & Power</h3>
                      <p className="text-gray-300 leading-relaxed">
                        {pkg.purposePower}
                      </p>
                    </div>

                    {pkg.successEvidence && (
                      <div className="bg-green-50 border border-green-200 p-6">
                        <h3 className="text-lg font-medium text-green-800 mb-2">Success Evidence</h3>
                        <p className="text-green-700">
                          {pkg.successEvidence}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Features Tab */}
                {activeTab === 'features' && (
                  <motion.div
                    key="features"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {pkg.includes && (
                      <div className="bg-blue-50 border border-blue-200 p-4">
                        <p className="text-blue-800 font-medium">{pkg.includes}</p>
                      </div>
                    )}

                    {Object.entries(pkg.categories).map(([categoryId, category]) => (
                      <div key={categoryId} className="border border-gray-200">
                        <button
                          onClick={() => toggleCategory(categoryId)}
                          className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                        >
                          <div className="flex items-center space-x-3">
                            {getIconComponent(category.icon)}
                            <h3 className="text-lg font-medium">{category.title}</h3>
                          </div>
                          {expandedCategories[categoryId] ? (
                            <ChevronDown className="w-5 h-5" />
                          ) : (
                            <ChevronRight className="w-5 h-5" />
                          )}
                        </button>
                        
                        <AnimatePresence>
                          {expandedCategories[categoryId] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 space-y-4">
                                {category.features.map((feature, featureIndex) => {
                                  const featureId = `${categoryId}-${featureIndex}`
                                  return (
                                    <div key={featureIndex} className="border border-gray-100">
                                      <button
                                        onClick={() => toggleFeature(featureId)}
                                        className="w-full flex items-center justify-between p-3 bg-white hover:bg-gray-50 transition-colors duration-200"
                                      >
                                        <h4 className="font-medium text-left">{feature.title}</h4>
                                        {expandedFeatures[featureId] ? (
                                          <ChevronDown className="w-4 h-4" />
                                        ) : (
                                          <ChevronRight className="w-4 h-4" />
                                        )}
                                      </button>
                                      
                                      <AnimatePresence>
                                        {expandedFeatures[featureId] && (
                                          <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                          >
                                            <div className="p-3 bg-gray-50">
                                              <ul className="space-y-2">
                                                {feature.items.map((item, itemIndex) => (
                                                  <li key={itemIndex} className="flex items-start space-x-2">
                                                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                                    <span className="text-sm text-gray-700">{item}</span>
                                                  </li>
                                                ))}
                                              </ul>
                                            </div>
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* Timeline Tab */}
                {activeTab === 'timeline' && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <h3 className="text-2xl font-playfair font-medium text-center">Delivery Timeline</h3>
                    
                    <div className="space-y-6">
                      {pkg.deliveryTimeline.map((phase, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                            {phase.step}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-lg font-medium">{phase.title}</h4>
                              <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                                {phase.duration}
                              </span>
                            </div>
                            <p className="text-gray-600">{phase.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Investment Tab */}
                {activeTab === 'investment' && (
                  <motion.div
                    key="investment"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-gray-50 p-6">
                        <h3 className="text-xl font-playfair font-medium mb-4">Investment Details</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Package Price:</span>
                            <span className="text-2xl font-bold">${pkg.price.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Funding Potential:</span>
                            <span className="text-lg font-medium text-green-600">
                              ${pkg.fundingPotential.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">ROI Potential:</span>
                            <span className="text-lg font-medium text-blue-600">
                              {Math.round((pkg.fundingPotential / pkg.price) * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 p-6">
                        <h3 className="text-xl font-playfair font-medium mb-4 text-green-800">Value Proposition</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-green-700">Immediate credit enhancement</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-green-700">Long-term financial benefits</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-green-700">Professional ongoing support</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-green-700">Comprehensive documentation</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black text-white p-6 text-center">
                      <p className="text-lg mb-4">
                        Ready to begin your transformation with {pkg.name}?
                      </p>
                      <button className="bg-white text-black px-8 py-3 font-medium tracking-wider uppercase text-sm hover:bg-gray-100 transition-colors duration-300">
                        Schedule Consultation
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default PackageDetailModal
