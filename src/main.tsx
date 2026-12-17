import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ShelterProvider } from './store/ShelterStore.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ShelterProvider>
      <App />
    </ShelterProvider>
  </StrictMode>,
)
