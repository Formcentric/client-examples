'use client'

import { createContext, useContext, type ComponentType, type MouseEvent, type ReactNode } from 'react'

export type PageLinkProps = {
    href: string
    className?: string
    children: ReactNode
    ariaLabel?: string
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export const PageLinkContext = createContext<ComponentType<PageLinkProps> | null>(null)

export function PageLink(props: PageLinkProps) {
    const Link = useContext(PageLinkContext)
    if (!Link) throw new Error('PageLink must be used inside PageLayout')
    return <Link {...props} />
}
