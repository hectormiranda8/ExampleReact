import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from '@/components/common/Layout'
import Loading from '@/components/common/Loading'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const Home = lazy(() => import('@/pages/Home'))
const Animations = lazy(() => import('@/pages/Animations'))
const Transitions = lazy(() => import('@/pages/Transitions'))
const Performance = lazy(() => import('@/pages/Performance'))
const About = lazy(() => import('@/pages/About'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Suspense fallback={<Loading />}><Home /></Suspense> },
      { path: 'animations', element: <Suspense fallback={<Loading />}><Animations /></Suspense> },
      { path: 'transitions', element: <Suspense fallback={<Loading />}><Transitions /></Suspense> },
      { path: 'performance', element: <Suspense fallback={<Loading />}><Performance /></Suspense> },
      { path: 'about', element: <Suspense fallback={<Loading />}><About /></Suspense> },
      { path: '*', element: <Suspense fallback={<Loading />}><NotFound /></Suspense> },
    ],
  },
])

export default function App() {
  useSmoothScroll()

  return <RouterProvider router={router} />
}
