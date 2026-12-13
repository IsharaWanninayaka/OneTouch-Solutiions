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
import SEO from './components/SEO'
import SnowEffect from './components/SnowEffect'

// Seasonal Snowfall Toggle: set to `false` to disable snow effect across the entire site
const ENABLE_SNOW = true;

// Code-split secondary routes to keep initial bundle lean and fast
const GetQuote = lazy(() => import('./pages/GetQuote'))
const MoreAbout = lazy(() => import('./pages/MoreAbout'))
const Careers = lazy(() => import('./pages/Careers'))
const Products = lazy(() => import('./pages/Products'))
const ClientReviews = lazy(() => import('./pages/ClientReviews'))
const StartProject = lazy(() => import('./pages/StartProject'))
const Insights = lazy(() => import('./pages/Insights'))
const InsightDetail = lazy(() => import('./pages/InsightDetail'))
const PrivacyPolicy = lazy(() => import('./pages/Privacy&Policy'))
const SecurityPolicy = lazy(() => import('./pages/SecurityPolicy'))
const LegalPolicy = lazy(() => import('./pages/LegalPolicy'))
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
  return (
    <div className="App bg-slate-950 min-h-screen font-sans text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
      <ScrollManager />

      {/* Main Content Layout */}
      <div className="relative z-10 bg-white">
        <Header />
        <Suspense fallback={<RouteFallback />}>

          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <SEO
                    title="OneTouch Solutions | Software Development & Digital Solutions"
                    description="OneTouch Solutions delivers modern software development, mobile applications, web solutions and digital services for businesses."
                    path="/"
                  />
                  <main>
                    <Hero isLoaded={!isLoading} />
                    <Services />
                    <Services2 />
                    <About />
                    <Contact />
                    <GoogleReviews />
                  </main>
                </>
              }
            />

            {/* Get a Quote */}
            <Route
              path="/get-quote"
              element={
                <>
                  <SEO
                    title="Get a Quote | OneTouch Solutions"
                    description="Request a quotation for your software development, mobile application or web development project."
                    path="/get-quote"
                  />
                  <GetQuote />
                </>
              }
            />

            {/* About */}
            <Route
              path="/more-about"
              element={
                <>
                  <SEO
                    title="About Us | OneTouch Solutions"
                    description="Learn more about OneTouch Solutions, our team, our approach and the digital solutions we provide."
                    path="/more-about"
                  />
                  <MoreAbout />
                </>
              }
            />

            {/* Careers */}
            <Route
              path="/careers"
              element={
                <>
                  <SEO
                    title="Careers | OneTouch Solutions"
                    description="Explore open software engineering, mobile development, IoT hardware, and UI/UX design roles at OneTouch Solutions."
                    path="/careers"
                  />
                  <Careers />
                </>
              }
            />

            {/* Products */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<Products />} />

            {/* Hidden Shareable Client Review Submission Route (not linked in navigation) */}
            <Route
              path="/clientreviews"
              element={
                <>
                  <SEO
                    title="Share Your Review | OneTouch Solutions"
                    description="Submit your client review and rating for OneTouch Solutions."
                    path="/clientreviews"
                    noIndex={true}
                  />
                  <ClientReviews />
                </>
              }
            />

            {/* Start a Project */}
            <Route
              path="/start-project"
              element={
                <>
                  <SEO
                    title="Start Your Project | OneTouch Solutions"
                    description="Start your next software development project with OneTouch Solutions. Tell us about your requirements."
                    path="/start-project"
                  />
                  <StartProject />
                </>
              }
            />

            {/* Insights */}
            <Route
              path="/insights"
              element={
                <>
                  <SEO
                    title="Insights | OneTouch Solutions"
                    description="Explore engineering insights, architectural guides, and technology articles across AI & ML, Software Engineering, IoT, and Digital Transformation."
                    path="/insights"
                  />
                  <Insights />
                </>
              }
            />

            {/* Insight Article Detail */}
            <Route path="/insights/:slug" element={<InsightDetail />} />

            {/* Legacy Our Work Redirect */}
            <Route path="/our-work" element={<Navigate to="/insights" replace />} />

            {/* Privacy Policy */}
            <Route
              path="/privacy-policy"
              element={
                <>
                  <SEO
                    title="Privacy Policy | OneTouch Solutions"
                    description="Read the OneTouch Solutions privacy policy to understand how information is collected and handled."
                    path="/privacy-policy"
                  />
                  <PrivacyPolicy />
                </>
              }
            />

            {/* Security Policy */}
            <Route
              path="/security-policy"
              element={
                <>
                  <SEO
                    title="Security Policy | OneTouch Solutions"
                    description="Learn about OneTouch Solutions security standards, encryption practices, infrastructure hardening, and vulnerability disclosure."
                    path="/security-policy"
                  />
                  <SecurityPolicy />
                </>
              }
            />

            {/* Terms of Service */}
            <Route
              path="/terms-of-service"
              element={
                <>
                  <SEO
                    title="Terms of Service | OneTouch Solutions"
                    description="Review the terms and conditions governing the use of OneTouch Solutions services."
                    path="/terms-of-service"
                  />
                  <TermsOfService />
                </>
              }
            />

            {/* Cookie Policy */}
            <Route
              path="/cookie-policy"
              element={
                <>
                  <SEO
                    title="Cookie Policy | OneTouch Solutions"
                    description="Learn how OneTouch Solutions uses cookies and similar technologies on its website."
                    path="/cookie-policy"
                  />
                  <CookiePolicy />
                </>
              }
            />

            {/* Legal Policy */}
            <Route
              path="/legal-policy"
              element={
                <>
                  <SEO
                    title="Legal Policy | OneTouch Solutions"
                    description="Review the OneTouch Solutions corporate legal notice, intellectual property, and compliance policy."
                    path="/legal-policy"
                  />
                  <LegalPolicy />
                </>
              }
            />

            {/* Unknown Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </Suspense>
        <Footer />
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
      <SnowEffect enabled={ENABLE_SNOW} />
      <AppLayout isLoading={isLoading} />
    </Router>
  )
}

export default App
