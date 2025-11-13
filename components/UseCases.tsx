'use client'

import { motion } from 'framer-motion'
import { Wallet, Trophy, Users, Vote, ShoppingCart, GraduationCap } from 'lucide-react'

const useCases = [
  {
    icon: Wallet,
    title: 'DeFi Protocols',
    description: 'Verify user credentials without KYC friction. Prove non-US residency, accredited investor status, or sanctions compliance.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Trophy,
    title: 'Gaming & NFTs',
    description: 'Prevent bots and Sybil attacks. Verify unique humans while preserving player privacy and anonymity.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Vote,
    title: 'DAOs & Governance',
    description: 'One person, one vote. Verify membership and voting rights without doxxing DAO participants.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Users,
    title: 'Social dApps',
    description: 'Create bot-free communities. Verify users are human without collecting personal data.',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: ShoppingCart,
    title: 'Marketplaces',
    description: 'Establish trust between buyers and sellers. Verify reputation and history privately.',
    gradient: 'from-red-500 to-pink-500',
  },
  {
    icon: GraduationCap,
    title: 'Credentials',
    description: 'Verify education, professional licenses, or certifications without revealing sensitive details.',
    gradient: 'from-indigo-500 to-purple-500',
  },
]

export default function UseCases() {
  return (
    <section id="use-cases" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-900/10 to-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Endless </span>
            <span className="gradient-text">Use Cases</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From DeFi to gaming, zkAttest enables privacy-preserving verification across all Web3 verticals
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              {/* Card */}
              <div className="relative h-full bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300">
                {/* Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex p-4 bg-gradient-to-br ${useCase.gradient} rounded-xl mb-6 shadow-lg`}>
                    <useCase.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4">{useCase.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">Have a unique use case in mind?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/5 border border-white/20 text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
          >
            Talk to Our Team
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
