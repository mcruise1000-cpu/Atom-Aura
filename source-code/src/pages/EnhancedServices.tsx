import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Check, 
  ArrowRight, 
  Star, 
  Minus, 
  Plus, 
  TrendingUp,
  Shield,
  Crown,
  Target,
  Sparkles,
  Zap,
  Clock,
  DollarSign,
  Users,
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import CreditScoreGauge from '../components/CreditScoreGauge'
import AnimatedCounter from '../components/AnimatedCounter'

interface PackageData {
  packages: Array<{
    id: string
    name: string
    subtitle: string
    price: number | string
    tagline: string
    description: string
    transformation: string
    fundingPotential: number
    scoreIncrease: string
    timeframe: string
    includes?: string
    features: Array<{
      title: string
      description: string
      icon: string
      impact: string
    }>
    deliverables?: string[]
    premiumDeliverables?: string[]
  }>
  stats: {
    businessesElevated: number
    fundingSecured: number
    satisfactionRate: number
    averageScoreIncrease: number
    averageFundingAmount: number
    timeToResults: number
  }
}

const EnhancedServices = () => {
  const [data, setData] = useState<PackageData | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<string>('')
  const [expandedPackage, setExpandedPackage] = useState<string>('')
  const [comparisonMode, setComparisonMode] = useState(false)
  const [selectedComparisons, setSelectedComparisons] = useState<string[]>([])

  useEffect(() => {
    fetch('/data/expanded-packages.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
  }, [])

  const toggleExpanded = (packageId: string) => {
    setExpandedPackage(expandedPackage === packageId ? '' : packageId)
  }

  const toggleComparison = (packageId: string) => {
    if (selectedComparisons.includes(packageId)) {
      setSelectedComparisons(prev => prev.filter(id => id !== packageId))
    } else if (selectedComparisons.length < 3) {
      setSelectedComparisons(prev => [...prev, packageId])
    }
  }

  const getPackageIcon = (index: number) => {
    const icons = [
      <Shield className="w-8 h-8" />,
      <Crown className="w-8 h-8" />,
      <Target className="w-8 h-8" />,
      <Sparkles className="w-8 h-8" />
    ]
    return icons[index] || <Star className="w-8 h-8" />
  }

  const getPackageGradient = (index: number) => {
    const gradients = [
      'from-blue-50 to-blue-100',
      'from-purple-50 to-purple-100',
      'from-green-50 to-green-100',
      'from-yellow-50 to-yellow-100'
    ]
    return gradients[index] || 'from-gray-50 to-gray-100'
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-4">
          <div className="animate-spin w-8 h-8 border-2 border-black border-t-transparent rounded-full"></div>
          <span className="font-inter text-gray-600">Loading premium services...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black"></div>
        <div className="container-padding relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium tracking-wider uppercase"
            >
              <Award className="w-4 h-4 mr-2" />
              Premium Business Consulting Arsenal
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight">
              Our Signature
              <br />
              <span className="italic holographic-text">Services</span>
            </h1>
            <div className="w-24 h-px bg-white mx-auto"></div>
            <p className="text-xl lg:text-2xl font-inter font-light leading-relaxed text-gray-300 max-w-3xl mx-auto">
              Four meticulously engineered pathways to unparalleled business success. 
              Each package is designed to be overwhelmingly valuable, potent in impact, 
              and strategic in execution.
            </p>
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <motion.div
            animate={{ y: [-20, 20, -20] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="w-32 h-32 border border-white/30 rounded-full"
          />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <motion.div
            animate={{ y: [20, -20, 20] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="w-24 h-24 border border-white/30 rounded-full"
          />
        </div>
      </section>

      {/* Package Comparison Controls */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="container-padding">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setComparisonMode(!comparisonMode)}
                className={`px-6 py-3 font-medium text-sm uppercase tracking-wider transition-all duration-300 ${
                  comparisonMode
                    ? 'bg-black text-white'
                    : 'border border-black text-black hover:bg-black hover:text-white'
                }`}
              >
                {comparisonMode ? 'Exit Comparison' : 'Compare Packages'}
              </button>
              
              {comparisonMode && (
                <span className="text-sm text-gray-600">
                  Select up to 3 packages to compare
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium">
                  <AnimatedCounter end={data.stats.businessesElevated} suffix="+ Clients Served" />
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium">
                  <AnimatedCounter end={data.stats.satisfactionRate} suffix="% Success Rate" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Package Grid */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {data.packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative overflow-hidden transition-all duration-500 ${
                  selectedPackage === pkg.id 
                    ? 'shadow-2xl border-2 border-black' 
                    : 'shadow-lg border border-gray-200 hover:shadow-xl hover:border-gray-400'
                } ${
                  comparisonMode && selectedComparisons.includes(pkg.id)
                    ? 'ring-2 ring-blue-500'
                    : ''
                }`}
              >
                {/* Comparison checkbox */}
                {comparisonMode && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={() => toggleComparison(pkg.id)}
                    className="absolute top-4 right-4 z-10 w-6 h-6 border-2 border-blue-500 bg-white flex items-center justify-center transition-all duration-300"
                  >
                    {selectedComparisons.includes(pkg.id) && (
                      <Check className="w-4 h-4 text-blue-500" />
                    )}
                  </motion.button>
                )}

                {/* Package header */}
                <div className={`bg-gradient-to-br ${getPackageGradient(index)} p-8 text-center`}>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="feature-icon mx-auto mb-4 bg-black text-white"
                  >
                    {getPackageIcon(index)}
                  </motion.div>
                  
                  <h3 className="text-2xl lg:text-3xl font-playfair font-medium mb-2">
                    {pkg.name}
                  </h3>
                  
                  <p className="text-sm font-inter text-gray-600 uppercase tracking-wider mb-4">
                    {pkg.subtitle}
                  </p>
                  
                  <div className="text-4xl lg:text-5xl font-playfair font-light mb-4">
                    {typeof pkg.price === 'number' 
                      ? `$${pkg.price.toLocaleString()}`
                      : pkg.price
                    }
                  </div>
                  
                  <p className="text-sm font-medium italic text-gray-700">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Package content */}
                <div className="p-8">
                  <p className="luxury-text leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* Key metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50">
                      <div className="text-lg font-bold text-green-600">
                        ${pkg.fundingPotential.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-600">Funding Potential</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50">
                      <div className="text-lg font-bold text-blue-600">
                        {pkg.scoreIncrease}
                      </div>
                      <div className="text-xs text-gray-600">Score Increase</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50">
                      <div className="text-lg font-bold text-purple-600">
                        {pkg.timeframe}
                      </div>
                      <div className="text-xs text-gray-600">Timeframe</div>
                    </div>
                  </div>

                  {/* Features preview */}
                  <div className="space-y-3 mb-6">
                    {pkg.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check size={16} className="text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-sm text-black">
                            {feature.title}
                          </h4>
                          <p className="text-xs text-gray-600 mt-1">
                            {feature.impact}
                          </p>
                        </div>
                      </div>
                    ))}
                    {pkg.features.length > 3 && (
                      <button
                        onClick={() => toggleExpanded(pkg.id)}
                        className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                      >
                        {expandedPackage === pkg.id ? (
                          <>Show Less <ChevronUp className="w-4 h-4 ml-1" /></>
                        ) : (
                          <>Show {pkg.features.length - 3} More Features <ChevronDown className="w-4 h-4 ml-1" /></>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Expanded features */}
                  <AnimatePresence>
                    {expandedPackage === pkg.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mb-6"
                      >
                        <div className="space-y-4 pt-4 border-t border-gray-200">
                          {pkg.features.slice(3).map((feature, idx) => (
                            <div key={idx} className="space-y-2">
                              <div className="flex items-start space-x-3">
                                <Check size={16} className="text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                  <h4 className="font-medium text-sm text-black">
                                    {feature.title}
                                  </h4>
                                  <p className="text-xs text-gray-600 mt-1">
                                    {feature.description}
                                  </p>
                                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 text-xs font-medium mt-2">
                                    {feature.impact}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                          
                          {/* Premium deliverables */}
                          {pkg.premiumDeliverables && (
                            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200">
                              <h5 className="font-medium text-sm text-yellow-800 mb-3">
                                Premium Deliverables:
                              </h5>
                              <ul className="space-y-1">
                                {pkg.premiumDeliverables.map((deliverable, idx) => (
                                  <li key={idx} className="text-xs text-yellow-700 flex items-start">
                                    <Star size={12} className="mt-1 mr-2 flex-shrink-0 fill-yellow-500 text-yellow-500" />
                                    {deliverable}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setSelectedPackage(selectedPackage === pkg.id ? '' : pkg.id)}
                      className={`flex-1 py-3 font-medium tracking-wider uppercase text-sm transition-all duration-300 ${
                        selectedPackage === pkg.id
                          ? 'bg-black text-white'
                          : 'border border-black text-black hover:bg-black hover:text-white'
                      }`}
                    >
                      {selectedPackage === pkg.id ? 'Selected' : 'Select Package'}
                    </button>
                    <Link
                      to="/contact"
                      className="flex-1 bg-gray-900 text-white py-3 text-center font-medium tracking-wider uppercase text-sm hover:bg-gray-800 transition-colors duration-300"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Selection Summary */}
          {selectedPackage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black text-white p-8"
            >
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-playfair font-medium mb-6 text-center">
                  Your Selected Solution
                </h3>
                
                {(() => {
                  const pkg = data.packages.find(p => p.id === selectedPackage)
                  if (!pkg) return null
                  
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <h4 className="text-xl font-medium mb-2">{pkg.name}</h4>
                        <p className="text-gray-300 mb-4">{pkg.transformation}</p>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>Investment:</span>
                            <span className="font-bold">
                              {typeof pkg.price === 'number' 
                                ? `$${pkg.price.toLocaleString()}`
                                : pkg.price
                              }
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Funding Potential:</span>
                            <span className="font-bold text-green-400">
                              ${pkg.fundingPotential.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Expected Timeline:</span>
                            <span className="font-bold text-blue-400">{pkg.timeframe}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <CreditScoreGauge 
                          startScore={580} 
                          endScore={760} 
                          size={160}
                          className="mb-4"
                        />
                        <Link
                          to="/contact"
                          className="inline-flex items-center bg-white text-black px-8 py-4 font-medium tracking-wider uppercase text-sm hover:bg-gray-100 transition-colors duration-300"
                        >
                          Begin Transformation
                          <ArrowRight size={18} className="ml-2" />
                        </Link>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center space-y-8 mb-16"
            >
              <h2 className="text-3xl lg:text-5xl vogue-heading">
                Our Proven
                <span className="italic ml-3">Process</span>
              </h2>
              <div className="luxury-divider"></div>
              <p className="text-lg luxury-text">
                A systematic approach to business transformation, refined through 
                hundreds of successful client engagements.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Strategic Discovery',
                  description: 'Comprehensive analysis of your business structure, goals, and financial landscape',
                  icon: <Target className="w-8 h-8" />,
                  duration: '1-2 Days'
                },
                {
                  step: '02',
                  title: 'Custom Strategy',
                  description: 'Tailored solution design based on your unique requirements and objectives',
                  icon: <Shield className="w-8 h-8" />,
                  duration: '3-5 Days'
                },
                {
                  step: '03',
                  title: 'Implementation',
                  description: 'Expert execution of all recommended solutions and financial optimizations',
                  icon: <Zap className="w-8 h-8" />,
                  duration: '7-30 Days'
                },
                {
                  step: '04',
                  title: 'Optimization',
                  description: 'Ongoing support and refinement to ensure sustained success and growth',
                  icon: <TrendingUp className="w-8 h-8" />,
                  duration: 'Ongoing'
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center space-y-4 relative"
                >
                  <div className="text-4xl font-playfair font-light text-gray-300 mb-4">
                    {step.step}
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="feature-icon mx-auto bg-black text-white"
                  >
                    {step.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-playfair font-medium">
                    {step.title}
                  </h3>
                  
                  <p className="luxury-text text-sm leading-relaxed">
                    {step.description}
                  </p>
                  
                  <div className="inline-flex items-center px-3 py-1 bg-gray-200 text-xs font-medium text-gray-700">
                    <Clock className="w-3 h-3 mr-1" />
                    {step.duration}
                  </div>
                  
                  {/* Connection line */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-16 left-full w-8 h-px bg-gray-300 transform translate-x-4"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Ready to Choose Your
              <span className="italic ml-3">Path to Dominance?</span>
            </h2>
            <div className="w-24 h-px bg-white mx-auto"></div>
            <p className="text-lg font-light leading-relaxed text-gray-300">
              Every moment of hesitation is a moment your competitors gain ground. 
              The time for transformation is now. The question is not whether you can afford 
              to invest in your success, but whether you can afford not to.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center bg-white text-black px-8 py-4 font-medium tracking-wider uppercase text-sm hover:bg-gray-100 transition-colors duration-300"
              >
                Schedule Elite Consultation
                <ArrowRight size={18} className="ml-2" />
              </Link>
              <button className="border border-white text-white px-8 py-4 font-medium tracking-wider uppercase text-sm hover:bg-white hover:text-black transition-colors duration-300">
                Download Package Details
              </button>
            </div>
            
            <p className="text-sm text-gray-400">
              Confidential consultation • Expert guidance • Guaranteed results
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default EnhancedServices
