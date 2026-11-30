import { useEffect, useState } from 'react'
import { contact } from '../data/contact'
import { useLanguage } from '../hooks/useLanguage'
import styles from './Contact.module.css'

function Contact() {
  const { t } = useLanguage()
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) {
      return
    }

    const timeout = window.setTimeout(() => setIsCopied(false), 2000)

    return () => window.clearTimeout(timeout)
  }, [isCopied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setIsCopied(true)
    } catch {
      setIsCopied(false)
    }
  }

  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-title">
      <div className={styles.card}>
        <span className={styles.bars} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>

        <div className={styles.text}>
          <p className={styles.eyebrow}>{t.contact.eyebrow}</p>
          <h2 id="contact-title" className={styles.title}>
            {t.contact.title}
          </h2>
          <p className={styles.subtitle}>{t.contact.text}</p>
        </div>

        <div className={styles.actions}>
          <a href={`mailto:${contact.email}`} className={styles.primary}>
            {t.contact.emailCta}
            <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className={`${styles.secondary} ${styles.copy}`}
            aria-label={`${t.contact.copyEmail} ${contact.email}`}
            onClick={copyEmail}
          >
            <span className={styles.email}>{isCopied ? t.contact.copied : contact.email}</span>
            <span aria-hidden="true">{isCopied ? '✓' : '⧉'}</span>
          </button>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
            aria-label={`${contact.githubLabel} (${t.contact.newTab})`}
          >
            {contact.githubLabel}
            <span aria-hidden="true">↗</span>
          </a>
          <p className={styles.status} role="status">
            {isCopied ? t.contact.copied : ''}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
