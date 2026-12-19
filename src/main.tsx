import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'
import { LocationProvider } from './lib/location'
import './styles.css'
import './store.css'

const rootEl = document.getElementById('root')!

const tree = (
  <React.StrictMode>
    <LocationProvider>
      <App />
    </LocationProvider>
  </React.StrictMode>
)

if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, tree)
} else {
  ReactDOM.createRoot(rootEl).render(tree)
}
