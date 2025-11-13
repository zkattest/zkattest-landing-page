'use client'

import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

export default function CodeExample() {
  const [copied, setCopied] = useState(false)

  const codeExample = `// Initialize zkAttest SDK
import { zkAttest } from '@zkattest/sdk'

// Request proof from user
const proof = await zkAttest.requestProof({
  attestation: 'isOver18',
  issuer: 'trusted-kyc-provider',
  userAddress: user.address
})

// Verify proof on-chain
const isValid = await zkAttest.verify(proof)

if (isValid) {
  // Grant access to restricted content
  allowAccess()
}`

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/10" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Integrate in</span>
              <br />
              <span className="gradient-text">Minutes</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Our SDK makes it incredibly simple to add privacy-preserving verification to your dApp. 
              Just a few lines of code.
            </p>
            <ul className="space-y-4">
              {[
                'TypeScript SDK with full type safety',
                'Compatible with ethers.js and viem',
                'Automatic proof generation',
                'Built-in error handling',
              ].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3 text-gray-300"
                >
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Side - Code Block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Code Container */}
            <div className="relative bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">Copy</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Code */}
              <div className="p-6 overflow-x-auto">
                <pre className="text-sm">
                  <code className="text-gray-300 font-mono">
                    <span className="text-gray-500">// Initialize zkAttest SDK</span>{'\n'}
                    <span className="text-purple-400">import</span> {'{'}  <span className="text-blue-400">zkAttest</span> {'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'@zkattest/sdk'</span>{'\n\n'}
                    
                    <span className="text-gray-500">// Request proof from user</span>{'\n'}
                    <span className="text-purple-400">const</span> <span className="text-blue-400">proof</span> = <span className="text-purple-400">await</span> zkAttest.<span className="text-yellow-400">requestProof</span>({'{'}
                    {'\n  '}attestation: <span className="text-green-400">'isOver18'</span>,
                    {'\n  '}issuer: <span className="text-green-400">'trusted-kyc-provider'</span>,
                    {'\n  '}userAddress: user.address
                    {'\n'}{'}'}{'\n\n'}
                    
                    <span className="text-gray-500">// Verify proof on-chain</span>{'\n'}
                    <span className="text-purple-400">const</span> <span className="text-blue-400">isValid</span> = <span className="text-purple-400">await</span> zkAttest.<span className="text-yellow-400">verify</span>(proof){'\n\n'}
                    
                    <span className="text-purple-400">if</span> (isValid) {'{'}{'\n'}
                    {'  '}<span className="text-gray-500">// Grant access to restricted content</span>{'\n'}
                    {'  '}<span className="text-yellow-400">allowAccess</span>(){'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>

              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 opacity-0 hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
