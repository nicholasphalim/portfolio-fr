import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {ReactLenis} from 'lenis/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactLenis root options={{anchors: { offset: -88 }, lerp: 0.08}}>
      <App />
    </ReactLenis>
  </StrictMode>,
)
