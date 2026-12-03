import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'
import { UpdateToast } from './app/UpdateToast'
import { initPrefs } from './lib/prefs'
import './index.css'

initPrefs()

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element')

createRoot(container).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* Outside the routes so the service worker registers even on the install guide. */}
    <UpdateToast />
  </StrictMode>,
)
