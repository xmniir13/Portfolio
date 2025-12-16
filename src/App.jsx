import { Routes, Route } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Content from './pages/Content'
import Bio from './pages/Bio'
import Services from './pages/Services'
import logo from './assets/logo.svg'

const VANTA_SOURCES = {
  three: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js',
  vanta: 'https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.24/vanta.net.min.js',
}

const loadScript = (src) =>
  new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => resolve()
    script.onerror = reject
    document.body.appendChild(script)
  })

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const vantaRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let effect
    let cancelled = false

    async function init() {
      try {
        await loadScript(VANTA_SOURCES.three)
        // Wait for THREE to be available on window
        let retries = 0
        while (!window.THREE && retries < 20) {
          await new Promise((resolve) => setTimeout(resolve, 100))
          retries++
        }
        if (!window.THREE) {
          console.error('THREE.js failed to load')
          return
        }
        await loadScript(VANTA_SOURCES.vanta)
        // Wait for VANTA to be available
        retries = 0
        while (!window.VANTA && retries < 20) {
          await new Promise((resolve) => setTimeout(resolve, 100))
          retries++
        }
        if (cancelled || !vantaRef.current || !window.VANTA) return
        effect = window.VANTA.NET({
          el: vantaRef.current,
          THREE: window.THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x0b0c0e,
          backgroundColor: 0xf5f4f0,
          points: 12.0,
          maxDistance: 20.0,
          spacing: 18.0,
        })
        if (!effect) {
          console.warn('Vanta background failed to initialize')
        } else {
          console.info('Vanta background initialized')
        }
      } catch (error) {
        console.error('Failed to load Vanta background', error)
      }
    }

    init()

    return () => {
      cancelled = true
      effect?.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden text-ink">
      <div
        ref={vantaRef}
        className="pointer-events-none fixed inset-0 -z-20 opacity-80"
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-clay/20 backdrop-blur bg-paper-grid bg-[size:32px_32px]" />
      {showIntro && (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 bg-ink text-white">
          <div className="animate-intro space-y-4 text-center">
            <img src={logo} alt="Portfolio Logo" className="mx-auto h-16 w-16" />
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-white/70">
              Welcome
            </p>
            <h1 className="font-display text-3xl">Portfolio</h1>
            <p className="text-sm text-white/70">
              Dine Reda Mounir — Loading portfolio experience…
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="rounded-full border border-white/40 px-6 py-2 text-xs font-mono uppercase tracking-[0.35em] text-white transition hover:bg-white/15"
          >
            Enter
          </button>
        </div>
      )}
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/content" element={<Content />} />
          <Route path="/bio" element={<Bio />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
