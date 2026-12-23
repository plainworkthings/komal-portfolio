import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { asset } from './lib'

document.documentElement.style.setProperty(
  '--pearl-wave',
  `url("${asset('images/pearl-platinum-bg.jpg')}")`,
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
