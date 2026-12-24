import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import VerityPage from './pages/VerityPage.jsx'
import MemAgePage from './pages/MemAgePage.jsx'
import EdgePage from './pages/EdgePage.jsx'
import TheCoversPage from './pages/TheCoversPage.jsx'
import GestaltPage from './pages/GestaltPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ExperiencePage from './pages/ExperiencePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ResumePage from './pages/ResumePage.jsx'
import AchievementsPage from './pages/AchievementsPage.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function NotFoundPage() {
  return (
    <>
      <title>404 — Krish Sharma</title>
      <section className="mx-auto max-w-editorial px-5 py-36 sm:px-8 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-wider text-amber">404</p>
        <h1 className="page-title mt-3 text-ink">Page not found.</h1>
        <p className="mt-4 max-w-md text-secondary">
          This route doesn&apos;t exist. Head back to the homepage to explore my work.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Back home
        </Link>
      </section>
    </>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <Layout>
      <ScrollToTop />
      <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/verity" element={<VerityPage />} />
          <Route path="/projects/memage" element={<MemAgePage />} />
          <Route path="/projects/edge" element={<EdgePage />} />
          <Route path="/projects/the-covers" element={<TheCoversPage />} />
          <Route path="/projects/gestalt" element={<GestaltPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Layout>
  )
}
