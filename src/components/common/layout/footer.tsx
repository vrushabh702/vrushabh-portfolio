"use client"

import React from "react"
import { useRouter } from "next/navigation"

// --- Interfaces ---
interface FooterLink {
  label: string
  href: string
  external?: boolean
}
interface FooterSection {
  title: string
  links: FooterLink[]
}
interface SocialLink {
  icon: React.ReactNode
  label: string
  href: string
  external?: boolean
}

const footerSections: FooterSection[] = [
  {
    title: "Menu",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Design", href: "/services#design" },
      { label: "Development", href: "/services#development" },
      { label: "Marketing", href: "/services#marketing" },
      { label: "See More", href: "/services" },
    ],
  },
]

const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://facebook.com/",
    external: true,
    icon: (
      <svg width="20" height="20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="#EF6D58" />
        <path
          d="M10.8 16V10.6h1.5l.2-1.7h-1.7V8.1c0-.5.2-.7.8-.7h.9V5.7c-.2 0-.7-.1-1.4-.1C9.3 5.6 8.6 6.4 8.6 7.8v1.1H7.1v1.7h1.4v5.4h2.3z"
          fill="#fff"
        />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com/",
    external: true,
    icon: (
      <svg width="20" height="20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="#EF6D58" />
        <path
          d="M15.4 7.8c0 .1 0 .2 0 .3 0 3-2.3 6.5-6.5 6.5-1.3 0-2.4-.4-3.3-1.1.2 0 .4.1.7.1 1.1 0 2.2-.4 3-1.1-.9 0-1.6-.6-1.9-1.3.2 0 .4.1.6.1.3 0 .5 0 .7-.1-1-.2-1.6-1-1.6-1.9v0c.3.2.7.3 1 .3-.6-.4-1-.9-1-.8 0-.1.1-.1.1-.1.2.2.5.4.8.5.3.1.5.1.8.1-.9-.6-1.4-1.6-1.4-2.8 0-.6.1-1.3.3-1.8 1.1 1.4 2.7 2.3 4.5 2.5-.1-.4-.1-.8-.1-1.2 0-1.7 1.4-3 3-3 .9 0 1.8.4 2.4 1 .7-.1 1.3-.4 1.8-.7-.2.7-.7 1.2-1.3 1.6.6-.1 1.2-.2 1.8-.5-.4.5-.9 1-1.4 1.4z"
          fill="#fff"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    external: true,
    icon: (
      <svg width="20" height="20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="#EF6D58" />
        <rect x="6" y="6" width="8" height="8" rx="2" fill="#fff" />
        <circle cx="10" cy="10" r="2" fill="#EF6D58" />
        <circle cx="12.5" cy="7.5" r="0.7" fill="#EF6D58" />
      </svg>
    ),
  },
]

const legalLinks: FooterLink[] = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
]

const Footer: React.FC = () => {
  const router = useRouter()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="theme-dark pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-0 items-start">
          {/* Brand */}
          <div className="mb-8 md:mb-0 min-w-[160px]">
            <span className="h4 block mb-2">Personal</span>
          </div>

          {/* Sections (Menu/Service) */}
          <div className="flex flex-col sm:flex-row gap-8 flex-1 justify-between">
            {footerSections.map((section) => (
              <div key={section.title}>
                <span className="text-sm font-semibold text-[#EF6D58] uppercase tracking-[3px] mb-4 block">
                  {section.title}
                </span>
                <ul className="flex flex-col gap-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() =>
                          link.external
                            ? window.open(link.href, "_blank")
                            : router.push(link.href)
                        }
                        className="text-small hover:underline transition-colors text-left"
                        aria-label={link.label}
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex flex-row gap-4 mt-8 md:mt-0 items-center">
            {socialLinks.map((social) => (
              <button
                key={social.label}
                aria-label={social.label}
                onClick={() =>
                  social.external
                    ? window.open(social.href, "_blank", "noopener,noreferrer")
                    : router.push(social.href)
                }
                className="focus:outline-none"
                tabIndex={0}
                type="button"
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Divider line */}
        <div className="my-8 h-px bg-white/10" />

        {/* Legal row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-small text-[rgba(255,255,255,0.64)]">
          <div>
            Copyright © {currentYear} Laaqiq.
            <span className="hidden sm:inline"> All Rights Reserved.</span>
          </div>
          <div className="flex gap-4">
            {legalLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => router.push(link.href)}
                className="hover:underline transition-colors"
                type="button"
                aria-label={link.label}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
