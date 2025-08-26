'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Clock, Smartphone, Link, CheckCircle } from 'lucide-react'

export default function Benefits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const benefits = [
    {
      icon: Clock,
      title: 'SAVES',
      description: 'Reduces waiting time with fast QR payment.',
      color: 'blue',
      delay: 0.1
    },
    {
      icon: Smartphone,
      title: 'IMPROVES',
      description: 'Enhances the shopping experience with a seamless, cashless process.',
      color: 'purple',
      delay: 0.2
    },
    {
      icon: Link,
      title: 'CONNECTS',
      description: 'Offers multiple payment methods: bank cards, e-wallets, membership points.',
      color: 'green',
      delay: 0.3
    },
    {
      icon: CheckCircle,
      title: 'ELIMINATES',
      description: 'Removes long queues and paper receipts, delivering ultimate convenience.',
      color: 'orange',
      delay: 0.4
    }
  ]

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-100 text-blue-600'
      case 'purple':
        return 'bg-purple-100 text-purple-600'
      case 'green':
        return 'bg-green-100 text-green-600'
      case 'orange':
        return 'bg-orange-100 text-orange-600'
      default:
        return 'bg-blue-100 text-blue-600'
    }
  }

  return (
    <section id="benefits" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Benefits
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: benefit.delay, duration: 0.8 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 ${getColorClasses(benefit.color)} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                <benefit.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 text-center leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Choose Smart Booth?
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Smart Booth revolutionizes your shopping experience by combining cutting-edge technology with user-friendly design. 
              Say goodbye to long queues and hello to a future where shopping is faster, smarter, and more convenient than ever before.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 