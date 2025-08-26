import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    preferredPackage: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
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
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-4xl lg:text-6xl xl:text-7xl vogue-heading leading-tight">
              Let's Begin Your
              <br />
              <span className="italic">Transformation</span>
            </h1>
            <div className="w-24 h-px bg-white mx-auto"></div>
            <p className="text-xl lg:text-2xl font-inter font-light leading-relaxed text-gray-300">
              Schedule your confidential consultation and discover how we can elevate 
              your enterprise to new heights of success.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl vogue-heading">
                  Get in
                  <span className="italic ml-3">Touch</span>
                </h2>
                <div className="luxury-divider"></div>
                <p className="luxury-text text-lg leading-relaxed">
                  Ready to transform your business? Our team of experts is standing by to 
                  discuss your unique needs and craft a bespoke solution that drives results.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-black p-3 rounded">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-playfair font-medium text-lg mb-2">Phone</h3>
                    <a 
                      href="tel:(888) 884-6265"
                      className="luxury-text hover:text-black transition-colors duration-300"
                    >
                      (888) 884-6265
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri 9AM-6PM PST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-black p-3 rounded">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-playfair font-medium text-lg mb-2">Email</h3>
                    <a 
                      href="mailto:support@atom-aura.com"
                      className="luxury-text hover:text-black transition-colors duration-300"
                    >
                      support@atom-aura.com
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-black p-3 rounded">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-playfair font-medium text-lg mb-2">Office</h3>
                    <address className="luxury-text not-italic">
                      18850 N 56th St<br />
                      Phoenix, AZ 85050
                    </address>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-black p-3 rounded">
                    <Clock className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-playfair font-medium text-lg mb-2">Hours</h3>
                    <div className="luxury-text space-y-1">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: By appointment only</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 lg:p-12">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-playfair font-medium">
                      Send us a Message
                    </h3>
                    <p className="luxury-text">
                      Fill out the form below and we'll get back to you within 24 hours.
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
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                        placeholder="Your Company LLC"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="preferredPackage" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                      Preferred Package
                    </label>
                    <select
                      id="preferredPackage"
                      name="preferredPackage"
                      value={formData.preferredPackage}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select a package...</option>
                      <option value="professional">The Professional - $4,000</option>
                      <option value="premium-pro">The Premium Pro - $5,000</option>
                      <option value="business-buildout">The Business Build-Out - $5,000</option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-inter font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your business and how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cta-button justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight size={18} className="ml-2" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-6 py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-playfair font-medium">Message Sent!</h3>
                  <p className="luxury-text">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        message: '',
                        preferredPackage: ''
                      })
                    }}
                    className="secondary-button"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Calendly Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto text-center space-y-8 mb-12">
            <h2 className="text-3xl lg:text-5xl vogue-heading">
              Schedule Your
              <span className="italic ml-3">Consultation</span>
            </h2>
            <div className="luxury-divider"></div>
            <p className="text-lg luxury-text">
              Book a confidential consultation with our team. We'll discuss your business goals 
              and create a custom strategy to achieve extraordinary results.
            </p>
          </div>

          <div className="bg-white p-8 lg:p-12 shadow-lg">
            <div className="aspect-[4/3] w-full">
              <iframe 
                src="https://calendly.com/atom-aura-consultation"
                width="100%" 
                height="100%"
                frameBorder="0"
                title="Schedule Consultation"
                className="rounded"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="luxury-text text-sm">
              Prefer to call? Reach us directly at{' '}
              <a href="tel:(888) 884-6265" className="text-black font-medium hover:underline">
                (888) 884-6265
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl lg:text-4xl vogue-heading">
                Frequently Asked
                <span className="italic ml-3">Questions</span>
              </h2>
              <div className="luxury-divider"></div>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "How long does the consultation process take?",
                  answer: "Our initial consultation typically takes 60-90 minutes. This allows us to thoroughly understand your business, goals, and challenges to recommend the most appropriate solution."
                },
                {
                  question: "What makes Atom Aura different from other consulting firms?",
                  answer: "We focus on minimalist luxury and bespoke solutions. Rather than one-size-fits-all approaches, we craft personalized strategies that align with your specific industry, goals, and business model."
                },
                {
                  question: "Do you work with businesses outside of the United States?",
                  answer: "Currently, we specialize in serving US-based businesses to ensure we can provide the most accurate and effective regulatory and strategic guidance."
                },
                {
                  question: "What is included in ongoing support?",
                  answer: "All our packages include ongoing support during the implementation phase. This includes regular check-ins, strategy adjustments, and access to our team for questions and guidance."
                }
              ].map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className="font-playfair font-medium text-lg mb-3">
                    {faq.question}
                  </h3>
                  <p className="luxury-text">
                    {faq.answer}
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

export default Contact
