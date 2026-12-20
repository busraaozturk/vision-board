// @ts-check
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/shared.css'
// Bileşen stilleri paylaşılan sınıfları ezebilsin diye App, genel stillerden sonra içe aktarılır.
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
