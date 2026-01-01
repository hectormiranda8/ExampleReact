import FadeIn from '@/components/animations/FadeIn'
import SlideIn from '@/components/animations/SlideIn'
import { Github, ExternalLink } from 'lucide-react'

export default function About() {
  const technologies = [
    { name: 'React 18', description: 'Concurrent rendering & Suspense' },
    { name: 'TypeScript 5', description: 'Type-safe development' },
    { name: 'Vite 6', description: 'Lightning-fast build tool' },
    { name: 'Tailwind CSS 4', description: 'Utility-first styling' },
    { name: 'Framer Motion', description: 'Production-ready animations' },
    { name: 'React Router v7', description: 'Modern routing solution' },
    { name: 'Zustand', description: 'Lightweight state management' },
    { name: 'Lenis', description: 'Smooth scrolling library' },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <FadeIn>
          <h1 className="text-5xl font-bold mb-4 text-center">About This Project</h1>
          <p className="text-xl text-foreground/70 text-center mb-12">
            A modern React showcase demonstrating cutting-edge web development
          </p>
        </FadeIn>

        <SlideIn from="bottom">
          <section className="mb-12 p-8 bg-foreground/5 rounded-2xl border border-foreground/10">
            <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
            <p className="text-foreground/70 mb-4">
              This project is a comprehensive showcase of modern React development practices,
              featuring the latest technologies and techniques from 2025. It demonstrates
              advanced animation patterns, performance optimization strategies, and contemporary
              UI/UX design principles.
            </p>
            <p className="text-foreground/70">
              Built with TypeScript for type safety, Vite for blazing-fast development,
              and Tailwind CSS for rapid styling, this project represents current best
              practices in frontend development.
            </p>
          </section>
        </SlideIn>

        <SlideIn from="left">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Technology Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="p-4 bg-foreground/5 rounded-lg border border-foreground/10 hover:border-purple-500/50 transition-colors"
                >
                  <h3 className="text-lg font-bold mb-1">{tech.name}</h3>
                  <p className="text-sm text-foreground/70">{tech.description}</p>
                </div>
              ))}
            </div>
          </section>
        </SlideIn>

        <SlideIn from="right">
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Features</h2>
            <ul className="space-y-3">
              {[
                'Responsive design that works on all devices',
                'Dark/light theme with system preference detection',
                'Smooth page transitions and micro-interactions',
                'Optimized performance with code splitting',
                'Accessible components following WCAG guidelines',
                'Type-safe codebase with TypeScript',
                'Modern animation techniques with Framer Motion',
                'Butter-smooth scrolling with Lenis',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/70">{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </SlideIn>

        <FadeIn>
          <section className="text-center p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
            <h2 className="text-2xl font-bold mb-4">Get Started</h2>
            <p className="text-foreground/70 mb-6">
              Explore the source code and learn from this modern React implementation
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/10 hover:bg-foreground/20 rounded-lg transition-colors"
              >
                <Github size={20} />
                View on GitHub
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                <ExternalLink size={20} />
                Explore Demos
              </a>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  )
}
