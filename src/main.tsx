import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const icons = [
  "/zack/zack_dog_face.png",
  "/zack/zack_oh_face.png",
  "/zack/zack_meal_face.png"
]
const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (favicon) {
  const randomIndex = Math.floor(Math.random() * icons.length)
  favicon.href = icons[randomIndex]
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
