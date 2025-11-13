'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, Lock, Users, Code, Globe } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Zero-Knowledge Proofs',
    description: 'Verify credentials without revealing sensitive information. Built on cutting-edge ZK cryptography.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Proof verification in under 100ms. Built for high-frequency, real-time applications.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'User data never leaves their wallet. Complete privacy by design.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Easy Integration',
    description: 'Simple SDK for dApps. Add verification in just a few lines of code.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Code,
    title: 'Open Standard',
    description: 'Built on open-source ZK libraries. Audited and transparent.',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Multi-Chain',
    description: 'Works across all major blockchains. One attestation, everywhere.',
    color: 'from-indigo-500 to-purple-500',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to add privacy-preserving verification to your dApp
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300"
            >
              {/* Gradient Glow on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex p-3 bg-gradient-to-br ${feature.color} rounded-xl mb-6`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
