import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LandingPage from './LandingPage.jsx'
import DocsPage from './DocsPage.jsx'
import { PAGE_ROUTES } from './page-routes.js'

const path = window.location.pathname.replace(/\/$/, "")
const docsRoute = /^\/docs(?:\/([^/]+))?$/.exec(path)
const page = PAGE_ROUTES[path]
const useCase = page && page.view
if (page) document.title = page.title

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {docsRoute ? <DocsPage slug={docsRoute[1]} /> : useCase ? <LandingPage useCase={useCase} /> : path ? <App /> : <LandingPage />}
  </React.StrictMode>,
)
