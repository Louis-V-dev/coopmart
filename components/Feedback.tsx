'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MessageSquare, Send } from 'lucide-react'

export default function Feedback() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [selectedOption, setSelectedOption] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const options = [
    'Definitely yes',
    'Maybe',
    'Not for now'
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedOption) {
      setIsSubmitted(true)
      // Here you would typically send the data to your backend
      console.log('Feedback submitted:', selectedOption)
    }
  }

  return (
    <section id="feedback" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Your opinion shapes the future of Smart Booth
          </h2>
          <p className="text-xl text-gray-600">
            Share your thoughts and help us improve!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
        >
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Would you be ready to try the Smart Booth at Co.op Mart?
                </h3>
                
                <div className="space-y-4">
                  {options.map((option, index) => (
                    <motion.div
                      key={option}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.02 }}
                      className="relative"
                    >
                      <input
                        type="radio"
                        id={option}
                        name="feedback"
                        value={option}
                        checked={selectedOption === option}
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="sr-only"
                      />
                      <label
                        htmlFor={option}
                        className={`block w-full p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                          selectedOption === option
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-blue-300 hover:bg-blue-25 text-gray-900'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedOption === option
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300'
                          }`}>
                            {selectedOption === option && (
                              <div className="w-2 h-2 bg-white rounded-full" />
                            )}
                          </div>
                          <span className="font-medium text-gray-900">{option}</span>
                        </div>
                      </label>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={!selectedOption}
                whileHover={{ scale: selectedOption ? 1.05 : 1 }}
                whileTap={{ scale: selectedOption ? 0.95 : 1 }}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                  selectedOption
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Send className="w-5 h-5" />
                <span>Submit Feedback</span>
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Thank You!
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Every feedback counts – Thank you for helping us improve!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsSubmitted(false)
                  setSelectedOption('')
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Submit Another Response
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
            <p className="text-lg text-gray-700">
              Your feedback helps us create a better shopping experience for everyone. 
              We value every opinion and use it to improve our Smart Booth technology.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 