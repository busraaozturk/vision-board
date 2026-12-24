// @ts-check
import { strings } from '../../data/strings.js'
import { playSound } from '../../engine/sounds.js'
import { useBoardStore } from '../../store/boardStore.js'
import { useUiStore } from '../../store/uiStore.js'
import { MoreIcon, ShieldIcon, SoundIcon, TemplateIcon, TrashIcon } from '../common/icons.jsx'
import dock from './Dock.module.css'
import DockPopover from './DockPopover.jsx'
import styles from './DockPopover.module.css'

function openDialog(name) {
  useBoardStore.getState().select(null)
  useUiStore.getState().openDialog(name)
}

export default function MoreMenu() {
  const t = strings.more
  const sound = useUiStore((state) => state.sound)

  return (
    <DockPopover label={strings.dock.more} buttonClass={dock.moreButton} button={<MoreIcon />}>
      {(close) => (
        <>
          <button
            type="button"
            onClick={() => {
              close()
              openDialog('templates')
            }}
          >
            <TemplateIcon />
            {t.templates}
          </button>
          <button
            type="button"
            aria-pressed={sound}
            onClick={() => {
              useUiStore.getState().toggleSound()
              playSound('tap')
            }}
          >
            <SoundIcon on={sound} />
            {sound ? t.soundOn : t.soundOff}
          </button>
          <button
            type="button"
            className={styles.delete}
            onClick={() => {
              close()
              openDialog('clear')
            }}
          >
            <TrashIcon />
            {t.clear}
          </button>
          <button
            type="button"
            onClick={() => {
              close()
              openDialog('privacy')
            }}
          >
            <ShieldIcon />
            {t.privacy}
          </button>
        </>
      )}
    </DockPopover>
  )
}
