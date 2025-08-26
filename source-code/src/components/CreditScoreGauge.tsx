import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface CreditScoreGaugeProps {
  startScore: number
  endScore: number
  duration?: number
  size?: number
  className?: string
}

const CreditScoreGauge = ({ 
  startScore, 
  endScore, 
  duration = 2000,
  size = 200,
  className = ''
}: CreditScoreGaugeProps) => {
  const [currentScore, setCurrentScore] = useState(startScore)
  const [hasAnimated, setHasAnimated] = useState(false)
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  })

  // Calculate the stroke dash array for the circular progress
  const radius = (size - 20) / 2
  const circumference = radius * 2 * Math.PI
  const scorePercentage = (currentScore - 300) / (850 - 300) // FICO range 300-850
  const strokeDashoffset = circumference - (scorePercentage * circumference)

  // Get color based on score
  const getScoreColor = (score: number) => {
    if (score >= 800) return '#22c55e' // green
    if (score >= 740) return '#84cc16' // lime
    if (score >= 670) return '#eab308' // yellow
    if (score >= 580) return '#f97316' // orange
    return '#ef4444' // red
  }

  // Get score rating
  const getScoreRating = (score: number) => {
    if (score >= 800) return 'Exceptional'
    if (score >= 740) return 'Very Good'
    if (score >= 670) return 'Good'
    if (score >= 580) return 'Fair'
    return 'Poor'
  }

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true)
      
      // Animate the score counter
      const startTime = Date.now()
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const newScore = Math.round(startScore + (endScore - startScore) * easeOutQuart)
        
        setCurrentScore(newScore)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      requestAnimationFrame(animate)
    }
  }, [inView, hasAnimated, startScore, endScore, duration])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className="flex flex-col items-center">
        {/* SVG Gauge */}
        <div className="relative" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            className="transform -rotate-90"
          >
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="transparent"
              className="opacity-30"
            />
            
            {/* Progress circle */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={getScoreColor(currentScore)}
              strokeWidth="8"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: hasAnimated ? strokeDashoffset : circumference }}
              transition={{ duration: duration / 1000, ease: "easeOut" }}
              className="filter drop-shadow-lg"
            />
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: hasAnimated ? 1 : 0, opacity: hasAnimated ? 1 : 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-3xl lg:text-4xl font-bold text-black">
                {currentScore}
              </div>
              <div className="text-sm font-medium text-gray-600 mt-1">
                FICO Score
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Score details */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: hasAnimated ? 0 : 20, opacity: hasAnimated ? 1 : 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-4 text-center"
        >
          <div 
            className="text-lg font-semibold mb-1"
            style={{ color: getScoreColor(currentScore) }}
          >
            {getScoreRating(currentScore)}
          </div>
          <div className="text-sm text-gray-600">
            Score Range: 300-850
          </div>
        </motion.div>

        {/* Score improvement indicator */}
        {startScore !== endScore && hasAnimated && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-4 flex items-center bg-green-50 px-4 py-2 rounded-full"
          >
            <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-green-800">
              +{endScore - startScore} point improvement
            </span>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default CreditScoreGauge
