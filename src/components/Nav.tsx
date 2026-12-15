import { useEffect, useRef, useState } from 'react'
import styles from './Nav.module.css'

const LINKS = [
  { id: 'books', label: 'Books' },
  { id: 'wip', label: 'Work in progress' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// Sections that count toward a nav link, in page order.
const SECTION_TO_LINK: Record<string, string> = {
  books: 'books',
  wip: 'wip',
  about: 'about',
  contact: 'contact',
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [current, setCurrent] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The current section is the one crossing a thin band just above the middle
  // of the screen. The hero has no link, so nothing is marked there.
  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const id = ['top', ...Object.keys(SECTION_TO_LINK)].find((s) => visible.has(s))
        setCurrent(id ? SECTION_TO_LINK[id] ?? null : null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of ['top', ...Object.keys(SECTION_TO_LINK)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  // Close the phone menu on Escape (focus goes back to the button) or on a tap outside.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [menuOpen])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.wordmark} onClick={handleNavClick}>
          Miriam McNamara
        </a>

        <button
          ref={toggleRef}
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.open : ''}`} />
        </button>

        <nav className={`${styles.links} ${menuOpen ? styles.mobileOpen : ''}`}>
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleNavClick}
              aria-current={current === id ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
