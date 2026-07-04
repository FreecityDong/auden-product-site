import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import DemoPage from './pages/DemoPage'
import HomePage from './pages/HomePage'
import ImpactPage from './pages/ImpactPage'
import ProblemPage from './pages/ProblemPage'
import RoadmapPage from './pages/RoadmapPage'
import SolutionPage from './pages/SolutionPage'
import TeamPage from './pages/TeamPage'
import TechnologyPage from './pages/TechnologyPage'

function RouteEffects() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealItems = document.querySelectorAll('.reveal')

    revealItems.forEach((item) => item.classList.remove('is-visible'))

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [location.pathname])

  return null
}

function App() {
  return (
    <HashRouter>
      <RouteEffects />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="problem" element={<ProblemPage />} />
          <Route path="solution" element={<SolutionPage />} />
          <Route path="demo" element={<DemoPage />} />
          <Route path="technology" element={<TechnologyPage />} />
          <Route path="impact" element={<ImpactPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
