import { createContext, useContext } from 'react'
import { Assembly, type ViewProps } from '@formcentric/client-react'

// The app owns what happens after submitting and hands the confirmation its action through context,
// as it would pass a router or a store.
export const NewClaimContext = createContext<(() => void) | null>(null)

// The authored confirmation, with the answers already filled in, and the app's next step. A form's
// last action decides whether the response is a success or a redirect view; both carry the note.
export function ClaimConfirmation({ message }: ViewProps<'success'> | ViewProps<'redirect'>) {
    const startNew = useContext(NewClaimContext)

    return (
        <div className='claim-confirmation'>
            <Assembly.Icon.Check
                className='claim-confirmation__icon'
                aria-hidden
            />
            <Assembly.Markdown {...message} />
            {startNew && (
                <button
                    type='button'
                    className='claim-button'
                    onClick={startNew}
                >
                    Report another claim
                </button>
            )}
        </div>
    )
}
