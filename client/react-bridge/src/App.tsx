import { Suspense, useEffect, useState } from 'react'
import { PageLayout } from '@demo/react/page/components/PageLayout'
import { HistoryLink } from '@demo/react/page/components/HistoryLink'
import { DocsPage } from '@demo/react/page/DocsPage'
import { HomePage } from '@demo/react/page/HomePage'
import { FormsPage } from './pages/FormsPage'
import { SingleFormPage } from './pages/SingleFormPage'


const resolvePage = (pathname: string) => {
  if (pathname === '/forms') return <FormsPage />
  if (pathname === '/single-form') return <SingleFormPage />
  if (pathname === '/docs' || pathname.startsWith('/docs/')) return <DocsPage slug={pathname.split('/')[2]} guide='react-bridge' />
  return <HomePage app='reactBridge' />
}

export const App = () => {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const onLocationChange = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onLocationChange)
    return () => window.removeEventListener('popstate', onLocationChange)
  }, [])

  return (
    <PageLayout pathname={pathname} link={HistoryLink}>
      <Suspense>{resolvePage(pathname)}</Suspense>
    </PageLayout>
  )
}
