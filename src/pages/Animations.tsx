import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '@/components/animations/FadeIn'
import SlideIn from '@/components/animations/SlideIn'
import ScaleIn from '@/components/animations/ScaleIn'
import { RotateCcw } from 'lucide-react'

export default function Animations() {
  const [showBasic, setShowBasic] = useState(true)
  const [showSpring, setShowSpring] = useState(true)

  const resetBasicAnimations = () => {
    setShowBasic(false)
    setTimeout(() => {
      setShowBasic(true)
    }, 100)
  }

  const resetSpringAnimations = () => {
    setShowSpring(false)
    setTimeout(() => {
      setShowSpring(true)
    }, 100)
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h1 className="text-5xl font-bold mb-4 text-center">Animation Showcase</h1>
          <p className="text-xl text-foreground/70 text-center mb-12 max-w-2xl mx-auto">
            Explore different animation techniques using Framer Motion
          </p>
        </FadeIn>

        {/* Basic Animations */}
        <section className="mb-20">
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-8">Basic Animations</h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <AnimatePresence mode="wait">
              {showBasic && (
                <>
                  <FadeIn>
                    <div className="p-8 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20">
                      <h3 className="text-xl font-bold mb-2">Fade In</h3>
                      <p className="text-foreground/70">Smooth opacity transition</p>
                    </div>
                  </FadeIn>

                  <SlideIn from="bottom">
                    <div className="p-8 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20">
                      <h3 className="text-xl font-bold mb-2">Slide In</h3>
                      <p className="text-foreground/70">Slide from any direction</p>
                    </div>
                  </SlideIn>

                  <ScaleIn>
                    <div className="p-8 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/20">
                      <h3 className="text-xl font-bold mb-2">Scale In</h3>
                      <p className="text-foreground/70">Scale with smooth easing</p>
                    </div>
                  </ScaleIn>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={resetBasicAnimations}
            className="flex items-center gap-2 px-4 py-2 bg-foreground/10 hover:bg-foreground/20 rounded-lg transition-colors"
          >
            <RotateCcw size={16} />
            Replay Basic Animations
          </button>
        </section>

        {/* Spring Animations */}
        <section className="mb-20">
          <SlideIn from="right">
            <h2 className="text-3xl font-bold mb-8">Spring Physics</h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <AnimatePresence mode="wait">
              {showSpring && (
                <>
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 10 }}
                    className="p-8 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/20"
                  >
                    <h3 className="text-xl font-bold mb-2">Bouncy Spring</h3>
                    <p className="text-foreground/70">Low damping, high stiffness</p>
                  </motion.div>

                  <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="p-8 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 border border-red-500/20"
                  >
                    <h3 className="text-xl font-bold mb-2">Smooth Spring</h3>
                    <p className="text-foreground/70">High damping, high stiffness</p>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={resetSpringAnimations}
            className="flex items-center gap-2 px-4 py-2 bg-foreground/10 hover:bg-foreground/20 rounded-lg transition-colors"
          >
            <RotateCcw size={16} />
            Replay Spring Animations
          </button>
        </section>

        {/* Gesture Interactions */}
        <section className="mb-20">
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-8">Gesture Interactions</h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="p-8 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-2">Hover & Tap</h3>
              <p className="text-foreground/70">Interactive scale effects</p>
            </motion.div>

            <motion.div
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.2}
              className="p-8 rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 border border-pink-500/20 cursor-grab active:cursor-grabbing"
            >
              <h3 className="text-xl font-bold mb-2">Draggable</h3>
              <p className="text-foreground/70">Drag me around!</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.1 }}
              className="p-8 rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/20 cursor-pointer overflow-hidden relative"
            >
              <motion.div
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <h3 className="text-xl font-bold mb-2 relative z-10">Shine Effect</h3>
              <p className="text-foreground/70 relative z-10">Hover for shimmer</p>
            </motion.div>
          </div>
        </section>

        {/* Stagger Animation */}
        <section>
          <SlideIn from="bottom">
            <h2 className="text-3xl font-bold mb-8">Stagger Animation</h2>
          </SlideIn>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <motion.div
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="aspect-square rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 border border-violet-500/20 flex items-center justify-center text-2xl font-bold"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  )
}
