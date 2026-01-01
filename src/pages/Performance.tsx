import { useState, useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '@/components/animations/FadeIn'
import SlideIn from '@/components/animations/SlideIn'
import { Zap, Check, X } from 'lucide-react'

// Memoized component example
const ExpensiveComponent = memo(({ value }: { value: number }) => {
  // Simulate expensive calculation
  const result = useMemo(() => {
    let sum = 0
    for (let i = 0; i < 1000000; i++) {
      sum += i
    }
    return sum + value
  }, [value])

  return (
    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
      <p className="text-sm text-foreground/70">Memoized Result: {result}</p>
    </div>
  )
})

ExpensiveComponent.displayName = 'ExpensiveComponent'

export default function Performance() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)
  const [lazyImages, setLazyImages] = useState(false)

  // Memoized calculation
  const expensiveCalculation = useMemo(() => {
    let result = 0
    for (let i = 0; i < 100000; i++) {
      result += i
    }
    return result + count
  }, [count])

  // Memoized callback
  const handleClick = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <FadeIn>
          <h1 className="text-5xl font-bold mb-4 text-center">Performance Optimization</h1>
          <p className="text-xl text-foreground/70 text-center mb-12 max-w-2xl mx-auto">
            Learn React performance optimization techniques and best practices
          </p>
        </FadeIn>

        {/* Memoization Examples */}
        <section className="mb-20">
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-4">Memoization Techniques</h2>
            <p className="text-foreground/70 mb-6">
              useMemo, useCallback, and React.memo prevent unnecessary re-renders
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-6 bg-foreground/5 rounded-xl border border-foreground/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                With Memoization
              </h3>
              <p className="text-sm text-foreground/70 mb-4">
                Count: {count} | Expensive calculation only runs when count changes
              </p>
              <ExpensiveComponent value={count} />
              <button
                onClick={handleClick}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Increment Count
              </button>
            </div>

            <div className="p-6 bg-foreground/5 rounded-xl border border-foreground/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <X className="text-red-500" size={20} />
                Without Memoization
              </h3>
              <p className="text-sm text-foreground/70 mb-4">
                Other State: {otherState} | Would re-render unnecessarily
              </p>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-sm text-foreground/70">
                  This would re-calculate on every render
                </p>
              </div>
              <button
                onClick={() => setOtherState((s) => s + 1)}
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Trigger Re-render
              </button>
            </div>
          </div>

          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <p className="text-sm">
              <strong>Result:</strong> Memoized calculation: {expensiveCalculation}
            </p>
          </div>
        </section>

        {/* Image Optimization */}
        <section className="mb-20">
          <SlideIn from="right">
            <h2 className="text-3xl font-bold mb-4">Image Optimization</h2>
            <p className="text-foreground/70 mb-6">
              Lazy loading and responsive images improve initial page load
            </p>
          </SlideIn>

          <div className="space-y-4">
            <button
              onClick={() => setLazyImages(!lazyImages)}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              {lazyImages ? 'Hide' : 'Show'} Lazy-Loaded Images
            </button>

            {lazyImages && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-500/20 flex items-center justify-center"
                  >
                    <Zap className="text-purple-500" size={32} />
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* Code Splitting */}
        <section className="mb-20">
          <SlideIn from="bottom">
            <h2 className="text-3xl font-bold mb-4">Code Splitting</h2>
            <p className="text-foreground/70 mb-6">
              This app uses React.lazy() and Suspense for route-based code splitting
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Home', size: '45 KB' },
              { name: 'Animations', size: '38 KB' },
              { name: 'Performance', size: '32 KB' },
            ].map((route) => (
              <div
                key={route.name}
                className="p-6 bg-foreground/5 rounded-xl border border-foreground/10"
              >
                <h3 className="text-lg font-bold mb-2">{route.name} Route</h3>
                <p className="text-sm text-foreground/70 mb-2">Bundle Size: {route.size}</p>
                <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '70%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practices */}
        <section>
          <SlideIn from="left">
            <h2 className="text-3xl font-bold mb-4">Performance Best Practices</h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Use React.memo for expensive components',
              'Implement useMemo for costly calculations',
              'Apply useCallback for memoized functions',
              'Lazy load routes and heavy components',
              'Optimize images with lazy loading',
              'Use virtual scrolling for long lists',
              'Minimize bundle size with tree-shaking',
              'Monitor Web Vitals (LCP, FID, CLS)',
            ].map((practice, index) => (
              <motion.div
                key={practice}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 bg-foreground/5 rounded-lg border border-foreground/10"
              >
                <Check className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                <span>{practice}</span>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
