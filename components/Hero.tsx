'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import CoopMartLogo3D from './CoopMartLogo3D'
import QuickPaymentText from './QuickPaymentText'
import { Zap, Clock, Shield } from 'lucide-react'

export default function Hero() {
  // Generate stable particle positions to avoid hydration mismatch
  const particlePositions = useMemo(() => {
    return Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }))
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-200 rounded-full opacity-30"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 10 + i * 0.5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: pos.left,
              top: pos.top,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Main headline with 3D logo */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
            {/* 3D Logo - Centered and properly sized */}
            <div className="w-full max-w-4xl h-[400px] mx-auto mb-6 flex justify-center items-center">
              <Canvas camera={{ position: [0, 0, 35], fov: 5 }}>
                <CoopMartLogo3D />
              </Canvas>
            </div>
            <br />
            <QuickPaymentText />
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-xl sm:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Experience fast and effortless payments - zero time wasted in line with Co.op Mart app
          </p>
        </motion.div>

        {/* Smart Booth Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="inline-block bg-gradient-to-r from-purple-600 to-cyan-500 text-white px-8 py-4 rounded-lg shadow-lg">
            <p className="text-lg sm:text-xl font-semibold">
              "SMART BOOTH – SHAPING A FUTURE OF FASTER, SIMPLER, AND SMARTER SHOPPING."
            </p>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="glass-enhanced p-6 rounded-xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Lightning Fast</h3>
            <p className="text-gray-600">Complete payments in seconds with our advanced QR technology</p>
          </div>

          <div className="glass-enhanced p-6 rounded-xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Zero Wait Time</h3>
            <p className="text-gray-600">Skip the queues and enjoy seamless shopping experience</p>
          </div>

          <div className="glass-enhanced p-6 rounded-xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure & Safe</h3>
            <p className="text-gray-600">Bank-grade security ensures your transactions are protected</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 