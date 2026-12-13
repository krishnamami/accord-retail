import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LandingPage from './LandingPage.jsx'
import DocsPage from './DocsPage.jsx'

const path = window.location.pathname.replace(/\/$/, "")
const docsRoute = /^\/docs(?:\/([^/]+))?$/.exec(path)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {docsRoute ? <DocsPage slug={docsRoute[1]} /> : path ? <App /> : <LandingPage />}
  </React.StrictMode>,
)
