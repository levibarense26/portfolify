'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function SiteHeader() {
  const pathname = usePathname()
  const links = [
    { href: '/', label: 'Projects', active: pathname === '/' || pathname.startsWith('/case-studies/') },
    { href: '/about', label: 'About', active: pathname === '/about' },
    { href: '/skills-experience', label: 'Skills & Experience', active: pathname === '/skills-experience' },
  ]

  return (
    <header className="portfolio-header">
      <div className="portfolio-identity-links">
        <Link className="portfolio-brand" href="/">Levi Barense</Link>
        <span aria-hidden="true">|</span>
        <a href="https://drive.google.com/file/d/175rD8HNKaZ_zV-nFbyrx2InVhpro5agc/view?usp=sharing" target="_blank" rel="noopener noreferrer">Resume</a>
        <a href="https://www.linkedin.com/in/levi-barense/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.active ? 'page' : undefined}
            onClick={link.href === '/' ? () => window.dispatchEvent(new Event('portfolio-projects')) : undefined}
          >
            {link.label}
          </Link>
        ))}
        <span className="contact-nav">
          <span aria-hidden="true">|</span>
          <a href="mailto:levi@barense.com">Contact</a>
        </span>
      </nav>
    </header>
  )
}
