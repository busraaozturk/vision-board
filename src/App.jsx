// @ts-check
import { useEffect } from 'react'
import styles from './App.module.css'
import Board from './components/board/Board.jsx'
import BoardBar from './components/board/BoardBar.jsx'
import Stage from './components/board/Stage.jsx'
import Footer from './components/layout/Footer.jsx'
import TopBar from './components/layout/TopBar.jsx'
import ClearDialog from './components/dialogs/ClearDialog.jsx'
import LetterDialog from './components/dialogs/LetterDialog.jsx'
import StorageNotice from './components/dialogs/StorageNotice.jsx'
import PrivacyDialog from './components/dialogs/PrivacyDialog.jsx'
import TemplateDialog from './components/dialogs/TemplateDialog.jsx'
import PasteMenu from './components/board/PasteMenu.jsx'
import { usePasteImage } from './components/board/usePasteImage.js'
import { useShortcuts } from './components/layout/useShortcuts.js'
import { createPaperTexture } from './engine/paperTexture.js'
import { createGrainTexture } from './engine/stamp.js'
import { strings } from './data/strings.js'
import { useBoardStore } from './store/boardStore.js'
import { useLetterStore } from './store/letterStore.js'
import { useUiStore } from './store/uiStore.js'

const LETTER_CHECK_MS = 15_000

export default function App() {
  const init = useBoardStore((state) => state.init)
  useShortcuts()
  usePasteImage()
  const previewing = useUiStore((state) => state.previewing)
  const dialog = useUiStore((state) => state.dialog)
  const title = useBoardStore((state) => state.board.title)

  useEffect(() => {
    document.title = title
  }, [title])

  useEffect(() => {
    document.body.classList.toggle('clean', previewing)
  }, [previewing])

  useEffect(() => {
    const texture = createPaperTexture()
    if (texture) {
      document.documentElement.style.setProperty('--paper-texture', `url(${texture})`)
    }
    const grain = createGrainTexture()
    if (grain) document.documentElement.style.setProperty('--grain', `url(${grain})`)
  }, [])

  useEffect(() => {
    init().then(() => useLetterStore.getState().load())
  }, [init])

  useEffect(() => {
    const onVisibility = () => !document.hidden && useLetterStore.getState().check()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    // Saatli mektup, sayfa açıkken vakti gelince kendiliğinden açılsın.
    const timer = setInterval(() => useLetterStore.getState().check(), LETTER_CHECK_MS)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const flush = () => useBoardStore.getState().flushSave()
    const onVisibility = () => document.hidden && flush()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', flush)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', flush)
    }
  }, [])

  return (
    <div className={styles.page}>
      <TopBar />
      <main className={styles.main}>
        <BoardBar />
        <Stage>
          <Board />
        </Stage>
        <Footer />
      </main>
      {previewing && (
        <button
          type="button"
          className={`outlineButton ${styles.exitPreview}`}
          onClick={() => useUiStore.setState({ previewing: false })}
        >
          {strings.preview.exit}
        </button>
      )}
      {dialog === 'templates' && <TemplateDialog />}
      {dialog === 'clear' && <ClearDialog />}
      {dialog === 'privacy' && <PrivacyDialog />}
      <PasteMenu />
      <LetterDialog />
      {dialog === null && <StorageNotice />}
    </div>
  )
}
