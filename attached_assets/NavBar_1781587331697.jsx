import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './NavBar.module.css'
import PrimaryButton from '../framer/hero/Primary.js'

// ── Replica of the ihukqa-essence-weave Header ────────────────────────────
// Fixed top bar: transparent over the hero, frosted white once scrolled.
// Centered pill nav with an active "pill" highlight, black CTA on the right,
// slide-in drawer on mobile.

const NAV_LINKS = [
  { href: '#', label: 'Home' },
  { href: '#works', label: 'Works' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#blog', label: 'Blog' },
]

const LOGO_URL = 'https://framerusercontent.com/images/1XLy3xIuWgFKhuT3ZsG3PeNoT0.png'

function ArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  )
}

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [active, setActive] = useState('#')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <motion.header
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <nav className={styles.nav}>
        {/* Logo */}
        <a href="#" className={styles.logo} onClick={() => setActive('#')}>
          <img src={LOGO_URL} alt="Cyppher" />
        </a>

        {/* Desktop pill navigation */}
        <div className={styles.pillNav}>
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className={`${styles.pillLink} ${active === link.href ? styles.pillLinkActive : ''}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.06 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Desktop CTA — hidden on mobile */}
        <motion.div
          className={styles.ctaWrap}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
        >
          <PrimaryButton variant="Primary" title="Book a call" link="#contact" />
        </motion.div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Open menu"
          className={styles.burger}
          onClick={() => setIsOpen(true)}
        >
          <MenuIcon />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className={styles.drawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.drawerHeader}>
                <span>Menu</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  className={styles.drawerClose}
                  onClick={() => setIsOpen(false)}
                >
                  <CloseIcon />
                </button>
              </div>

              <nav className={styles.drawerNav}>
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className={`${styles.drawerLink} ${active === link.href ? styles.drawerLinkActive : ''}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => { setActive(link.href); setIsOpen(false) }}
                  >
                    <span>{link.label}</span>
                    <span className={styles.drawerArrow}><ArrowRight size={20} /></span>
                  </motion.a>
                ))}
              </nav>

              <div className={styles.drawerFooter}>
                <PrimaryButton variant="Primary" title="Book a call" link="#contact" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
