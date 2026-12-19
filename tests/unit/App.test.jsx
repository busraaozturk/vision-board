import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../src/App.jsx'
import { strings } from '../../src/data/strings.js'

describe('App', () => {
  it('boş panoyu hatasız render eder', () => {
    render(<App />)
    expect(screen.getByText(strings.topBar.defaultTitle)).toBeInTheDocument()
    expect(screen.getByText(strings.board.emptyHint)).toBeInTheDocument()
    expect(screen.getByText(strings.footer.caption)).toBeInTheDocument()
  })
})
