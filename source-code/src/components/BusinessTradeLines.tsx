import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Shield, Clock } from 'lucide-react';

const BusinessTradeLines: React.FC = () => {
  const tradeLines = [
    {
      name: "Growth Trade", 
      reportingValue: "$25,000",
      price: "$3,000",
      level: "growth",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      name: "Strategic Trade",
      reportingValue: "$50,000", 
      price: "$4,000",
      level: "strategic",
      icon: <Shield className="w-6 h-6" />
    },
    {
      name: "Elite Trade",
      reportingValue: "$100,000",
      price: "$5,000", 
      level: "elite",
      icon: <Clock className="w-6 h-6" />
    }
  ];

  const features = [
    "This Business Financial Tradeline will stay on your company for good!",
    "Payment made by the 10th will have your trade line data posted by the 11th", 
    "Posting Timeframe: Business tradelines post between the 25th and 30th (same month)",
    "We guarantee our Business Tradelines lines EVERY TIME!"
  ];

  const requiredData = [
    "Business Name",
    "Business Address", 
    "Business Email",
    "Business Phone",
    "Corporate ID Number (Found on Articles of Incorporation)",
    "Business EIN",
    "Date Business Filed"
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Business Trade Lines
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strengthen your business credit profile with our guaranteed business tradelines. 
            Choose the reporting value that matches your growth strategy.
          </p>
        </motion.div>

        {/* Trade Lines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {tradeLines.map((tradeLine, index) => (
            <motion.div
              key={tradeLine.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-gray-300 transition-all duration-300 overflow-hidden group"
            >
              <div className="p-8">
                {/* Icon & Level */}
                <div className="flex items-center justify-between mb-6">
                  <div className="text-gray-900 group-hover:text-black transition-colors">
                    {tradeLine.icon}
                  </div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    tradeLine.level === 'starter' ? 'bg-blue-100 text-blue-800' :
                    tradeLine.level === 'growth' ? 'bg-green-100 text-green-800' :
                    tradeLine.level === 'strategic' ? 'bg-purple-100 text-purple-800' :
                    'bg-black text-white'
                  }`}>
                    {tradeLine.level.toUpperCase()}
                  </span>
                </div>

                {/* Name & Reporting Value */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {tradeLine.name}
                </h3>
                <p className="text-lg text-gray-600 mb-1">
                  Reporting Value: <span className="font-semibold text-gray-900">{tradeLine.reportingValue}</span>
                </p>
                
                {/* Price */}
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-900">{tradeLine.price}</span>
                  <span className="text-gray-600 ml-2">One Time</span>
                </div>

                {/* Subtitle */}
                <p className="text-sm text-gray-600 mb-6">
                  Business Tradeline For Sale<br/>
                  Financial Business Tradeline
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
                >
                  BUY NOW
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Required Data Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl font-bold mb-6">
            Required Data Needed for Successful Business Trade Line Posting
          </h3>
          <p className="text-gray-300 mb-8">
            Please provide the following details to ensure successful posting to your business credit profile:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {requiredData.map((item, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                <span className="text-gray-200">{item}</span>
              </div>
            ))}
          </div>

          {/* Submission Instructions */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h4 className="text-lg font-semibold mb-3 text-white">Submission Instructions</h4>
            <p className="text-gray-300 text-sm">
              Copy and paste the text above with the business details requested above and put it in an email to us at: 
              <span className="font-semibold text-white"> support@legalnewcreditfile.com</span>
            </p>
          </div>

          {/* Note for Existing Clients */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-3 text-white">Note for Existing Clients</h4>
            <p className="text-gray-300 text-sm">
              If you established your business through our services, we still request that you complete this information in full. 
              While we will verify these details against your existing business file, providing this information ensures you have 
              access to and knowledge of your essential business documentation for future management purposes.
            </p>
          </div>

          <p className="text-gray-300 text-center mt-8">
            We appreciate your cooperation and look forward to assisting you with your business trade lines.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessTradeLines;
