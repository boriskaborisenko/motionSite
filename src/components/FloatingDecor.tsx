import { motion, type Transition } from 'framer-motion'
import type { ReactNode } from 'react'

interface FloatingDecorProps {
  children: ReactNode
  className?: string
  y?: number
  rotate?: number
  duration?: number
  delay?: number
}

export function FloatingDecor({
  children,
  className = '',
  y = 12,
  rotate = 6,
  duration = 5,
  delay = 0,
}: FloatingDecorProps) {
  const transition: Transition = {
    duration,
    delay,
    repeat: Infinity,
    repeatType: 'mirror',
    ease: 'easeInOut',
  }

  return (
    <motion.div
      className={`pointer-events-none ${className}`}
      animate={{
        y: [-y / 2, y / 2],
        rotate: [-rotate / 2, rotate / 2],
      }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}
