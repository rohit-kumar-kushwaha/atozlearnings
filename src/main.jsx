import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource/baloo-2/600.css'
import '@fontsource/baloo-2/700.css'
import '@fontsource/baloo-2/800.css'
import '@fontsource/mukta/400.css'
import '@fontsource/mukta/600.css'
import '@fontsource/mukta/700.css'
import './styles.css'
import App from './App.jsx'

// HashRouter keeps page links working on any simple web host.
createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>)
