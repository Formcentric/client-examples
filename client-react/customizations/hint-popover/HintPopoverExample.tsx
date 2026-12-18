import { Popover } from '@base-ui/react/popover'
import {
    Assembly,
    FormcentricForm,
    Markdown,
    useSlot,
    type FormComponentOverrides,
    type PartProps,
} from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './hint-popover.css'

// The supplied hint opens a panel below the label. This replacement shows the same text in a
// component library's popover (Base UI here). The form still owns whether the hint is open:
// `open` comes from the form, and the popover reports Escape, a click elsewhere or focus leaving
// through `onOpenChange`.
function PopoverHint({ toggle, content, markdown, open, onOpenChange }: PartProps<'hint'>) {
    // `toggle` carries the accessible name, aria-expanded/aria-controls and the click handler.
    // The toggle and the popover trigger handle the same click; the hint still opens only once.
    const { inputRef, ...toggleProps } = toggle
    // The `hint.button` slot keeps the supplied button's look, configuration and place beside the label.
    const trigger = useSlot('hint.button', toggleProps)

    return (
        <Popover.Root
            open={open}
            onOpenChange={next => onOpenChange(next)}
        >
            <Popover.Trigger
                {...trigger}
                ref={inputRef}
            >
                <Assembly.Icon.Help aria-hidden />
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner
                    side='top'
                    sideOffset={8}
                >
                    {/* `content.id` is the ID the toggle's aria-controls points to. */}
                    <Popover.Popup
                        id={content.id}
                        className='demo-hint-popup'
                    >
                        <Markdown {...markdown} />
                        <Popover.Arrow className='demo-hint-arrow' />
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    )
}

const components = {
    parts: { hint: PopoverHint },
} satisfies FormComponentOverrides

export const HintPopoverExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        components={components}
    />
)
