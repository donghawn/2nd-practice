import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TimelineProvider } from './app/TimelineProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TimelineProvider initialHour={ 12 }>
      <App />
    </TimelineProvider>
  </StrictMode>,
)
