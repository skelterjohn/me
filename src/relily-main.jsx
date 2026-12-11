import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RelilyPage from './RelilyPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RelilyPage />
  </StrictMode>,
)
