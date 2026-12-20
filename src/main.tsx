import './index.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Site } from './Site'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  </StrictMode>
)

const path = location.pathname.replace(/\/$/, '') || '/'
if (root.dataset.route === path && localStorage.getItem('lang') !== 'en' && localStorage.getItem('theme') !== 'dark') {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
