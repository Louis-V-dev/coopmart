'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { QrCode, FileText, CreditCard, Receipt } from 'lucide-react'
import QRModel3D from './QRModel3D'
import React from 'react'

export default function Tutorial() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMouseMoving, setIsMouseMoving] = useState(false)
  const lastMoveTime = useRef(0)

  const steps = [
    {
      number: 1,
      icon: QrCode,
      title: 'Scan QR',
      description: 'Scan the QR code at the Smart Booth.',
      color: 'blue'
    },
    {
      number: 2,
      icon: FileText,
      title: 'Check bill',
      description: 'The bill instantly appears on the app.',
      color: 'green'
    },
    {
      number: 3,
      icon: CreditCard,
      title: 'Select payment',
      description: 'Choose bank, e-wallet, or membership points.',
      color: 'purple'
    },
    {
      number: 4,
      icon: Receipt,
      title: 'Get e-receipt',
      description: 'Receive an e-receipt, skip the line, and leave right away.',
      color: 'orange'
    }
  ]

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-100 text-blue-600 border-blue-200'
      case 'green':
        return 'bg-green-100 text-green-600 border-green-200'
      case 'purple':
        return 'bg-purple-100 text-purple-600 border-purple-200'
      case 'orange':
        return 'bg-orange-100 text-orange-600 border-orange-200'
      default:
        return 'bg-blue-100 text-blue-600 border-blue-200'
    }
  }

  const handlePointerMove = (e: any) => {
    // R3F provides normalized coordinates directly
    setMousePosition({ x: e.nativeEvent.offsetX / e.target.width * 2 - 1, y: -(e.nativeEvent.offsetY / e.target.height) * 2 + 1 })
    setIsMouseMoving(true)
    lastMoveTime.current = Date.now()
  }

  const handlePointerLeave = () => {
    setIsMouseMoving(false)
  }

  // Check if mouse stopped moving
  const checkMouseStop = () => {
    if (Date.now() - lastMoveTime.current > 100) {
      setIsMouseMoving(false)
    }
  }

  // Set up interval for mouse stop detection
  if (typeof window !== 'undefined') {
    setInterval(checkMouseStop, 50)
  }

  return (
    <section id="tutorial" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            How it works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with Smart Booth in just 4 simple steps
          </p>
        </motion.div>

        {/* QR Model Section with Steps on sides */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex justify-center mb-16"
        >
          <div className="flex items-center gap-12">
            {/* Left Steps (1 and 3) */}
            <div className="flex flex-col gap-12">
              {steps.filter((_, index) => [0, 2].includes(index)).map((step) => (
            <motion.div
              key={step.number}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + step.number * 0.1, duration: 0.6 }}
                  className="flex items-center gap-6 max-w-sm bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${getColorClasses(step.color)} shadow-lg`}>
                  <step.icon className="w-8 h-8" />
                </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

            {/* QR Model in Center */}
            <div className="relative">
              <div className="w-[800px] h-[600px] mx-auto flex justify-center items-center bg-gray-100 rounded-2xl shadow-2xl border border-gray-200">
                <Canvas 
                  camera={{ position: [0, 0, 20], fov: 45 }}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                >
                  <QRModel3D mousePosition={mousePosition} isMouseMoving={isMouseMoving} />
                </Canvas>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg">
                Interactive QR Code
          </div>
        </div>

            {/* Right Steps (2 and 4) */}
            <div className="flex flex-col gap-12">
              {steps.filter((_, index) => [1, 3].includes(index)).map((step) => (
        <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + step.number * 0.1, duration: 0.6 }}
                  className="flex items-center gap-6 max-w-sm bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${getColorClasses(step.color)} shadow-lg`}>
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 