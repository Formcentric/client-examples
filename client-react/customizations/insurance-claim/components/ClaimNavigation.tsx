import { Assembly, type FormComponentProps } from '@formcentric/client-react'
import { ClaimFile } from './ClaimFile'

// Stage "Live claim file": a slim progress header. The header also renders the claim file, which
// appears next to the form through a portal.
export function ClaimProgress({ navigation }: FormComponentProps<'header'>) {
    return (
        <>
            <div className='claim-progress'>
                <span>
                    Step {navigation.effectiveCurrent} of {navigation.effectiveTotal}
                    {navigation.title && <strong> · {navigation.title}</strong>}
                </span>
                <span
                    className='claim-progress__track'
                    aria-hidden='true'
                >
                    <i style={{ width: `${(navigation.effectiveCurrent / navigation.effectiveTotal) * 100}%` }} />
                </span>
            </div>
            <ClaimFile />
        </>
    )
}

// Stage "Guided claim": every page as a step. Completed steps can be revisited; the next step moves
// on through the prepared next button, so validation runs exactly as with the supplied footer.
export function ClaimSteps({ navigation, next, onGoto }: FormComponentProps<'header'>) {
    const current = navigation.current - 1

    return (
        <>
            <nav
                className='claim-steps'
                aria-label='Claim steps'
            >
                <ol>
                    {navigation.pages.map((page, index) => {
                        const done = index < current
                        const upcoming = index === current + 1

                        return (
                            <li
                                key={index}
                                data-state={page.current ? 'current' : done ? 'done' : 'todo'}
                            >
                                <button
                                    type='button'
                                    aria-current={page.current ? 'step' : undefined}
                                    // Later pages count as unreachable until the next button has validated
                                    // this one, so the following step defers to that button.
                                    disabled={
                                        page.current || (upcoming ? !next || !!next.disabled : !done || page.disabled)
                                    }
                                    onClick={upcoming && next?.onClick ? next.onClick : () => onGoto(index)}
                                >
                                    <span
                                        className='claim-steps__mark'
                                        aria-hidden='true'
                                    >
                                        {done ? '✓' : index + 1}
                                    </span>
                                    {page.label}
                                </button>
                            </li>
                        )
                    })}
                </ol>
            </nav>
            <ClaimFile />
        </>
    )
}

// Stage "Guided claim": the prepared buttons in the insurer's own footer.
export function ClaimFooter({ back, next, finish, navigation }: FormComponentProps<'footer'>) {
    const forward = finish ?? next

    return (
        <footer className='claim-footer'>
            <span className='claim-footer__position'>
                Step {navigation.effectiveCurrent} of {navigation.effectiveTotal}
            </span>
            <div className='claim-footer__actions'>
                {back && <Assembly.Button.Secondary {...back} />}
                {forward && <Assembly.Button.Primary {...forward} />}
            </div>
        </footer>
    )
}
