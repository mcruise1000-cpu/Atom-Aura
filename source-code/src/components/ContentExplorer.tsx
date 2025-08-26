import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Tag, Grid, List, ChevronRight, Star, TrendingUp, Clock, DollarSign } from 'lucide-react'

interface Package {
  id: string
  name: string
  price: number
  categories: Record<string, {
    title: string
    icon: string
    features: Array<{
      title: string
      items: string[]
    }>
  }>
}

interface ContentExplorerProps {
  packages: Package[]
  onViewDetails: (packageId: string) => void
  className?: string
}

interface ContentItem {
  id: string
  packageId: string
  packageName: string
  categoryId: string
  categoryTitle: string
  featureTitle: string
  items: string[]
  tags: string[]
}

const ContentExplorer = ({ packages, onViewDetails, className = '' }: ContentExplorerProps) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'relevance' | 'package' | 'category'>('relevance')

  // Extract all content items from packages
  const allContentItems = useMemo((): ContentItem[] => {
    const items: ContentItem[] = []
    
    packages.forEach(pkg => {
      Object.entries(pkg.categories).forEach(([categoryId, category]) => {
        category.features.forEach(feature => {
          // Generate tags based on content
          const tags = generateTags(feature.title, feature.items, category.title)
          
          items.push({
            id: `${pkg.id}-${categoryId}-${feature.title}`,
            packageId: pkg.id,
            packageName: pkg.name,
            categoryId,
            categoryTitle: category.title,
            featureTitle: feature.title,
            items: feature.items,
            tags
          })
        })
      })
    })
    
    return items
  }, [packages])

  // Generate tags for content
  function generateTags(title: string, items: string[], categoryTitle: string): string[] {
    const tags = new Set<string>()
    
    // Add category as tag
    tags.add(categoryTitle.toLowerCase().replace(/\s+/g, '-'))
    
    // Extract tags from title and items
    const textToAnalyze = `${title} ${items.join(' ')}`.toLowerCase()
    
    // Common business/credit terms
    const tagPatterns = [
      { pattern: /credit|fico|score/i, tag: 'credit' },
      { pattern: /business|llc|corporation/i, tag: 'business' },
      { pattern: /funding|loan|finance/i, tag: 'funding' },
      { pattern: /tradeline|trade\s+line/i, tag: 'tradelines' },
      { pattern: /bank|banking/i, tag: 'banking' },
      { pattern: /legal|attorney|law/i, tag: 'legal' },
      { pattern: /support|phone|help/i, tag: 'support' },
      { pattern: /guarantee|warranty/i, tag: 'guarantee' },
      { pattern: /velocity|speed|fast/i, tag: 'velocity' },
      { pattern: /digital|website|seo/i, tag: 'digital' },
      { pattern: /education|guide|book/i, tag: 'education' },
      { pattern: /filing|formation|registration/i, tag: 'formation' }
    ]
    
    tagPatterns.forEach(({ pattern, tag }) => {
      if (pattern.test(textToAnalyze)) {
        tags.add(tag)
      }
    })
    
    return Array.from(tags)
  }

  // Get unique categories and tags
  const uniqueCategories = useMemo(() => {
    const categories = new Set<string>()
    allContentItems.forEach(item => categories.add(item.categoryId))
    return Array.from(categories)
  }, [allContentItems])

  const uniqueTags = useMemo(() => {
    const tags = new Set<string>()
    allContentItems.forEach(item => item.tags.forEach(tag => tags.add(tag)))
    return Array.from(tags).sort()
  }, [allContentItems])

  // Filter and sort content
  const filteredContent = useMemo(() => {
    let filtered = allContentItems

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.featureTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.items.some(desc => desc.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.packageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(item => selectedCategories.includes(item.categoryId))
    }

    // Apply tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(item => 
        selectedTags.some(tag => item.tags.includes(tag))
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'package':
          return a.packageName.localeCompare(b.packageName)
        case 'category':
          return a.categoryTitle.localeCompare(b.categoryTitle)
        default: // relevance
          if (searchTerm) {
            const aRelevance = calculateRelevance(a, searchTerm)
            const bRelevance = calculateRelevance(b, searchTerm)
            return bRelevance - aRelevance
          }
          return a.featureTitle.localeCompare(b.featureTitle)
      }
    })

    return filtered
  }, [allContentItems, searchTerm, selectedCategories, selectedTags, sortBy])

  function calculateRelevance(item: ContentItem, term: string): number {
    const lowerTerm = term.toLowerCase()
    let score = 0
    
    if (item.featureTitle.toLowerCase().includes(lowerTerm)) score += 10
    if (item.packageName.toLowerCase().includes(lowerTerm)) score += 5
    if (item.categoryTitle.toLowerCase().includes(lowerTerm)) score += 3
    
    item.items.forEach(desc => {
      if (desc.toLowerCase().includes(lowerTerm)) score += 1
    })
    
    return score
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const getPackageColor = (packageId: string) => {
    const colors = {
      'professional': 'bg-blue-100 text-blue-800',
      'premium-pro': 'bg-purple-100 text-purple-800',
      'business-buildout': 'bg-green-100 text-green-800',
      'rental-legacy': 'bg-yellow-100 text-yellow-800'
    }
    return colors[packageId as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getCategoryIcon = (categoryId: string) => {
    const icons: Record<string, any> = {
      'creditArchitecture': Star,
      'fundingSystems': TrendingUp,
      'businessFormation': Clock,
      'digitalPresence': DollarSign,
      'educationalResources': Star,
      'supportGuarantees': Star
    }
    const IconComponent = icons[categoryId] || Star
    return <IconComponent className="w-4 h-4" />
  }

  return (
    <div className={`bg-white border border-gray-200 ${className}`}>
      {/* Header & Controls */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h3 className="text-2xl font-playfair font-medium">Content Explorer</h3>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mt-4 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search features, packages, or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:border-black focus:outline-none"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 text-sm focus:border-black focus:outline-none"
            >
              <option value="relevance">Sort by Relevance</option>
              <option value="package">Sort by Package</option>
              <option value="category">Sort by Category</option>
            </select>

            <div className="text-sm text-gray-600">
              {filteredContent.length} of {allContentItems.length} features
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700 mr-2">Categories:</span>
            {uniqueCategories.map(categoryId => {
              const categoryTitle = allContentItems.find(item => item.categoryId === categoryId)?.categoryTitle || categoryId
              return (
                <button
                  key={categoryId}
                  onClick={() => toggleCategory(categoryId)}
                  className={`px-3 py-1 text-xs border transition-colors duration-200 ${
                    selectedCategories.includes(categoryId)
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {categoryTitle}
                </button>
              )
            })}
          </div>

          {/* Tag Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700 mr-2">Tags:</span>
            {uniqueTags.slice(0, 12).map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 text-xs border transition-colors duration-200 ${
                  selectedTags.includes(tag)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                <Tag className="w-3 h-3 inline mr-1" />
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid/List */}
      <div className="p-6">
        {filteredContent.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h4 className="text-lg font-medium text-gray-600 mb-2">No content found</h4>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-4'
          }`}>
            {filteredContent.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`border border-gray-200 hover:border-gray-400 transition-colors duration-200 ${
                  viewMode === 'grid' ? 'p-4' : 'p-4 flex items-start space-x-4'
                }`}
              >
                <div className={viewMode === 'grid' ? 'space-y-3' : 'flex-1 space-y-2'}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(item.categoryId)}
                      <span className="text-sm font-medium text-gray-600">
                        {item.categoryTitle}
                      </span>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium ${getPackageColor(item.packageId)}`}>
                      {item.packageName}
                    </span>
                  </div>

                  <h4 className="font-medium text-gray-900 leading-tight">
                    {item.featureTitle}
                  </h4>

                  <div className="space-y-1">
                    {item.items.slice(0, viewMode === 'grid' ? 2 : 3).map((desc, descIndex) => (
                      <p key={descIndex} className="text-sm text-gray-600 leading-relaxed">
                        • {desc}
                      </p>
                    ))}
                    {item.items.length > (viewMode === 'grid' ? 2 : 3) && (
                      <p className="text-sm text-gray-500">
                        +{item.items.length - (viewMode === 'grid' ? 2 : 3)} more features...
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-1 text-xs bg-gray-100 text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onViewDetails(item.packageId)}
                  className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentExplorer
