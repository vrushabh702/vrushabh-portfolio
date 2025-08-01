"use client"

import React, { useState } from "react"
import { useRouter, usePathname } from "next/navigation"

interface NavLink {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Pricing", href: "pricing" },
  { label: "Blog", href: "blogs" },
]

interface HeaderSectionProps {}

const HeaderSection: React.FC<HeaderSectionProps> = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const isContactActive = pathname === "/contact"

  const handleNavigation = (href: string) => {
    setMenuOpen(false)
    router.push(`/${href}`)
  }

  // Can be swapped with a logo image if needed:
  const Logo = (
    <div
      className="flex items-center gap-2 cursor-pointer"
      onClick={() => {
        setMenuOpen(false)
        router.push("/")
      }}
      tabIndex={0}
      role="button"
      aria-label="Go to home"
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && router.push("/")
      }
    >
      <span className="text-[#EF6D58] text-2xl">🏠</span>
      <span className="h4">Personal</span>
    </div>
  )

  return (
    <header className="theme-dark w-full">
      {/* Header Container */}
      <div
        className="
        max-w-7xl mx-auto
        flex items-center justify-between
        px-4 sm:px-6 lg:px-8
        py-4 sm:py-6
        relative
      "
      >
        {/* Left: Logo */}
        {Logo}

        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center justify-center">
          <ul className="flex gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === `/${link.href}`
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className={`
                      transition-colors duration-300 text-small
                      ${isActive ? "text-[#EF6D58] font-bold underline" : ""}
                      hover:text-[#EF6D58]
                    `}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Desktop Contact Button */}
        <div className="hidden md:block ml-6">
          <button
            className={`
              button-secondary transition-colors duration-300
              ${isContactActive ? "text-[#EF6D58]" : ""}
            `}
            onClick={() => router.push("/contact")}
          >
            Contact
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex items-center p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <svg width={28} height={28} viewBox="0 0 20 20" fill="none">
              <line
                x1="5"
                y1="5"
                x2="15"
                y2="15"
                stroke="#EF6D58"
                strokeWidth={2}
                strokeLinecap="round"
              />
              <line
                x1="15"
                y1="5"
                x2="5"
                y2="15"
                stroke="#EF6D58"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width={28} height={28} viewBox="0 0 20 20" fill="none">
              <rect x="3" y="6" width="14" height="2.2" rx="1" fill="#EF6D58" />
              <rect
                x="3"
                y="11.8"
                width="14"
                height="2.2"
                rx="1"
                fill="#EF6D58"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden fixed inset-0 z-40 bg-black/60
          transition-all duration-300
          ${
            menuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <aside
        className={`
          md:hidden fixed top-0 right-0 z-50
          h-full w-64
          bg-[#333] theme-dark shadow-lg
          flex flex-col px-8 py-6 gap-6
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
        tabIndex={-1}
        aria-modal="true"
        role="dialog"
      >
        {/* Mobile Logo */}
        <div className="mb-6">{Logo}</div>

        <nav>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === `/${link.href}`
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className={`
                      transition-colors duration-200 text-lg text-left w-full
                      ${isActive ? "text-[#EF6D58] font-bold underline" : ""}
                      hover:text-[#EF6D58]
                    `}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          className={`
            mt-8 button-secondary w-full
            ${isContactActive ? "text-[#EF6D58]" : ""}
          `}
          onClick={() => handleNavigation("contact")}
        >
          Contact
        </button>
      </aside>
    </header>
  )
}

export default HeaderSection
