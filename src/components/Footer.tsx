import styles from './Footer.module.css'

const EMAIL = 'mimiwritesbooks@icloud.com'
const GOODREADS = 'https://www.goodreads.com/author/show/15893242.Miriam_McNamara'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.name}>Miriam McNamara</span>
            <span className={styles.tagline}>Stories about finding yourself in unexpected places.</span>
            <div className={styles.contact}>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={GOODREADS} target="_blank" rel="noopener noreferrer">
                Goodreads
              </a>
            </div>
          </div>

          <nav className={styles.sections} aria-label="Footer">
            <a href="#books">Books</a>
            <a href="#wip">Work in progress</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Miriam McNamara</span>
          <a href="#top" className={styles.surface}>
            Back to the surface
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
