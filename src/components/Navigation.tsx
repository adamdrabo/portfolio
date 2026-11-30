import { useEffect, useRef, useState } from 'react'
import { contact } from '../data/contact'
import { useLanguage } from '../hooks/useLanguage'
import LanguageSwitcher from './LanguageSwitcher'
import styles from './Navigation.module.css'

function Navigation() {
  const { t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
        burgerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (isMenuOpen) {
      firstLinkRef.current?.focus()
    }
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logo} onClick={closeMenu}>
          <span className={styles.mark} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          adam drabo
        </a>

        <nav aria-label={t.nav.mainLabel} className={styles.nav}>
          <ul id="main-menu" className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}>
            <li>
              <a ref={firstLinkRef} href="#work" className={styles.link} onClick={closeMenu}>
                {t.nav.achievements}
              </a>
            </li>
            <li>
              <a href="#about" className={styles.link} onClick={closeMenu}>
                {t.nav.about}
              </a>
            </li>
            {contact.cvUrl && (
              <li>
                <a href={contact.cvUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {t.nav.cv}
                </a>
              </li>
            )}
            <li>
              <a href="#contact" className={styles.link} onClick={closeMenu}>
                {t.nav.contact}
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <button
            ref={burgerRef}
            type="button"
            className={styles.burger}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navigation