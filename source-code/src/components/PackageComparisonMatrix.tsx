import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Star, ChevronDown, ChevronUp, Filter, Search } from 'lucide-react'

interface Package {
  id: string
  name: string
  subtitle: string
  price: number
  scoreTarget: string
  creditHistory: string
  fundingPotential: number
  categories: Record<string, {
    title: string
    features: Array<{
      title: string
      items: string[]
    }>
  }>
}

interface PackageComparisonMatrixProps {
  packages: Package[]
  selectedPackages: string[]
  onPackageToggle: (packageId: string) => void
  className?: string
}

const PackageComparisonMatrix = ({ 
  packages, 
  selectedPackages, 
  onPackageToggle,
  className = '' 
}: PackageComparisonMatrixProps) => {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const selectedPackageData = packages.filter(pkg => selectedPackages.includes(pkg.id))

  // Get all unique features across selected packages
  const getAllFeatures = () => {
    const allFeatures: Array<{
      categoryId: string
      categoryTitle: string
      featureTitle: string
      featureItems: string[]
    }> = []

    selectedPackageData.forEach(pkg => {
      Object.entries(pkg.categories).forEach(([categoryId, category]) => {
        category.features.forEach(feature => {
          // Check if this feature already exists
          const existingFeature = allFeatures.find(
            f => f.categoryId === categoryId && f.featureTitle === feature.title
          )
          
          if (!existingFeature) {
            allFeatures.push({
              categoryId,
              categoryTitle: category.title,
              featureTitle: feature.title,
              featureItems: feature.items
            })
          } else {
            // Merge items if feature exists
            feature.items.forEach(item => {
              if (!existingFeature.featureItems.includes(item)) {
                existingFeature.featureItems.push(item)
              }
            })
          }
        })
      })
    })

    return allFeatures
  }

  // Check if a package has a specific feature
  const hasFeature = (packageId: string, categoryId: string, featureTitle: string, item: string) => {
    const pkg = packages.find(p => p.id === packageId)
    if (!pkg || !pkg.categories[categoryId]) return false
    
    const category = pkg.categories[categoryId]
    const feature = category.features.find(f => f.title === featureTitle)
    
    return feature ? feature.items.includes(item) : false
  }

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }))
  }

  const allFeatures = getAllFeatures()
  
  // Filter features based on category and search term
  const filteredFeatures = allFeatures.filter(feature => {
    const matchesCategory = categoryFilter === 'all' || feature.categoryId === categoryFilter
    const matchesSearch = searchTerm === '' || 
      feature.featureTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feature.featureItems.some(item => item.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesCategory && matchesSearch
  })

  // Group features by category
  const groupedFeatures = filteredFeatures.reduce((acc, feature) => {
    if (!acc[feature.categoryId]) {
      acc[feature.categoryId] = {
        title: feature.categoryTitle,
        features: []
      }
    }
    acc[feature.categoryId].features.push(feature)
    return acc
  }, {} as Record<string, { title: string; features: typeof filteredFeatures }>)

  const uniqueCategories = Array.from(new Set(allFeatures.map(f => ({ id: f.categoryId, title: f.categoryTitle }))))

  if (selectedPackageData.length === 0) {
    return (
      <div className={`text-center p-12 border-2 border-dashed border-gray-300 ${className}`}>
        <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-medium text-gray-600 mb-2">Select Packages to Compare</h3>
        <p className="text-gray-500">Choose 2-4 packages to see a detailed feature comparison</p>
      </div>
    )
  }

  return (
    <div className={`bg-white border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h3 className="text-2xl font-playfair font-medium">Package Comparison Matrix</h3>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 text-sm focus:border-black focus:outline-none"
            >
              <option value="all">All Categories</option>
              {uniqueCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>

            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search features..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 text-sm focus:border-black focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Package Headers */}
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 font-medium text-gray-900 min-w-[300px]">
                Features
              </th>
              {selectedPackageData.map(pkg => (
                <th key={pkg.id} className="text-center p-4 min-w-[200px]">
                  <div className="space-y-2">
                    <button
                      onClick={() => onPackageToggle(pkg.id)}
                      className="text-lg font-playfair font-medium text-gray-900 hover:text-gray-600 transition-colors"
                    >
                      {pkg.name}
                    </button>
                    <div className="text-2xl font-bold">${pkg.price.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{pkg.subtitle}</div>
                    <div className="flex justify-center">
                      <button
                        onClick={() => onPackageToggle(pkg.id)}
                        className="text-xs text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {/* Key Metrics Row */}
            <tr className="border-t border-gray-200 bg-blue-50">
              <td className="p-4 font-medium">Key Metrics</td>
              {selectedPackageData.map(pkg => (
                <td key={pkg.id} className="p-4 text-center">
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Score:</span> {pkg.scoreTarget}</div>
                    <div><span className="font-medium">History:</span> {pkg.creditHistory}</div>
                    <div><span className="font-medium">Funding:</span> ${pkg.fundingPotential.toLocaleString()}</div>
                  </div>
                </td>
              ))}
            </tr>

            {/* Feature Categories */}
            {Object.entries(groupedFeatures).map(([categoryId, categoryData]) => (
              <motion.tbody key={categoryId}>
                {/* Category Header */}
                <tr className="border-t border-gray-200">
                  <td colSpan={selectedPackageData.length + 1} className="p-0">
                    <button
                      onClick={() => toggleCategory(categoryId)}
                      className="w-full flex items-center justify-between p-4 bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                    >
                      <h4 className="text-lg font-medium text-gray-900">
                        {categoryData.title}
                      </h4>
                      {expandedCategories[categoryId] ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </td>
                </tr>

                {/* Category Features */}
                {expandedCategories[categoryId] && categoryData.features.map((feature, featureIndex) => (
                  <tr key={`${categoryId}-${featureIndex}`} className="border-t border-gray-100">
                    <td className="p-4">
                      <div className="font-medium text-gray-900 mb-2">
                        {feature.featureTitle}
                      </div>
                      <div className="space-y-1">
                        {feature.featureItems.map((item, itemIndex) => (
                          <div key={itemIndex} className="text-sm text-gray-600 flex items-start">
                            <span className="mr-2">•</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    {selectedPackageData.map(pkg => (
                      <td key={pkg.id} className="p-4 text-center">
                        <div className="space-y-1">
                          {feature.featureItems.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex justify-center">
                              {hasFeature(pkg.id, categoryId, feature.featureTitle, item) ? (
                                <Check className="w-5 h-5 text-green-600" />
                              ) : (
                                <X className="w-5 h-5 text-gray-300" />
                              )}
                            </div>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </motion.tbody>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Footer */}
      <div className="p-6 bg-gray-50 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            Comparing {selectedPackageData.length} packages across {Object.keys(groupedFeatures).length} categories
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => selectedPackageData.forEach(pkg => onPackageToggle(pkg.id))}
              className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200 text-sm"
            >
              Clear All
            </button>
            <button className="px-6 py-2 bg-black text-white hover:bg-gray-900 transition-colors duration-200 text-sm">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PackageComparisonMatrix
