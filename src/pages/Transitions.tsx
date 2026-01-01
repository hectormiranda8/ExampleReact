import { useState, useTransition, useDeferredValue, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '@/components/animations/FadeIn'
import SlideIn from '@/components/animations/SlideIn'
import { Loader2 } from 'lucide-react'

// Simulate slow rendering
function SlowList({ searchTerm }: { searchTerm: string }) {
  const items = Array.from({ length: 500 }, (_, i) => `Item ${i + 1} - ${searchTerm}`)

  // Artificial slowdown for demo purposes (intentionally impure)
  // eslint-disable-next-line react-hooks/purity
  const startTime = performance.now()
  // eslint-disable-next-line react-hooks/purity
  while (performance.now() - startTime < 50) {
    // Do nothing for 50ms (simulate slow render)
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {items.slice(0, 20).map((item) => (
        <div key={item} className="p-2 bg-foreground/5 rounded border border-foreground/10 text-sm">
          {item}
        </div>
      ))}
    </div>
  )
}

export default function Transitions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [isPending, startTransition] = useTransition()
  const [deferredSearch, setDeferredSearch] = useState('')
  const deferredValue = useDeferredValue(deferredSearch)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedTab, setSelectedTab] = useState('tab1')

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    startTransition(() => {
      // This update is marked as non-urgent
      setDeferredSearch(value)
    })
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h1 className="text-5xl font-bold mb-4 text-center">Transitions Showcase</h1>
          <p className="text-xl text-foreground/70 text-center mb-12 max-w-2xl mx-auto">
            Explore React 18 concurrent features and smooth UI transitions
          </p>
        </FadeIn>

        {/* useTransition Demo */}
        <section className="mb-20">
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-4">useTransition Hook</h2>
            <p className="text-foreground/70 mb-6">
              Type to see how useTransition keeps the UI responsive during heavy updates
            </p>
          </SlideIn>

          <div className="bg-foreground/5 rounded-xl p-6 border border-foreground/10">
            <div className="mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Type to search (slow render)..."
                className="w-full px-4 py-3 bg-background border border-foreground/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {isPending && (
                <p className="text-sm text-purple-500 mt-2 flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  Loading results...
                </p>
              )}
            </div>

            <Suspense fallback={<div>Loading...</div>}>
              <SlowList searchTerm={deferredValue} />
            </Suspense>
          </div>
        </section>

        {/* Modal Transitions */}
        <section className="mb-20">
          <SlideIn from="right">
            <h2 className="text-3xl font-bold mb-4">Modal Transitions</h2>
            <p className="text-foreground/70 mb-6">
              Smooth entry and exit animations with AnimatePresence
            </p>
          </SlideIn>

          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Open Modal
          </button>

          <AnimatePresence>
            {modalOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setModalOpen(false)}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 50 }}
                  className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
                >
                  <div className="bg-background rounded-2xl p-8 max-w-md mx-4 border border-foreground/10 pointer-events-auto shadow-2xl">
                    <h3 className="text-2xl font-bold mb-4">Animated Modal</h3>
                    <p className="text-foreground/70 mb-6">
                      This modal has smooth entry and exit animations using Framer Motion's AnimatePresence.
                    </p>
                    <button
                      onClick={() => setModalOpen(false)}
                      className="px-6 py-2 bg-foreground/10 hover:bg-foreground/20 rounded-lg transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </section>

        {/* Tab Transitions */}
        <section className="mb-20">
          <SlideIn from="bottom">
            <h2 className="text-3xl font-bold mb-4">Tab Transitions</h2>
            <p className="text-foreground/70 mb-6">
              Smooth content transitions with layout animations
            </p>
          </SlideIn>

          <div className="bg-foreground/5 rounded-xl p-6 border border-foreground/10">
            <div className="flex gap-2 mb-6 border-b border-foreground/10">
              {['tab1', 'tab2', 'tab3'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`px-6 py-3 font-semibold relative transition-colors ${
                    selectedTab === tab ? 'text-purple-500' : 'text-foreground/60 hover:text-foreground'
                  }`}
                >
                  {tab === 'tab1' && 'Features'}
                  {tab === 'tab2' && 'Performance'}
                  {tab === 'tab3' && 'Documentation'}
                  {selectedTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500"
                    />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {selectedTab === 'tab1' && (
                  <div>
                    <h3 className="text-xl font-bold mb-2">Features Content</h3>
                    <p className="text-foreground/70">
                      This tab demonstrates smooth content transitions using AnimatePresence
                      with different initial and exit animations.
                    </p>
                  </div>
                )}
                {selectedTab === 'tab2' && (
                  <div>
                    <h3 className="text-xl font-bold mb-2">Performance Content</h3>
                    <p className="text-foreground/70">
                      Notice how the active tab indicator smoothly animates using layoutId.
                      This is powered by Framer Motion's automatic layout animations.
                    </p>
                  </div>
                )}
                {selectedTab === 'tab3' && (
                  <div>
                    <h3 className="text-xl font-bold mb-2">Documentation Content</h3>
                    <p className="text-foreground/70">
                      These transitions are GPU-accelerated and maintain 60fps for smooth
                      user experience across all devices.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Loading States */}
        <section>
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-4">Loading States</h2>
            <p className="text-foreground/70 mb-6">
              Skeleton screens and shimmer effects for better perceived performance
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-foreground/5 rounded-xl border border-foreground/10">
              <div className="h-4 bg-foreground/10 rounded mb-4 animate-pulse" />
              <div className="h-4 bg-foreground/10 rounded w-3/4 mb-4 animate-pulse" />
              <div className="h-32 bg-foreground/10 rounded animate-pulse" />
            </div>

            <div className="p-6 bg-foreground/5 rounded-xl border border-foreground/10 overflow-hidden relative">
              <div className="h-4 bg-foreground/10 rounded mb-4" />
              <div className="h-4 bg-foreground/10 rounded w-3/4 mb-4" />
              <div className="h-32 bg-foreground/10 rounded" />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
