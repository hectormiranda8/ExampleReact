# Modern React Showcase

A comprehensive showcase of modern React development practices featuring cutting-edge animations, transitions, and performance optimizations built with React 18, TypeScript, and Framer Motion.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss)

## Features

- Beautiful Animations - Powered by Framer Motion with spring physics
- Lightning Fast - Built with Vite for instant HMR and optimized builds
- Dark Mode - Elegant theme switching with system preference detection
- Fully Responsive - Works seamlessly on all devices
- Accessible - WCAG compliant with keyboard navigation support
- Optimized Performance - Code splitting, lazy loading, and memoization
- TypeScript - Full type safety throughout the codebase
- Smooth Scrolling - Butter-smooth experience with Lenis

## Tech Stack

### Core
- **React 18.3** - Concurrent rendering, Suspense, transitions
- **TypeScript 5.x** - Type-safe development
- **Vite 6.x** - Next-generation build tool

### Styling & UI
- **Tailwind CSS 4.x** - Utility-first CSS framework
- **Framer Motion 11.x** - Production-ready animations
- **Lucide React** - Beautiful, consistent icons

### Routing & State
- **React Router v7** - Modern routing solution
- **Zustand 5.x** - Lightweight state management
- **TanStack Query** - Powerful data fetching (if needed)

### Additional
- **Lenis** - Smooth scrolling library
- **React Intersection Observer** - Scroll-triggered animations

## Installation

### Prerequisites
- Node.js 18+ (developed with v22.21.0)
- npm 9+ or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ExampleReact
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
ExampleReact/
├── src/
│   ├── components/
│   │   ├── animations/      # Reusable animation components
│   │   │   ├── FadeIn.tsx
│   │   │   ├── SlideIn.tsx
│   │   │   ├── ScaleIn.tsx
│   │   │   ├── ParallaxSection.tsx
│   │   │   └── AnimatedText.tsx
│   │   ├── common/          # Layout components
│   │   │   ├── Layout.tsx
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   └── BackToTop.tsx
│   │   └── sections/        # Page sections
│   │       ├── Hero.tsx
│   │       ├── Features.tsx
│   │       └── TechShowcase.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useSmoothScroll.ts
│   │   └── useTheme.ts
│   ├── pages/               # Route pages
│   │   ├── Home.tsx
│   │   ├── Animations.tsx
│   │   ├── Transitions.tsx
│   │   ├── Performance.tsx
│   │   └── About.tsx
│   ├── store/               # State management
│   │   └── useAppStore.ts
│   ├── styles/              # Global styles
│   │   └── globals.css
│   ├── App.tsx              # Root component
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies

```

## Key Features Explained

### Animation Components

Reusable animation primitives built with Framer Motion:

- **FadeIn** - Smooth opacity transitions
- **SlideIn** - Slide from any direction (left, right, top, bottom)
- **ScaleIn** - Scale with opacity
- **ParallaxSection** - Scroll-based parallax effects
- **AnimatedText** - Staggered text reveal animations

### Pages

1. **Home** - Landing page with hero, features, and tech showcase
2. **Animations** - Interactive animation demonstrations
3. **Transitions** - React 18 concurrent features showcase
4. **Performance** - Optimization techniques and examples
5. **About** - Project information and technology stack

### Performance Optimizations

- Route-based code splitting with React.lazy()
- Component memoization with React.memo, useMemo, useCallback
- Lazy loading for images and heavy components
- Optimized bundle with manual chunk splitting
- Smooth animations with GPU acceleration

## Deployment

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist/` folder to [Netlify](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Update `vite.config.ts` base path:
   ```typescript
   export default defineConfig({
     base: '/repository-name/',
     // ... rest of config
   })
   ```

2. Build and deploy:
   ```bash
   npm run build
   # Deploy dist/ folder to gh-pages branch
   ```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for learning and inspiration!

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Contact

For questions or feedback, please open an issue on GitHub.

---

Built with React 18, TypeScript, and Framer Motion
