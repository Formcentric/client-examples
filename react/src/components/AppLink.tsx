import type { MouseEvent, ReactNode } from 'react'

type AppLinkProps = {
  href: string
  className?: string
  children: ReactNode
  ariaLabel?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export const AppLink = ({ href, className, children, ariaLabel, onClick }: AppLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return

    // Keep normal browser link behavior for new tabs, modified clicks, and explicit targets
    // while still using a tiny History API based router for this demo app.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = event.currentTarget.getAttribute('target')
    if (target && target !== '_self') return

    event.preventDefault()
    if (window.location.pathname !== href) {
      window.history.pushState({}, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <a href={href} className={className} onClick={handleClick} aria-label={ariaLabel}>
      {children}
    </a>
  )
}
