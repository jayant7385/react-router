import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// In newer method of routing we have to remove BrowserRouter otherwise it will show blank pages

// import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  // <BrowserRouter>
    <App />
  // </BrowserRouter>,
)

// npx json-server --watch data.json --port 5000