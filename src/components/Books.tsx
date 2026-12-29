import { useState } from 'react'
import styles from './Books.module.css'
import { Bubbles, WaveDivider } from './Water'

interface Book {
  title: string
  year: number
  publisher: string
  synopsis: string
  award: string
  awardBody: string
  goodreadsUrl: string
  bookshopUrl: string
  coverUrl: string
  coverAlt: string
}

const publishedBooks: Book[] = [
  {
    title: 'The Unbinding of Mary Reade',
    year: 2018,
    publisher: 'Sky Pony Press',
    synopsis:
      "There's no place for a girl in Mary's world — not in the home of her desperate, drunken mother, nor in the household of her wealthy grandmother, where no girl can be named heir. Disguised as a boy, Mary makes her living at sea. When pirates attack her ship and she spots a woman standing unafraid on the deck, gun and sword in hand, she turns her weapon on her own captain — and earns herself a place among Calico Jack's crew alongside the legendary Anne Bonny. Smitten and terrified in equal measure, Mary must decide what she's willing to risk for love and for her own unbinding.",
    award: 'Gold Medal, YA Fiction',
    awardBody: 'Independent Publisher Book Awards (IPPY)',
    goodreadsUrl:
      'https://www.goodreads.com/book/show/32295460-the-unbinding-of-mary-reade',
    bookshopUrl:
      'https://bookshop.org/p/books/the-unbinding-of-mary-reade-miriam-mcnamara/9d2dd660b894d267',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781510727052-L.jpg',
    coverAlt: 'Cover of The Unbinding of Mary Reade',
  },
  {
    title: 'An Impossible Distance to Fall',
    year: 2019,
    publisher: 'Sky Pony Press',
    synopsis:
      "It's 1930, and Birdie Williams's charmed life has crashed along with the stock market. Her father has vanished after his bank failed, and with it everyone's savings. A talented dancer with more impulse than sense, Birdie joins a barnstorming circus — she'll wing-walk across the Midwest and find her father in Chicago. But the circus is full of people she's never had to reckon with before, and June, the quiet stunt pilot who keeps saving her life, is becoming impossible to ignore. A story about privilege, love, and learning who you are when everything else falls away.",
    award: 'Bronze Medal, YA Fiction',
    awardBody: 'Independent Publisher Book Awards (IPPY)',
    goodreadsUrl:
      'https://www.goodreads.com/book/show/35217473-an-impossible-distance-to-fall',
    bookshopUrl:
      'https://bookshop.org/p/books/an-impossible-distance-to-fall-miriam-mcnamara/9781510735453',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781510735453-L.jpg',
    coverAlt: 'Cover of An Impossible Distance to Fall',
  },
]

function BookCover({ book }: { book: Book }) {
  // Duplicate of the "Buy on Bookshop.org" button for mouse and touch, so it is
  // kept out of the tab order and hidden from screen readers.
  return (
    <a href={book.bookshopUrl} target="_blank" rel="noopener noreferrer" className={styles.coverLink} tabIndex={-1} aria-hidden="true">
    <div className={styles.cover}>
      <span className={styles.coverFallback}>{book.title}</span>
      <img
        src={book.coverUrl}
        alt={book.coverAlt}
        className={styles.coverImg}
        onError={(e) => e.currentTarget.remove()}
      />
    </div>
    </a>
  )
}

function BookCard({ book }: { book: Book }) {
  const [expanded, setExpanded] = useState(false)
  const summaryId = `summary-${book.title.toLowerCase().replace(/\W+/g, '-')}`

  return (
    <article className={`${styles.card} reveal`}>
      <BookCover book={book} />
      <div className={styles.cardBody}>
        <h3 className={styles.bookTitle}>{book.title}</h3>
        <p className={styles.meta}>
          {book.year} · {book.publisher}
        </p>
        <p className={styles.award}>
          {/* Medal on its own line, so every card's award wraps in the same place. */}
          <span>
            {book.award}
            <br />
            {book.awardBody}
          </span>
        </p>
        {/* Collapsed, the summary is cut to the same few lines on every card
            (ending in an ellipsis) so the buttons line up across cards. */}
        <p id={summaryId} className={`${styles.synopsis} ${expanded ? '' : styles.clamped}`}>
          {book.synopsis}
        </p>
        <button
          type="button"
          className={styles.moreToggle}
          aria-expanded={expanded}
          aria-controls={summaryId}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'Read more'}
          <svg className={styles.moreIcon} viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className={styles.links}>
          <a href={book.goodreadsUrl} target="_blank" rel="noopener noreferrer" className={styles.linkSecondary}>
            Add on Goodreads
          </a>
          <a href={book.bookshopUrl} target="_blank" rel="noopener noreferrer" className={styles.linkPrimary}>
            Buy on Bookshop.org
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Books() {
  return (
    <>
      <section className={styles.section} id="books">
        <Bubbles count={7} variant="light" duration={[8, 6]} seed={3} className={styles.bubbles} />
        <div className="container">
          <h2 className={`section-heading ${styles.heading} reveal`}>Books</h2>

          <div className={styles.grid}>
            {publishedBooks.map((book) => (
              <BookCard key={book.title} book={book} />
            ))}
          </div>
        </div>
      </section>

      <WaveDivider back="#7fb8db" front="#1d5a85" seed={0} />
      <section className={styles.deepwater} id="wip">
        <div className={styles.caustics} aria-hidden="true" />
        <Bubbles count={14} variant="dark" duration={[14, 16]} seed={11} className={styles.deepBubbles} />
        <div className="container" style={{ position: 'relative' }}>
          <h2 className={`section-heading ${styles.wipHeading} reveal`}>Work in progress</h2>
          <div className={`${styles.wipFeature} reveal`}>
            <div>
              <p className={styles.kicker}>Adult sapphic romantasy</p>
              <h3 className={styles.wipTitle}>The Unsound Sea</h3>
              <p className={styles.wipDesc}>
                A storm-singing sailor falls for the amphibious girl that saves her life, but they
                are on opposite sides of a war over a sea being strip-mined to silence. Each holds
                what the other needs to win, and must choose between her people and each other.
              </p>
              <a href="#contact" className={styles.wipCta}>
                Learn more
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className={styles.ripples} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <b />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
