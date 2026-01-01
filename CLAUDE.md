# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
```bash
npm run dev          # Start development server on http://localhost:5173
npm run build        # TypeScript compilation + production build to dist/
npm run preview      # Preview production build locally
npm run lint         # Run ESLint (flat config v9)
```

### Build Output
- Production builds go to `dist/` directory
- Build includes manual chunk splitting into: react-vendor, animation-vendor, ui-vendor
- Source maps are disabled in production

## Architecture

### Path Aliases
The project uses `@/` as an alias for `src/` directory (configured in vite.config.ts and tsconfig.json).
Always use `@/` imports instead of relative paths (e.g., `import Layout from '@/components/common/Layout'`).

### Routing Architecture
- React Router v7 with lazy-loaded routes in `App.tsx`
- All pages wrapped in `<Suspense>` with `<Loading />` fallback
- Layout pattern: Single `<Layout />` wraps all routes via nested routing
- 404 handled by catch-all route (`path: '*'`)

### State Management
- **Zustand** store at `src/store/useAppStore.ts`
- Theme state persisted to localStorage via Zustand middleware
- Theme changes directly manipulate `document.documentElement.classList` for dark mode
- Store rehydrates on mount to apply saved theme

### Animation System
Five reusable animation components in `src/components/animations/`:
- All use `react-intersection-observer` for scroll-triggered animations
- All accept `delay`, `duration`, and `className` props
- **FadeIn**: Opacity transitions
- **SlideIn**: Accepts `from` prop (left/right/top/bottom)
- **ScaleIn**: Scale with opacity
- **ParallaxSection**: Uses Framer Motion's `useScroll` and `useTransform`
- **AnimatedText**: Staggered word animations with spring physics

Use these components consistently for scroll animations rather than creating new patterns.

### Smooth Scrolling
- Lenis smooth scroll initialized globally via `useSmoothScroll()` hook in `App.tsx`
- Configured with 1.2s duration and custom easing function
- Runs continuously via `requestAnimationFrame`
- Do not create additional Lenis instances

### Styling System
- **Tailwind CSS v4** with dark mode via `class` strategy
- CSS variables defined in `globals.css`: `--background`, `--foreground`
- Theme colors use HSL: `hsl(var(--background))`
- Custom animations defined in `tailwind.config.js` (fade-in, slide-in, slide-up, scale-in)
- Accessibility: Reduced motion preferences handled in `globals.css` via `@media (prefers-reduced-motion: reduce)`

### Performance Patterns
- All route components are lazy-loaded with `React.lazy()`
- Expensive components use `React.memo` (see ExpensiveComponent in Performance.tsx)
- Heavy calculations wrapped in `useMemo`
- Event handlers use `useCallback` when passed to memoized children
- Images should be lazy-loaded (see patterns in Performance.tsx)

### Accessibility
- Skip-to-main-content link in Layout.tsx (hidden until focused)
- `id="main-content"` on main element for skip link target
- Reduced motion CSS in globals.css disables animations for users with motion preferences
- Navigation supports keyboard navigation with visible focus states

## Component Patterns

### Page Components
Pages are lazy-loaded and wrapped in Suspense. Structure:
```tsx
export default function PageName() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Page content with animation wrappers */}
      </div>
    </div>
  )
}
```

### Common Layout Components
- **Layout**: Wraps Navigation, ScrollProgress, main content, Footer, BackToTop
- **Navigation**: Fixed navbar with mobile menu (AnimatePresence), theme toggle
- **ScrollProgress**: Fixed progress bar using Framer Motion's `scrollYProgress`
- **BackToTop**: Floating button, appears after 500px scroll, uses AnimatePresence

### Section Components
Reusable sections (Hero, Features, TechShowcase) that compose page content. Import and use in page components.

## Deployment

The project is configured for multiple deployment targets:
- **Vercel**: Uses `vercel.json` for SPA routing
- **Netlify**: Uses `netlify.toml` and `public/_redirects` for SPA routing
- **GitHub Pages**: Requires updating `base` path in `vite.config.ts`

For GitHub Pages deployment, add:
```typescript
base: '/repository-name/',
```

## TypeScript Notes

- Strict mode enabled
- All animation components use interface definitions for props
- Framer Motion types are imported from 'framer-motion'
- Zustand store uses TypeScript interface pattern with `create<AppState>()()`
