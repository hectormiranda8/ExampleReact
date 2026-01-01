import FadeIn from '@/components/animations/FadeIn'
import { motion } from 'framer-motion'

const technologies = [
  { name: 'React 18', color: '#61DAFB' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Vite', color: '#646CFF' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'Framer Motion', color: '#FF0055' },
  { name: 'React Router', color: '#CA4245' },
  { name: 'Zustand', color: '#433E38' },
  { name: 'Lenis', color: '#8B5CF6' },
]

export default function TechShowcase() {
  return (
    <section className="py-20 bg-foreground/5">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powered by Industry-Leading Tools
          </h2>
          <p className="text-lg text-foreground/70">
            Built with the most popular and powerful technologies
          </p>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="px-6 py-3 rounded-full border-2 font-semibold cursor-pointer"
              style={{ borderColor: tech.color, color: tech.color }}
            >
              {tech.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
