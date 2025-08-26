import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  ArrowRight, 
  Star, 
  Check, 
  TrendingUp, 
  Shield, 
  Zap, 
  Target,
  Crown,
  Sparkles
} from 'lucide-react'
import AnimatedCounter from '../components/AnimatedCounter'
import CreditScoreGauge from '../components/CreditScoreGauge'
import ROICalculator from '../components/ROICalculator'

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
  mission: string
  stats: {
    businessesElevated: number
    fundingSecured: number
    satisfactionRate: number
    averageScoreIncrease: number
    averageFundingAmount: number
    timeToResults: number
  }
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
    features: Array<{
      title: string
      description: string
      icon: string
      impact: string
    }>
  }>
  testimonials: Array<{
    name: string
    title: string
    quote: string
    score: string
    funding: string
  }>
}

const EnhancedLanding = () => {
  const [data, setData] = useState<PackageData | null>(null)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.3 })
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.3 })
  const { ref: packagesRef, inView: packagesInView } = useInView({ threshold: 0.2 })

  useEffect(() => {
    fetch('/data/expanded-packages.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error)
  }, [])

  useEffect(() => {
    if (data?.testimonials && data.testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % data.testimonials.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [data?.testimonials])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="flex items-center space-x-4">
          <div className="animate-spin w-8 h-8 border-2 border-black border-t-transparent rounded-full"></div>
          <span className="font-inter text-gray-600">Loading premium experience...</span>
        </div>
      </div>
    )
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
    <div className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 via-white to-gray-50 relative">
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
        <div className="container-padding relative">
          <motion.div
            ref={heroRef}
            variants={containerVariants}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="space-y-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium tracking-wider uppercase"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  The Apex of Business Consulting
                </motion.div>
                
                <h1 className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight">
                  <span className="holographic-text">The Unfair</span>
                  <br />
                  <span className="italic">Advantage</span>
                  <br />
                  Your Business
                  <br />
                  <span className="holographic-text">Deserves</span>
                </h1>
                
                <div className="luxury-divider"></div>
                
                <p className="text-xl lg:text-2xl luxury-text max-w-lg leading-relaxed">
                  {data.philosophy}
                </p>
                
                <motion.p
                  variants={itemVariants}
                  className="text-lg font-medium text-black italic"
                >
                  {data.mission}
                </motion.p>
              </motion.div>
              
              <motion.div 
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link 
                  to="/contact" 
                  className="cta-button futuristic-button text-lg px-12 py-5"
                >
                  <span className="relative z-10 flex items-center">
                    Schedule Elite Consultation
                    <ArrowRight size={20} className="ml-3" />
                  </span>
                </Link>
                <Link to="/services" className="secondary-button text-lg px-12 py-5">
                  Explore Packages
                </Link>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                className="flex items-center space-x-8 pt-8"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1 + 1, duration: 0.3 }}
                      >
                        <Star size={16} className="fill-black text-black" />
                      </motion.div>
                    ))}
                  </div>
                  <span className="font-inter text-sm text-gray-600">Industry Leaders Trust Us</span>
                </div>
              </motion.div>
            </div>

            <motion.div 
              variants={itemVariants}
              className="relative"
            >
              <div className="aspect-square bg-black relative overflow-hidden glass-effect">
                <motion.img 
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.9 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  src="/images/business-leader.jpg" 
                  alt="Business Excellence" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-8 left-8 text-white"
                >
                  <p className="font-playfair text-lg italic leading-relaxed">
                    "Success is not a matter of chance,
                    <br />
                    but of design."
                  </p>
                  <div className="mt-4 w-16 h-px bg-white opacity-50"></div>
                </motion.div>
                
                {/* Floating stats overlay */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                  className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm p-4 text-center"
                >
                  <div className="text-2xl font-bold text-black">
                    <AnimatedCounter end={data.stats.satisfactionRate} suffix="%" />
                  </div>
                  <div className="text-xs text-gray-600 uppercase tracking-wider">
                    Success Rate
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Stats Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <motion.div
            ref={statsRef}
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                number: data.stats.businessesElevated,
                suffix: '+',
                label: 'Businesses Elevated',
                icon: <Crown className="w-8 h-8" />
              },
              {
                number: data.stats.fundingSecured / 1000000,
                prefix: '$',
                suffix: 'M+',
                label: 'Funding Secured',
                icon: <TrendingUp className="w-8 h-8" />
              },
              {
                number: data.stats.averageScoreIncrease,
                suffix: '+',
                label: 'Avg Score Increase',
                icon: <Target className="w-8 h-8" />
              },
              {
                number: data.stats.timeToResults,
                suffix: ' Days',
                label: 'Average Results',
                icon: <Zap className="w-8 h-8" />
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center space-y-4 group"
              >
                <motion.div
                  className="text-white group-hover:text-gray-300 transition-colors duration-300 mx-auto w-fit"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {stat.icon}
                </motion.div>
                <div className="metric-number text-white">
                  <AnimatedCounter
                    end={stat.number}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.prefix === '$' ? 1 : 0}
                  />
                </div>
                <p className="font-inter text-gray-300 uppercase tracking-wider text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Credit Score Transformation Showcase */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-padding">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-8 mb-16"
            >
              <h2 className="text-3xl lg:text-5xl vogue-heading">
                Witness The
                <span className="italic ml-3">Transformation</span>
              </h2>
              <div className="luxury-divider"></div>
              <p className="text-lg luxury-text max-w-2xl mx-auto">
                See the dramatic credit score improvements our clients achieve through our proven methodologies.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-center"
              >
                <h3 className="text-xl font-playfair font-medium mb-4">Before</h3>
                <CreditScoreGauge startScore={580} endScore={580} />
                <p className="text-sm text-gray-600 mt-4">
                  Limited funding options, high interest rates
                </p>
              </motion.div>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-center relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 blur-lg opacity-30 transform scale-110"></div>
                <div className="relative">
                  <ArrowRight className="w-12 h-12 mx-auto mb-4 text-black animate-pulse" />
                  <p className="font-playfair text-lg italic">
                    "The Atom Aura Effect"
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    30-45 days average transformation
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-center"
              >
                <h3 className="text-xl font-playfair font-medium mb-4">After</h3>
                <CreditScoreGauge startScore={580} endScore={760} />
                <p className="text-sm text-gray-600 mt-4">
                  Premium funding access, exceptional rates
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Package Showcase */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <motion.div
            ref={packagesRef}
            initial="hidden"
            animate={packagesInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="text-center space-y-8 mb-16">
              <h2 className="text-3xl lg:text-5xl vogue-heading">
                Our Signature
                <span className="italic ml-3">Arsenal</span>
              </h2>
              <div className="luxury-divider"></div>
              <p className="text-lg luxury-text max-w-2xl mx-auto">
                Four meticulously crafted pathways to unparalleled business success, 
                each designed to be overwhelmingly valuable and potent in impact.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
              {data.packages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className={`package-card p-8 relative ${
                    index === 1 ? 'border-2 border-black shadow-2xl' : ''
                  }`}
                >
                  {index === 1 && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    >
                      <div className="bg-black text-white px-4 py-2 text-xs font-inter font-medium tracking-wider uppercase shimmer-effect">
                        Most Popular
                      </div>
                    </motion.div>
                  )}
                  
                  <div className="space-y-6">
                    <div className="text-center space-y-4">
                      <div className="feature-icon mx-auto">
                        {index === 0 && <Shield className="w-8 h-8" />}
                        {index === 1 && <Crown className="w-8 h-8" />}
                        {index === 2 && <Target className="w-8 h-8" />}
                        {index === 3 && <Sparkles className="w-8 h-8" />}
                      </div>
                      
                      <h3 className="text-xl lg:text-2xl font-playfair font-medium">
                        {pkg.name}
                      </h3>
                      
                      <div className="text-3xl lg:text-4xl font-playfair font-light">
                        {typeof pkg.price === 'number' 
                          ? `$${pkg.price.toLocaleString()}`
                          : pkg.price
                        }
                      </div>
                      
                      <p className="text-sm font-inter text-gray-600 uppercase tracking-wider">
                        {pkg.subtitle}
                      </p>
                    </div>

                    <div className="luxury-divider"></div>

                    <p className="luxury-text text-center leading-relaxed text-sm">
                      {pkg.tagline}
                    </p>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Funding Potential:</span>
                        <span className="font-medium">
                          ${pkg.fundingPotential.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Score Increase:</span>
                        <span className="font-medium">{pkg.scoreIncrease}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Timeframe:</span>
                        <span className="font-medium">{pkg.timeframe}</span>
                      </div>
                    </div>

                    <Link 
                      to="/services"
                      className="block text-center w-full py-3 border border-black text-black 
                               font-medium tracking-wider uppercase text-sm transition-all 
                               duration-500 hover:bg-black hover:text-white group"
                    >
                      <span className="group-hover:scale-105 transition-transform duration-300 inline-block">
                        Explore Details
                      </span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <ROICalculator 
              packages={data.packages.filter(p => typeof p.price === 'number').map(p => ({
                id: p.id,
                name: p.name,
                price: p.price as number,
                fundingPotential: p.fundingPotential
              }))}
              className="max-w-6xl mx-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl vogue-heading text-white mb-16"
            >
              Success
              <span className="italic ml-3">Stories</span>
            </motion.h2>

            <div className="relative">
              {data.testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: index === currentTestimonial ? 1 : 0,
                    scale: index === currentTestimonial ? 1 : 0.8
                  }}
                  transition={{ duration: 0.5 }}
                  className={`${index === currentTestimonial ? 'block' : 'absolute inset-0 pointer-events-none'}`}
                >
                  <div className="space-y-8">
                    <blockquote className="text-xl lg:text-2xl font-light italic leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="flex items-center justify-center space-x-8">
                      <div className="text-center">
                        <div className="text-lg font-medium">{testimonial.name}</div>
                        <div className="text-sm text-gray-400">{testimonial.title}</div>
                      </div>
                      
                      <div className="w-px h-12 bg-gray-600"></div>
                      
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{testimonial.score}</div>
                        <div className="text-sm text-gray-400">Final Score</div>
                      </div>
                      
                      <div className="w-px h-12 bg-gray-600"></div>
                      
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">{testimonial.funding}</div>
                        <div className="text-sm text-gray-400">Funding Secured</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Testimonial indicators */}
              <div className="flex justify-center space-x-2 mt-8">
                {data.testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? 'bg-white' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Ready to Claim Your
              <span className="italic ml-3">Unfair Advantage?</span>
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg luxury-text">
              Join the elite circle of business leaders who refuse to accept mediocrity. 
              Schedule your confidential consultation and discover the strategic weapon 
              your enterprise has been waiting for.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact" 
                className="cta-button futuristic-button text-lg px-12 py-6 inline-flex items-center"
              >
                <span className="relative z-10 flex items-center">
                  Begin Your Transformation
                  <ArrowRight size={20} className="ml-3" />
                </span>
              </Link>
            </motion.div>
            
            <p className="text-sm text-gray-600">
              Confidential consultation • No obligation • Results guaranteed
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default EnhancedLanding
