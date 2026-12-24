// @ts-check
/** Açılış gününü takvime ekleme: .ics dosyası ve Google Takvim bağlantısı. */
import { strings } from '../../data/strings.js'
import { buildIcs, googleCalendarUrl } from '../../engine/calendar.js'
import { formatDate, fromYmd } from '../../engine/stamp.js'
import { saveFile } from './downloadImage.js'
import styles from './Letter.module.css'

/** @param {{ openAt: string, openTime?: string, mailed: boolean }} props */
export default function LetterCalendar({ openAt, openTime = '', mailed }) {
  const t = strings.letter.calendar
  const text = { title: t.title, details: mailed ? t.detailsMail : t.detailsApp }

  return (
    <div className={styles.calendar}>
      <h3>{t.heading}</h3>
      <p>{t.hint(formatDate(fromYmd(openAt)), openTime)}</p>
      <div className={styles.calendarButtons}>
        <button
          type="button"
          className="outlineButton"
          onClick={() =>
            saveFile(
              new Blob([buildIcs(text, { openAt, openTime })], {
                type: 'text/calendar;charset=utf-8',
              }),
              t.fileName,
            )
          }
        >
          {t.add}
        </button>
        <a
          className="outlineButton"
          href={googleCalendarUrl(text, openAt, openTime)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.google}
        </a>
      </div>
    </div>
  )
}
