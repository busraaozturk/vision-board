// @ts-check
/** Mektubu e-postaya da göndermek için onay kutusu, adres ve rıza alanı. */
import { useId } from 'react'
import { strings } from '../../data/strings.js'
import { isValidEmail } from '../../engine/letterMail.js'
import styles from './Letter.module.css'

/** @param {{ value: MailChoice, onChange: (value: MailChoice) => void }} props */
export default function LetterMailField({ value, onChange }) {
  const t = strings.letter.mail
  const id = useId()
  const invalid = value.on && value.email !== '' && !isValidEmail(value.email)

  return (
    <div className={styles.mail}>
      <label className={styles.check}>
        <input
          type="checkbox"
          name="sendByEmail"
          checked={value.on}
          onChange={(event) => onChange({ ...value, on: event.target.checked })}
        />
        <span>
          {t.check}
          <small>{t.hint}</small>
        </span>
      </label>
      {value.on && (
        <>
          <label htmlFor={`${id}-email`} className={styles.mailLabel}>
            {t.email}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            required
            type="email"
            inputMode="email"
            autoComplete="email"
            className={styles.mailInput}
            placeholder={t.emailPlaceholder}
            value={value.email}
            aria-invalid={invalid}
            aria-describedby={invalid ? `${id}-error` : undefined}
            maxLength={254}
            onChange={(event) => onChange({ ...value, email: event.target.value })}
          />
          {invalid && (
            <p id={`${id}-error`} className={styles.mailError} role="alert">
              {t.emailInvalid}
            </p>
          )}
          <label className={styles.check}>
            <input
              type="checkbox"
              name="consent"
              required
              checked={value.consent}
              onChange={(event) => onChange({ ...value, consent: event.target.checked })}
            />
            <span>
              {t.consent}
              <small>{t.privacy}</small>
            </span>
          </label>
        </>
      )}
    </div>
  )
}
