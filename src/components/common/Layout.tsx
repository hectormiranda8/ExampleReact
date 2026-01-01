import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'
import Footer from './Footer'
import ScrollProgress from './ScrollProgress'
import BackToTop from './BackToTop'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Skip to main content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-purple-600 focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Navigation />
      <ScrollProgress />
      <main id="main-content" className="pt-16">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
