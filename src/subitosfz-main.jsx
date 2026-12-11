import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SubitoSfzPage from './SubitoSfzPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SubitoSfzPage />
  </StrictMode>,
)
