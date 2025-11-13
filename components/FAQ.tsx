'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'What is zkAttest?',
    answer: 'zkAttest is a B2B platform that allows dApps to easily request and verify zero-knowledge attestations from their users. We turn user data (like "is over 18" or "is a human") into privacy-preserving ZKPs that can be verified on-chain via zkVerify.',
  },
  {
    question: 'How does zkAttest differ from traditional KYC?',
    answer: 'Unlike traditional KYC where users share sensitive personal information with every service, zkAttest allows users to prove specific facts about themselves without revealing the underlying data. For example, you can prove you\'re over 18 without sharing your exact birthdate.',
  },
  {
    question: 'Which blockchains does zkAttest support?',
    answer: 'zkAttest works across all major EVM-compatible blockchains including Ethereum, Polygon, Arbitrum, Optimism, and more. Our SDK abstracts away the complexity of multi-chain verification.',
  },
  {
    question: 'How much does it cost?',
    answer: 'Pricing is usage-based. dApps stake VFY tokens to access our API and SDK, and pay a small fee per verification (typically a few cents). Contact our team for volume pricing.',
  },
  {
    question: 'Is the user data stored on-chain?',
    answer: 'No. User attestations are stored locally in their wallet. Only zero-knowledge proofs are generated and verified on-chain. The blockchain never sees the underlying sensitive data.',
  },
  {
    question: 'How long does verification take?',
    answer: 'Proof verification happens in under 100ms on the zkVerify network. Proof generation happens client-side in the user\'s wallet and typically takes 1-2 seconds.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Frequently Asked </span>
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about zkAttest
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-purple-400" />
                  ) : (
                    <Plus className="w-5 h-5 text-purple-400" />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
