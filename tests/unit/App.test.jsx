import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../src/App.jsx'
import { strings } from '../../src/data/strings.js'
import { createDefaultState } from '../../src/store/defaultState.js'

describe('App', () => {
  it('boş panoyu hatasız render eder', () => {
    render(<App />)
    expect(screen.getByText(createDefaultState().title)).toBeInTheDocument()
    expect(screen.getByText(strings.footer.caption)).toBeInTheDocument()
  })
})
