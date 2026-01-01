import { Code2, Zap, Palette, Boxes, Gauge, Sparkles } from 'lucide-react'
import FadeIn from '@/components/animations/FadeIn'
import SlideIn from '@/components/animations/SlideIn'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Code2,
    title: 'Modern React 18',
    description: 'Built with the latest React features including concurrent rendering, Suspense, and automatic batching.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized with Vite for instant HMR and blazing-fast builds with code splitting and lazy loading.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Palette,
    title: 'Beautiful Animations',
    description: 'Smooth, performant animations using Framer Motion with spring physics and gesture support.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Boxes,
    title: 'Component Library',
    description: 'Reusable animation components with TypeScript support for consistent, maintainable code.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Gauge,
    title: 'Optimized Performance',
    description: 'Best practices for performance including memoization, virtual scrolling, and Web Vitals monitoring.',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Sparkles,
    title: 'Dark Mode',
    description: 'Elegant dark mode with system preference detection and smooth transitions between themes.',
    color: 'from-indigo-500 to-purple-500',
  },
]

export default function Features() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built with Modern Technologies
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            A showcase of cutting-edge web development techniques and best practices
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <SlideIn key={feature.title} from="bottom" delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="group p-6 rounded-2xl bg-foreground/5 border border-foreground/10 hover:border-foreground/20 transition-all duration-300 hover:shadow-xl"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-2.5 mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </motion.div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  )
}
