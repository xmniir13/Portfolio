import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'

const links = [
  { path: '/', label: 'Home' },
  { path: '/content', label: 'Content' },
  { path: '/bio', label: 'Bio' },
  { path: '/services', label: 'Services' },
]

const navLinkClass =
  'text-xs font-mono uppercase tracking-[0.35em] transition-colors duration-200'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <NavLink
          to="/"
          className="flex items-center gap-3 font-display text-xl font-semibold tracking-tight text-ink"
          onClick={closeMenu}
        >
          <img src={logo} alt="Portfolio Logo" className="h-8 w-8" />
          <span>Portfolio</span>
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${navLinkClass} ${
                  isActive
                    ? 'text-ink'
                    : 'text-ink/50 hover:text-ink hover:underline'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-ink md:hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-black/10 bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `${navLinkClass} py-2 ${
                    isActive
                      ? 'text-ink'
                      : 'text-ink/50 hover:text-ink hover:underline'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

