import styles from "./privacy-link.module.css"

export function PrivacyLink() {
  return (
    <a className={styles.link} href="/privacy" target="_blank" rel="noopener noreferrer">
      Privacy Policy<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
