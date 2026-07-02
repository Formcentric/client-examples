import type { ReactNode } from 'react'
import { Footer } from './ui/Footer'
import { Header } from './ui/Header'

type LayoutProps = {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
