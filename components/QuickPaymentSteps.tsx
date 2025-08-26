'use client'

import { motion } from 'framer-motion'

export default function QuickPaymentSteps() {
  const steps = [
    {
      number: '1',
      title: 'Scan QR',
      description: 'Scan the QR code at the Smart Booth'
    },
    {
      number: '2',
      title: 'Check bill',
      description: 'The bill instantly appears on the app'
    },
    {
      number: '3',
      title: 'Select payment',
      description: 'Choose bank, e-wallet, or membership points'
    },
    {
      number: '4',
      title: 'Get e-receipt',
      description: 'Receive an e-receipt, skip the line, and leave right away'
    }
  ]

  return (
    <div className="relative w-full h-full pointer-events-none">
      {/* Step 1: Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.1 }}
        className="absolute top-2 left-2 max-w-[180px] pointer-events-auto"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {steps[0].number}
            </div>
            <h3 className="text-gray-800 font-semibold text-xs">{steps[0].title}</h3>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">{steps[0].description}</p>
        </div>
      </motion.div>

      {/* Step 2: Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-2 right-2 max-w-[180px] pointer-events-auto"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {steps[1].number}
            </div>
            <h3 className="text-gray-800 font-semibold text-xs">{steps[1].title}</h3>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">{steps[1].description}</p>
        </div>
      </motion.div>

      {/* Step 3: Bottom Left */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-2 left-2 max-w-[180px] pointer-events-auto"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {steps[2].number}
            </div>
            <h3 className="text-gray-800 font-semibold text-xs">{steps[2].title}</h3>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">{steps[2].description}</p>
        </div>
      </motion.div>

      {/* Step 4: Bottom Right */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-2 right-2 max-w-[180px] pointer-events-auto"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {steps[3].number}
            </div>
            <h3 className="text-gray-800 font-semibold text-xs">{steps[3].title}</h3>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">{steps[3].description}</p>
        </div>
      </motion.div>
    </div>
  )
} 