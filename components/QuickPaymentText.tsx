'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function QuickPaymentText() {
  return (
    <div className="flex items-center justify-center space-x-0.5">
      <span className="text-3xl sm:text-4xl lg:text-6xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
        Qu
      </span>
      <motion.div
        whileHover={{ scale: 1.2, rotate: 360 }}
        transition={{ duration: 0.3 }}
        className="inline-flex items-center justify-center -mx-1"
      >
        <Zap className="w-1 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-blue-600" />
      </motion.div>
      <span className="text-3xl sm:text-4xl lg:text-6xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
        ck Payment
      </span>
    </div>
  )
} 