// @ts-check
import { strings } from '../../data/strings.js'
import { arrangeBoard } from '../board/arrangeBoard.js'
import { ArrangeIcon, ModeIcon } from '../common/icons.jsx'
import DockPopover from './DockPopover.jsx'
import styles from './DockPopover.module.css'

export default function ArrangeMenu() {
  const t = strings.arrange
  return (
    <DockPopover
      label={strings.dock.arrange}
      className={styles.arrange}
      button={
        <>
          <ArrangeIcon />
          <span>{strings.dock.arrange}</span>
        </>
      }
    >
      {(close) => (
        <>
          <p>{t.title}</p>
          {t.modes.map(([mode, name, hint]) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                close()
                arrangeBoard(mode)
              }}
            >
              <ModeIcon mode={mode} />
              <span>
                {name}
                <small>{hint}</small>
              </span>
            </button>
          ))}
          <p>{t.note}</p>
        </>
      )}
    </DockPopover>
  )
}
