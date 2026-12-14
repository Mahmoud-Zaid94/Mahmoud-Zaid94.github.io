import { useEffect, useState } from 'react';

import { Icon } from '../../components/Icon/Icon';
import { Section } from '../../components/Section/Section';
import { PROFILE } from '../../data/profile';
import { useLanguage } from '../../i18n/context';
import styles from './Contact.module.scss';

function copyWithSelection(text: string): boolean {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  // Deprecated, but still the only option when the clipboard API is blocked.
  const copied = document.execCommand('copy');
  field.remove();
  return copied;
}

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  // "Copied" goes back to "Copy" after two seconds.
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      // The clipboard API can be blocked (older browsers, some embedded views).
      // Fall back to the old way: select the text in a hidden field and copy it.
      setCopied(copyWithSelection(PROFILE.email));
    }
  }

  return (
    <Section id="contact" title={t.contact.title}>
      <div className={styles.card} data-reveal>
        <p className={styles.heading}>{t.contact.heading}</p>
        <p className={styles.intro}>{t.contact.intro}</p>

        <div className={styles.emailRow}>
          <a href={`mailto:${PROFILE.email}`} className={styles.email} dir="ltr">
            <Icon name="mail" size={22} />
            {PROFILE.email}
          </a>
          <button
            type="button"
            className={styles.copy}
            onClick={copyEmail}
            aria-label={t.contact.copyLabel}
          >
            <Icon name={copied ? 'check' : 'copy'} size={18} />
            <span aria-hidden="true">{copied ? t.contact.copied : t.contact.copy}</span>
          </button>
          {/* Screen readers hear "copied" here, since the button's own name doesn't change. */}
          <span role="status" className="visually-hidden">
            {copied ? t.contact.copiedAnnouncement : ''}
          </span>
        </div>

        <div className={styles.actions}>
          <a href={PROFILE.cv} className={styles.cv} download>
            <Icon name="download" size={18} />
            <span>
              {t.contact.cv}
              <span className={styles.cvNote}>{t.contact.cvNote}</span>
            </span>
          </a>
          <a
            href={PROFILE.linkedin}
            className={styles.link}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="linkedin" size={18} />
            LinkedIn
            <span className="visually-hidden"> {t.newTab}</span>
          </a>
          <a
            href={PROFILE.github}
            className={styles.link}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" size={18} />
            GitHub
            <span className="visually-hidden"> {t.newTab}</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
