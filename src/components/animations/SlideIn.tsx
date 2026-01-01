import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ReactNode } from 'react'

interface SlideInProps {
  children: ReactNode
  from?: 'left' | 'right' | 'top' | 'bottom'
  delay?: number
  duration?: number
  className?: string
}

export default function SlideIn({
  children,
  from = 'bottom',
  delay = 0,
  duration = 0.6,
  className = ''
}: SlideInProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const directions = {
    left: { x: -50, y: 0 },
    right: { x: 50, y: 0 },
    top: { x: 0, y: -50 },
    bottom: { x: 0, y: 50 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        ...directions[from]
      }}
      animate={inView ? {
        opacity: 1,
        x: 0,
        y: 0
      } : {
        opacity: 0,
        ...directions[from]
      }}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
