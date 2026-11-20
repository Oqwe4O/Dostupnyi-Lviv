import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global/tokens.css'
import './styles/global/global.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
