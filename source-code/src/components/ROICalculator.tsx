import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, DollarSign, Percent } from 'lucide-react'

interface Package {
  id: string
  name: string
  price: number
  fundingPotential: number
}

interface ROICalculatorProps {
  packages: Package[]
  className?: string
}

const ROICalculator = ({ packages, className = '' }: ROICalculatorProps) => {
  const [selectedPackage, setSelectedPackage] = useState(packages[0])
  const [businessRevenue, setBusinessRevenue] = useState(250000)
  const [growthRate, setGrowthRate] = useState(25)
  const [timeframe, setTimeframe] = useState(12)
  const [results, setResults] = useState({
    totalInvestment: 0,
    potentialFunding: 0,
    projectedGrowth: 0,
    roi: 0,
    paybackPeriod: 0
  })

  useEffect(() => {
    calculateROI()
  }, [selectedPackage, businessRevenue, growthRate, timeframe])

  const calculateROI = () => {
    const investment = selectedPackage.price
    const funding = selectedPackage.fundingPotential
    const monthlyGrowth = (businessRevenue * (growthRate / 100)) / 12
    const projectedGrowth = monthlyGrowth * timeframe
    const totalReturn = funding + projectedGrowth
    const roi = ((totalReturn - investment) / investment) * 100
    const paybackMonths = investment / monthlyGrowth

    setResults({
      totalInvestment: investment,
      potentialFunding: funding,
      projectedGrowth: projectedGrowth,
      roi: roi,
      paybackPeriod: paybackMonths
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercent = (percent: number) => {
    return `${percent.toFixed(1)}%`
  }

  return (
    <div className={`bg-white p-8 shadow-2xl border border-gray-200 ${className}`}>
      <div className="flex items-center mb-8">
        <Calculator className="w-8 h-8 text-black mr-3" />
        <h3 className="text-2xl font-playfair font-medium">ROI Calculator</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Package
            </label>
            <div className="space-y-2">
              {packages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`w-full p-3 text-left border transition-all duration-300 ${
                    selectedPackage.id === pkg.id
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{pkg.name}</span>
                    <span className="text-sm text-gray-600">
                      {formatCurrency(pkg.price)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Annual Revenue
            </label>
            <div className="relative">
              <DollarSign className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="number"
                value={businessRevenue}
                onChange={(e) => setBusinessRevenue(Number(e.target.value))}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors"
                placeholder="250000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expected Growth Rate
            </label>
            <div className="relative">
              <Percent className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="number"
                value={growthRate}
                onChange={(e) => setGrowthRate(Number(e.target.value))}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors"
                placeholder="25"
                min="0"
                max="100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timeframe (months)
            </label>
            <input
              type="range"
              value={timeframe}
              onChange={(e) => setTimeframe(Number(e.target.value))}
              min="6"
              max="36"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>6 months</span>
              <span className="font-medium">{timeframe} months</span>
              <span>36 months</span>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          <h4 className="text-xl font-playfair font-medium text-black">
            Projected Results
          </h4>

          <div className="grid grid-cols-1 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="data-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Investment</span>
                <span className="text-lg font-bold text-black">
                  {formatCurrency(results.totalInvestment)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="data-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Potential Funding</span>
                <span className="text-lg font-bold text-green-600">
                  {formatCurrency(results.potentialFunding)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="data-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Projected Growth</span>
                <span className="text-lg font-bold text-blue-600">
                  {formatCurrency(results.projectedGrowth)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="data-card border-2 border-black"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <TrendingUp className="w-5 h-5 text-black mr-2" />
                  <span className="text-sm font-medium text-black">Total ROI</span>
                </div>
                <span className="text-2xl font-bold text-black">
                  {formatPercent(results.roi)}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="data-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Payback Period</span>
                <span className="text-lg font-bold text-gray-800">
                  {results.paybackPeriod.toFixed(1)} months
                </span>
              </div>
            </motion.div>
          </div>

          {/* Visual ROI Indicator */}
          <div className="mt-6">
            <div className="text-sm text-gray-600 mb-2">ROI Visualization</div>
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(results.roi / 10, 100)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full"
              />
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {results.roi > 1000 ? 'Exceptional ROI' : results.roi > 500 ? 'Excellent ROI' : 'Good ROI'}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="mt-8 p-6 bg-black text-white text-center"
      >
        <p className="text-lg font-medium mb-4">
          Ready to achieve {formatPercent(results.roi)} ROI?
        </p>
        <button className="bg-white text-black px-8 py-3 font-medium tracking-wider uppercase text-sm hover:bg-gray-100 transition-colors duration-300">
          Schedule Consultation
        </button>
      </motion.div>
    </div>
  )
}

export default ROICalculator
