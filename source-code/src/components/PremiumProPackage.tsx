import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, Shield, Crown, Sliders } from 'lucide-react';

const PremiumProPackage: React.FC = () => {
  const [selectedTradeLineIndex, setSelectedTradeLineIndex] = useState(1); // Default to Growth Trade

  const tradeLineOptions = [
    {
      name: "Growth Trade",
      reportingValue: "$25,000",
      additionalCost: 3000,
      description: "Accelerate your business credit growth"
    },
    {
      name: "Strategic Trade", 
      reportingValue: "$50,000",
      additionalCost: 4000,
      description: "Strategic positioning for major opportunities"
    },
    {
      name: "Elite Trade",
      reportingValue: "$100,000", 
      additionalCost: 5000,
      description: "Ultimate business credit dominance"
    }
  ];

  const basePrice = 4500;
  const selectedTradeLine = tradeLineOptions[selectedTradeLineIndex];
  const totalPrice = basePrice + selectedTradeLine.additionalCost;

  const coreFeatures = [
    "Complete Business Formation & Legal Structure",
    "760+ FICO Score Credit Foundation", 
    "15-30 Years Established Credit History",
    "Velocity Funding Method Integration",
    "Digital Empire Construction (12-Page Website)",
    "4,500 Premium SEO Backlinks",
    "Press Release to 420+ News Outlets",
    "500+ Business Listing Submissions",
    "Professional Logo & Brand Identity",
    "Business Banking & DUNS Setup",
    "Tier 1 & Tier 2 Trade Account Access",
    "Projected Income Loans up to $120,000",
    "0% Interest Cash Loans (12-18 months)",
    "Secondary Personal Guarantor Option",
    "Complete Educational Library",
    "Live Support 7 Days a Week"
  ];

  const handleSliderChange = (value: number) => {
    setSelectedTradeLineIndex(value);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Crown className="w-8 h-8 text-yellow-400 mr-3" />
            <h2 className="text-4xl font-bold text-white">
              Premium Pro for Strategic Dominance
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The ultimate business structure package with customizable trade line selection 
            for maximum strategic positioning and funding potential.
          </p>
        </motion.div>

        {/* Main Package Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-8 md:p-12">
            {/* Price Display */}
            <div className="text-center mb-8">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                ${totalPrice.toLocaleString()}
              </div>
              <div className="text-lg text-gray-600">
                Base Package: ${basePrice.toLocaleString()} + Trade Line: ${selectedTradeLine.additionalCost.toLocaleString()}
              </div>
            </div>

            {/* Trade Line Selector */}
            <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Sliders className="w-5 h-5 mr-2" />
                Select Your Trade Line Level
              </h3>
              
              {/* Custom Slider */}
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="2"
                    value={selectedTradeLineIndex}
                    onChange={(e) => handleSliderChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-black [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:shadow-md"
                    style={{
                      background: `linear-gradient(to right, #000 0%, #000 ${(selectedTradeLineIndex / 2) * 100}%, #d1d5db ${(selectedTradeLineIndex / 2) * 100}%, #d1d5db 100%)`
                    }}
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>Growth</span>
                    <span>Strategic</span>
                    <span>Elite</span>
                  </div>
                </div>
              </div>

              {/* Selected Trade Line Display */}
              <motion.div
                key={selectedTradeLineIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg p-6 border-2 border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xl font-bold text-gray-900">
                    {selectedTradeLine.name}
                  </h4>
                  <span className="text-2xl font-bold text-green-600">
                    +${selectedTradeLine.additionalCost.toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{selectedTradeLine.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Reporting Value: {selectedTradeLine.reportingValue}
                </div>
              </motion.div>
            </div>

            {/* Core Features */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Complete Business Structure Includes:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coreFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-start"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Included Trade Line Highlight */}
            <div className="mb-8 p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl border border-yellow-200">
              <div className="flex items-center mb-3">
                <Shield className="w-6 h-6 text-yellow-600 mr-2" />
                <h4 className="text-xl font-semibold text-gray-900">
                  Included: 100K Base Trade Line
                </h4>
              </div>
              <p className="text-gray-700 text-sm mb-3">
                Your package includes a foundational $100,000 reporting value business trade line, 
                plus your selected additional trade line for maximum impact.
              </p>
              <div className="flex items-center text-sm text-gray-600">
                <Crown className="w-4 h-4 mr-1 text-yellow-600" />
                Permanent business credit enhancement
              </div>
            </div>

            {/* Guarantees */}
            <div className="mb-8 p-6 bg-green-50 rounded-2xl border border-green-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Our Guarantees</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Business formation completed within 7 business days
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Trade lines guaranteed to post to business credit
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  All startup costs covered by Atom Aura
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Access to funding opportunities within 30 days
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-black to-gray-800 text-white py-4 px-8 rounded-2xl text-lg font-semibold hover:from-gray-800 hover:to-black transition-all duration-300 shadow-lg"
            >
              Secure Your Strategic Dominance - ${totalPrice.toLocaleString()}
            </motion.button>

            {/* Payment Info */}
            <p className="text-center text-sm text-gray-500 mt-4">
              50% down payment option available. Contact us for custom payment arrangements.
            </p>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default PremiumProPackage;
