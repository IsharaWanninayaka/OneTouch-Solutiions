import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Loading from './components/Loading'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Services2 from './components/Services2'
import Contact from './components/Contact'
import GoogleReviews from './components/GoogleReviews'
import Footer from './components/Footer'
import CookieConsent from './pages/CookieConsentBanner'
import ScrollToTop from './components/ScrollToTop'

// Code-split secondary routes to keep initial bundle lean and fast
const GetQuote = lazy(() => import('./pages/GetQuote'))
const MoreAbout = lazy(() => import('./pages/MoreAbout'))
const StartProject = lazy(() => import('./pages/StartProject'))
const ViewOurWork = lazy(() => import('./pages/ViewOurWork'))
const PrivacyPolicy = lazy(() => import('./pages/Privacy&Policy'))
const TermsOfService = lazy(() => import('./pages/TearmsOfService'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))

function RouteFallback() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-blue-500/30 border-t-blue-500 animate-spin" />
        <span className="text-xs font-medium tracking-wider uppercase text-slate-400">Loading</span>
      </div>
    </div>
  )
}

function ScrollManager() {
  const location = useLocation()
  const lastHandledKey = useRef(null)

  useEffect(() => {
    if (lastHandledKey.current === location.key) return
    lastHandledKey.current = location.key

    const targetSelector = location.state?.scrollTo || (location.hash ? location.hash : null)

    if (targetSelector) {
      let attempts = 0
      let rafId = 0

      const scrollToTarget = () => {
        const el = document.querySelector(targetSelector)
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
          return
        }
        attempts += 1
        if (attempts < 15) {
          rafId = window.requestAnimationFrame(scrollToTarget)
        }
      }

      rafId = window.requestAnimationFrame(scrollToTarget)
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId)
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.key, location.pathname, location.hash, location.state])

  return null
}

function AppLayout({ isLoading }) {
  const location = useLocation()
  const isGetQuotePage = location.pathname === '/get-quote'

  return (
    <div className="App bg-slate-950 min-h-screen font-sans text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
      <ScrollManager />

      {/* Main Content Layout */}
      <div className="relative z-10 bg-white">
        {/* Hide header on /get-quote */}
        {!isGetQuotePage && <Header />}
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={
              <main>
                <Hero isLoaded={!isLoading} />
                <Services />
                <Services2 />
                <About />
                <Contact />
                <GoogleReviews />
              </main>
            } />
            <Route path="/get-quote" element={<GetQuote />} />
            <Route path="/more-about" element={<MoreAbout />} />
            <Route path="/start-project" element={<StartProject />} />
            <Route path="/our-work" element={<ViewOurWork />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        {/* Hide footer on /get-quote */}
        {!isGetQuotePage && <Footer />}
        <CookieConsent />
      </div>

      {/* Global floating scroll button */}
      <ScrollToTop />
    </div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false
    const isHome = window.location.pathname === '/'
    const alreadySeen = window.sessionStorage?.getItem('ots_intro_seen') === '1'
    return isHome && !alreadySeen
  })

  const handleLoadingComplete = () => {
    try {
      window.sessionStorage?.setItem('ots_intro_seen', '1')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setIsLoading(false)
  }

  return (
    <Router>
      {isLoading && <Loading duration={1400} onComplete={handleLoadingComplete} />}
      <AppLayout isLoading={isLoading} />
    </Router>
  )
}

export default App
