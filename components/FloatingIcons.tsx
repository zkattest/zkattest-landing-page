'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface IconPosition {
  id: number
  x: number
  y: number
  icon: string
  color: string
  delay: number
}

export default function FloatingIcons() {
  const [icons, setIcons] = useState<IconPosition[]>([])

  const iconSet = [
    { icon: '⟠', color: 'text-blue-400' },
    { icon: '◈', color: 'text-purple-400' },
    { icon: '⬢', color: 'text-pink-400' },
    { icon: '◯', color: 'text-yellow-400' },
    { icon: '⬡', color: 'text-green-400' },
    { icon: '◆', color: 'text-orange-400' },
    { icon: '⊕', color: 'text-cyan-400' },
    { icon: '⊗', color: 'text-red-400' },
  ]

  useEffect(() => {
    const generateIcons = () => {
      const newIcons: IconPosition[] = []
      for (let i = 0; i < 20; i++) {
        const randomIcon = iconSet[Math.floor(Math.random() * iconSet.length)]
        newIcons.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          icon: randomIcon.icon,
          color: randomIcon.color,
          delay: Math.random() * 2,
        })
      }
      setIcons(newIcons)
    }

    generateIcons()
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon) => (
        <motion.div
          key={icon.id}
          className={`absolute text-4xl ${icon.color} opacity-20`}
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: icon.delay,
            ease: 'easeInOut',
          }}
        >
          {icon.icon}
        </motion.div>
      ))}
    </div>
  )
}
