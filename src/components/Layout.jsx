import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="studio-grain" aria-hidden="true" />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
