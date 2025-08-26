import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ArrowRight,
  Shield,
  Star,
  Check,
  ChevronRight,
  Sparkles,
  Award,
  Users,
  MessageCircle
} from 'lucide-react'

const EnhancedContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    revenue: '',
    message: '',
    preferredPackage: '',
    urgency: 'normal'
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const totalSteps = 3

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}
    
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Valid email is required'
      }
    }
    
    if (step === 2) {
      if (!formData.company.trim()) newErrors.company = 'Company name is required'
      if (!formData.preferredPackage) newErrors.preferredPackage = 'Please select a package'
    }
    
    if (step === 3) {
      if (!formData.message.trim()) newErrors.message = 'Message is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(3)) return
    
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setSubmitted(true)
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
    
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors(prev => ({
        ...prev,
        [e.target.name]: ''
      }))
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 to-gray-900/90"></div>
          <motion.div
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              repeatType: 'reverse' 
            }}
            className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-800"
            style={{ backgroundSize: '400% 400%' }}
          />
        </div>
        
        <div className="container-padding relative">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium tracking-wider uppercase"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Elite Consultation Portal
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight"
            >
              Begin Your
              <br />
              <span className="italic holographic-text">Transformation</span>
            </motion.h1>
            
            <motion.div variants={itemVariants} className="w-24 h-px bg-white mx-auto"></motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl lg:text-2xl font-inter font-light leading-relaxed text-gray-300 max-w-3xl mx-auto"
            >
              Schedule your confidential consultation with our elite team. We'll analyze your business, 
              identify opportunities, and craft a bespoke strategy for unprecedented success.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex items-center justify-center space-x-8"
            >
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm">Confidential</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-blue-400" />
                <span className="text-sm">Expert Guidance</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-sm">Guaranteed Results</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <motion.div
            animate={{ 
              y: [-20, 20, -20],
              rotate: [0, 360, 0]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-32 h-32 border border-white/30 rounded-full"
          />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <motion.div
            animate={{ 
              y: [20, -20, 20],
              rotate: [360, 0, 360]
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-24 h-24 border border-white/30 rounded-full"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl vogue-heading">
                  Connect With
                  <span className="italic ml-3">Excellence</span>
                </h2>
                <div className="luxury-divider"></div>
                <p className="luxury-text text-lg leading-relaxed">
                  Our team of elite consultants is standing by to discuss your unique challenges 
                  and opportunities. Every conversation is confidential, strategic, and designed 
                  to unlock your business's hidden potential.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    icon: <Phone className="w-6 h-6" />,
                    title: 'Elite Hotline',
                    content: '(888) 884-6265',
                    subtitle: 'Mon-Fri 9AM-6PM PST',
                    action: 'tel:(888) 884-6265'
                  },
                  {
                    icon: <Mail className="w-6 h-6" />,
                    title: 'Strategic Communications',
                    content: 'support@atom-aura.com',
                    subtitle: 'Response within 2 hours',
                    action: 'mailto:support@atom-aura.com'
                  },
                  {
                    icon: <MapPin className="w-6 h-6" />,
                    title: 'Command Center',
                    content: '18850 N 56th St, Phoenix, AZ 85050',
                    subtitle: 'By appointment only',
                    action: null
                  },
                  {
                    icon: <Clock className="w-6 h-6" />,
                    title: 'Operational Hours',
                    content: 'Monday - Friday: 9:00 AM - 6:00 PM',
                    subtitle: 'Saturday: By appointment • Sunday: Strategic planning',
                    action: null
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="flex items-start space-x-4 group"
                  >
                    <div className="bg-black p-4 transition-all duration-300 group-hover:bg-gray-800 group-hover:scale-110">
                      <div className="text-white">
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-playfair font-medium text-lg mb-2">{item.title}</h3>
                      {item.action ? (
                        <a 
                          href={item.action}
                          className="luxury-text hover:text-black transition-colors duration-300 block mb-1"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <div className="luxury-text mb-1">{item.content}</div>
                      )}
                      <p className="text-sm text-gray-500">{item.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="bg-gray-50 p-6 space-y-4"
              >
                <h4 className="font-playfair font-medium text-lg mb-4">Why Elite Leaders Choose Us</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: <Users className="w-5 h-5" />, text: '500+ Businesses Elevated' },
                    { icon: <Award className="w-5 h-5" />, text: '98% Success Rate' },
                    { icon: <Shield className="w-5 h-5" />, text: 'Confidential Process' },
                    { icon: <Star className="w-5 h-5" />, text: 'Industry Recognition' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="text-black">{item.icon}</div>
                      <span className="text-sm font-medium text-gray-700">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Enhanced Multi-Step Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-effect p-8 lg:p-12"
            >
              {!submitted ? (
                <>
                  {/* Progress indicator */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-playfair font-medium">
                        Elite Consultation Request
                      </h3>
                      <span className="text-sm text-gray-600">
                        Step {currentStep} of {totalSteps}
                      </span>
                    </div>
                    
                    <div className="flex space-x-2">
                      {Array.from({ length: totalSteps }, (_, i) => (
                        <div
                          key={i}
                          className={`flex-1 h-2 transition-all duration-300 ${
                            i + 1 <= currentStep 
                              ? 'bg-black' 
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <AnimatePresence mode="wait">
                      {/* Step 1: Personal Information */}
                      {currentStep === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          <div className="space-y-4">
                            <h4 className="text-lg font-medium text-gray-900">Personal Details</h4>
                            <p className="text-sm text-gray-600">
                              Let us know how to address you during our consultation.
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="name" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                                Full Name *
                              </label>
                              <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border focus:outline-none transition-colors duration-300 ${
                                  errors.name 
                                    ? 'border-red-500 focus:border-red-500' 
                                    : 'border-gray-300 focus:border-black'
                                }`}
                                placeholder="John Doe"
                              />
                              {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                              )}
                            </div>

                            <div>
                              <label htmlFor="email" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border focus:outline-none transition-colors duration-300 ${
                                  errors.email 
                                    ? 'border-red-500 focus:border-red-500' 
                                    : 'border-gray-300 focus:border-black'
                                }`}
                                placeholder="john@company.com"
                              />
                              {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                              placeholder="(555) 123-4567"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                              For urgent matters and consultation scheduling
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 2: Business Information */}
                      {currentStep === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          <div className="space-y-4">
                            <h4 className="text-lg font-medium text-gray-900">Business Profile</h4>
                            <p className="text-sm text-gray-600">
                              Help us understand your business landscape and objectives.
                            </p>
                          </div>

                          <div>
                            <label htmlFor="company" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Company Name *
                            </label>
                            <input
                              type="text"
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border focus:outline-none transition-colors duration-300 ${
                                errors.company 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 focus:border-black'
                              }`}
                              placeholder="Your Company LLC"
                            />
                            {errors.company && (
                              <p className="mt-1 text-sm text-red-600">{errors.company}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="revenue" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Annual Revenue Range
                            </label>
                            <select
                              id="revenue"
                              name="revenue"
                              value={formData.revenue}
                              onChange={handleChange}
                              className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                            >
                              <option value="">Select revenue range...</option>
                              <option value="under-100k">Under $100K</option>
                              <option value="100k-500k">$100K - $500K</option>
                              <option value="500k-1m">$500K - $1M</option>
                              <option value="1m-5m">$1M - $5M</option>
                              <option value="5m-plus">$5M+</option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor="preferredPackage" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Preferred Package *
                            </label>
                            <select
                              id="preferredPackage"
                              name="preferredPackage"
                              value={formData.preferredPackage}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border focus:outline-none transition-colors duration-300 ${
                                errors.preferredPackage 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 focus:border-black'
                              }`}
                            >
                              <option value="">Select your ideal package...</option>
                              <option value="professional">The Professional - $4,000</option>
                              <option value="premium-pro">The Premium Pro - $5,000</option>
                              <option value="business-buildout">The Business Build-Out - $5,000</option>
                              <option value="rental-legacy">The Rental Legacy - TBD</option>
                              <option value="custom">Custom Strategic Solution</option>
                            </select>
                            {errors.preferredPackage && (
                              <p className="mt-1 text-sm text-red-600">{errors.preferredPackage}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="urgency" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Timeline Urgency
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {[
                                { value: 'normal', label: 'Standard', desc: '30-60 days' },
                                { value: 'urgent', label: 'Urgent', desc: '7-30 days' },
                                { value: 'critical', label: 'Critical', desc: 'ASAP' }
                              ].map((option) => (
                                <label
                                  key={option.value}
                                  className={`flex flex-col p-3 border cursor-pointer transition-all duration-300 ${
                                    formData.urgency === option.value
                                      ? 'border-black bg-gray-50'
                                      : 'border-gray-300 hover:border-gray-400'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="urgency"
                                    value={option.value}
                                    checked={formData.urgency === option.value}
                                    onChange={handleChange}
                                    className="sr-only"
                                  />
                                  <span className="font-medium text-sm">{option.label}</span>
                                  <span className="text-xs text-gray-600">{option.desc}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 3: Message & Confirmation */}
                      {currentStep === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          <div className="space-y-4">
                            <h4 className="text-lg font-medium text-gray-900">Strategic Briefing</h4>
                            <p className="text-sm text-gray-600">
                              Share your specific challenges, goals, and any additional context.
                            </p>
                          </div>

                          <div>
                            <label htmlFor="message" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                              Detailed Message *
                            </label>
                            <textarea
                              id="message"
                              name="message"
                              rows={6}
                              value={formData.message}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 border focus:outline-none transition-colors duration-300 resize-none ${
                                errors.message 
                                  ? 'border-red-500 focus:border-red-500' 
                                  : 'border-gray-300 focus:border-black'
                              }`}
                              placeholder="Describe your business challenges, goals, and what you hope to achieve through our partnership. The more detail you provide, the better we can prepare for our consultation."
                            />
                            {errors.message && (
                              <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                            )}
                            <p className="mt-1 text-xs text-gray-500">
                              All information shared is strictly confidential
                            </p>
                          </div>

                          {/* Summary */}
                          <div className="bg-gray-50 p-6 space-y-4">
                            <h5 className="font-medium text-gray-900">Consultation Summary</h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Contact:</span>
                                <div className="font-medium">{formData.name}</div>
                                <div className="text-gray-600">{formData.email}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Company:</span>
                                <div className="font-medium">{formData.company}</div>
                                <div className="text-gray-600">{formData.revenue && `Revenue: ${formData.revenue}`}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Package Interest:</span>
                                <div className="font-medium">{formData.preferredPackage || 'Not specified'}</div>
                              </div>
                              <div>
                                <span className="text-gray-600">Timeline:</span>
                                <div className="font-medium capitalize">{formData.urgency}</div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation buttons */}
                    <div className="flex justify-between pt-6">
                      <button
                        type="button"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className={`px-6 py-3 font-medium text-sm transition-all duration-300 ${
                          currentStep === 1
                            ? 'text-gray-400 cursor-not-allowed'
                            : 'text-gray-700 hover:text-black'
                        }`}
                      >
                        Previous
                      </button>

                      {currentStep < totalSteps ? (
                        <button
                          type="button"
                          onClick={nextStep}
                          className="px-8 py-3 bg-black text-white font-medium text-sm uppercase tracking-wider hover:bg-gray-900 transition-colors duration-300 flex items-center"
                        >
                          Next Step
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-8 py-3 bg-black text-white font-medium text-sm uppercase tracking-wider hover:bg-gray-900 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Request
                              <ArrowRight size={16} className="ml-2" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-playfair font-medium">Request Submitted!</h3>
                  <p className="luxury-text max-w-md mx-auto">
                    Thank you for your interest in partnering with Atom Aura LLC. 
                    Our elite consultation team will review your request and contact you within 2 hours.
                  </p>
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-900">What happens next:</p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center justify-center space-x-2">
                        <MessageCircle className="w-4 h-4" />
                        <span>Initial consultation call scheduled</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <Shield className="w-4 h-4" />
                        <span>Confidential business analysis</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <Award className="w-4 h-4" />
                        <span>Custom strategy presentation</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setCurrentStep(1)
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        revenue: '',
                        message: '',
                        preferredPackage: '',
                        urgency: 'normal'
                      })
                    }}
                    className="secondary-button"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendly Integration Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center space-y-8 mb-12"
          >
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Schedule Your
              <span className="italic ml-3">Elite Consultation</span>
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg luxury-text">
              Book a confidential, one-on-one consultation with our senior strategists. 
              We'll conduct a comprehensive business analysis and present a custom roadmap 
              to extraordinary success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white shadow-2xl border border-gray-200 p-8 lg:p-12"
          >
            <div className="aspect-[4/3] w-full bg-gray-50 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-playfair font-medium">Calendly Integration</h3>
                <p className="text-gray-600 max-w-md">
                  In a production environment, this would display the embedded Calendly widget 
                  for scheduling consultations.
                </p>
                <a
                  href="https://calendly.com/atom-aura-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center cta-button"
                >
                  Open Scheduling Portal
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-center"
          >
            <p className="luxury-text text-sm">
              Prefer immediate assistance? Call our elite hotline at{' '}
              <a href="tel:(888) 884-6265" className="text-black font-medium hover:underline">
                (888) 884-6265
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default EnhancedContact
