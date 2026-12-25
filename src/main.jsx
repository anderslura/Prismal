import React from 'react'
import ReactDOM from 'react-dom/client'
// Prismal er lagt ned (des. 2026). Selve appen ligger fortsatt i App.jsx, men lastes ikke.
import NedlagtSide from './components/NedlagtSide.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <NedlagtSide />
  </React.StrictMode>
)
