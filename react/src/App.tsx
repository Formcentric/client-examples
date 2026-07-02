import { useEffect, useState } from 'react'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { FormsPage } from './pages/FormsPage'
import { SingleFormPage } from './pages/SingleFormPage'

const resolvePage = (pathname: string) => {
  if (pathname === '/forms') return <FormsPage />
  if (pathname === '/single-form') return <SingleFormPage />
  return <HomePage />
}

export const App = () => {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const onLocationChange = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onLocationChange)
    return () => window.removeEventListener('popstate', onLocationChange)
  }, [])

  return <Layout>{resolvePage(pathname)}</Layout>
}
