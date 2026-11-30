import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { contact } from '../data/contact'
import { useLanguage } from '../hooks/useLanguage'
import styles from './Contact.module.css'

type CopyStatus = 'idle' | 'copied' | 'failed'

async function copyWithClipboardApi(text: string): Promise<boolean> {
  if (!navigator.clipboard) {
    return false
  }

  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

function copyWithSelection(text: string): boolean {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
  }
}

function Contact() {
  const { t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    if (copyStatus === 'idle') {
      return
    }

    const timeout = window.setTimeout(() => setCopyStatus('idle'), 2500)

    return () => window.clearTimeout(timeout)
  }, [copyStatus])

  async function copyEmail(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget
    const copied = (await copyWithClipboardApi(contact.email)) || copyWithSelection(contact.email)
    button.focus()
    setCopyStatus(copied ? 'copied' : 'failed')
  }

  const copyLabel = {
    idle: contact.email,
    copied: t.contact.copied,
    failed: t.contact.copyFailed,
  }[copyStatus]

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
          <button
            type="button"
            className={styles.copy}
            aria-label={`${t.contact.copyEmail} ${contact.email}`}
            onClick={copyEmail}
          >
            <span className={styles.email}>{copyLabel}</span>
            <span aria-hidden="true">{copyStatus === 'copied' ? '✓' : '⧉'}</span>
          </button>
          <p className={styles.status} role="status">
            {copyStatus === 'idle' ? '' : copyLabel}
          </p>
        </div>

        <div className={styles.actions}>
          <a href={`mailto:${contact.email}`} className={styles.primary}>
            {t.contact.emailCta}
            <span aria-hidden="true">→</span>
          </a>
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
        </div>
      </div>
    </section>
  )
}

export default Contact
