import {
    Assembly,
    FormcentricForm,
    useDateFieldControl,
    useField,
    useSelectionControl,
    useSlot,
    type ComponentPropsConfig,
    type FormComponentProps,
    type PartProps,
    type FormComponentOverrides,
} from '@formcentric/client-react'
import { CalendarDotsIcon, CheckCircleIcon, InfoIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { de, enUS } from 'date-fns/locale'
import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { useI18n } from '@demo/react/page/i18n'
import type { DemoFormSource } from '../../../demo/runtime/types'
import { Button } from './components/button'
import { Calendar } from './components/calendar'
import { Card, CardContent, CardFooter, CardHeader } from './components/card'
import { Checkbox } from './components/checkbox'
import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    ComboboxTrigger,
    useComboboxAnchor,
} from './components/combobox'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldTitle } from './components/field'
import { Input } from './components/input'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from './components/popover'
import { RadioGroup, RadioGroupItem } from './components/radio-group'
import { Textarea } from './components/textarea'
import './shadcn.css'

function ShadcnInput({ inputRef, ...input }: PartProps<'input.input'>) {
    const root = useSlot('input.input.root', input)

    return (
        <Input
            {...root}
            ref={inputRef}
        />
    )
}

function ShadcnTextarea({ inputRef, ...input }: PartProps<'textarea.input'>) {
    const root = useSlot('textarea.input.root', input)

    return (
        <Textarea
            {...root}
            ref={inputRef}
            className={cn('max-w-full resize-y', root.className)}
        />
    )
}

function ShadcnPrimaryButton({ inputRef, ...button }: PartProps<'button.primary'>) {
    const root = useSlot('button.primary.root', button)

    return (
        <Button
            {...root}
            ref={inputRef}
        />
    )
}

function ShadcnSecondaryButton({ inputRef, ...button }: PartProps<'button.secondary'>) {
    const root = useSlot('button.secondary.root', button)

    return (
        <Button
            variant='outline'
            {...root}
            ref={inputRef}
        />
    )
}

function ShadcnLabel({
    element,
    state,
    id,
    as = 'label',
    htmlFor,
    validation: _validation,
    ...props
}: PartProps<'label'>) {
    const root = useSlot('label.root', { ...props, element, state, as, id })
    const labelText = useSlot('label.text')
    const required = useSlot('label.required', { 'aria-hidden': true })
    if (!element.label) return null

    const text = (
        <span {...labelText}>
            <Assembly.Markdown
                markdown={element.label}
                inline
                limitedSyntax
            />
            {state.required && (
                <span
                    {...required}
                    className={cn('ml-1 text-destructive', required.className)}
                >
                    *
                </span>
            )}
        </span>
    )

    if (as === 'legend')
        return (
            <FieldLegend
                variant='label'
                {...root}
            >
                <span className='inline-flex items-center gap-2'>
                    {text}
                    <Assembly.Field.Validation />
                </span>
            </FieldLegend>
        )

    if (as === 'div') return <FieldTitle {...root}>{text}</FieldTitle>

    return (
        <FieldLabel
            {...root}
            htmlFor={htmlFor}
        >
            {text}
        </FieldLabel>
    )
}

function ShadcnDescription(props: PartProps<'shortHint'>) {
    const root = useSlot('shortHint.root', props)
    const text = props.element.properties.shortHint

    return text ? <FieldDescription {...root}>{text}</FieldDescription> : null
}

function ShadcnError(props: PartProps<'error'>) {
    const root = useSlot('error.root', props)

    return <FieldError {...root}>{props.state.error?.defaultMessage}</FieldError>
}

function ShadcnValidation(props: PartProps<'validation'>) {
    const { element, state } = props
    const { value } = element
    const answered = typeof value === 'string' ? Boolean(value.trim()) : value?.some(item => item.trim())
    const root = useSlot('validation.root', { ...props, 'aria-hidden': true })

    return (
        <span
            {...root}
            className={cn('shadcn-validation', root.className)}
        >
            {state.error ? (
                <WarningCircleIcon className='shadcn-validation-mark text-destructive' />
            ) : state.valid && answered ? (
                <CheckCircleIcon className='shadcn-validation-mark text-success' />
            ) : null}
        </span>
    )
}

function ShadcnHint({ toggle }: PartProps<'hint'>) {
    const { inputRef, ...button } = toggle
    const root = useSlot('hint.button', button)

    return (
        <>
            <Button
                {...root}
                ref={inputRef}
                variant='ghost'
                size='icon-xs'
                className={cn('shadcn-hint-button', root.className)}
            >
                <InfoIcon aria-hidden='true' />
            </Button>
            <Assembly.Hint.Content />
        </>
    )
}

// Field parts get their labels, descriptions, errors and IDs from the current Assembly field.
function ShadcnField({ children, group = false }: { children: ReactNode; group?: boolean }) {
    const { state, label, hint, feedback } = useField()

    return (
        <Field
            data-invalid={Boolean(state.error)}
            data-disabled={state.disabled}
            role={group ? undefined : 'group'}
        >
            {!group && (hint || label?.element.label) && (
                <div className='shadcn-field-label'>
                    <Assembly.Field.Label />
                    <div className='shadcn-field-actions'>
                        <Assembly.Field.Validation />
                        <Assembly.Field.Hint />
                    </div>
                </div>
            )}
            <Assembly.Field.Image />
            {children}
            {(feedback.error || feedback.shortHint || feedback.counter) && <Assembly.Field.Feedback />}
        </Field>
    )
}

function InputField() {
    return (
        <ShadcnField>
            <Assembly.Input.Control />
        </ShadcnField>
    )
}

function TextareaField() {
    return (
        <ShadcnField>
            <Assembly.Textarea.Control />
        </ShadcnField>
    )
}

function ComboBoxField() {
    return (
        <ShadcnField>
            <Assembly.ComboBox.Control />
        </ShadcnField>
    )
}

function DateField() {
    return (
        <ShadcnField>
            <Assembly.DateField.Control />
        </ShadcnField>
    )
}

function SelectionField() {
    return (
        <>
            <Assembly.Field.Label as='legend' />
            <Assembly.Field.Hint />
            <ShadcnField group>
                <Assembly.Selection.Control />
            </ShadcnField>
        </>
    )
}

type SelectionRow = PartProps<'selection.option'>

function ShadcnChoice({
    row,
    multiple,
    setChecked,
}: {
    row: SelectionRow
    multiple: boolean
    setChecked: (option: SelectionRow['option'], checked: boolean) => void
}) {
    const { option, label, checked, input } = row
    const root = useSlot('selection.option.root')
    const labelProps = useSlot('selection.optionLabel.root', { htmlFor: input.id })
    const picture = option.properties.pictureUrl?.original
    const image = useSlot('selection.option.image', {
        src: picture,
        alt: typeof option.properties.alt === 'string' ? option.properties.alt : '',
    })
    const control = useSlot('selection.optionInput.root', {
        id: input.id,
        disabled: input.disabled,
        value: input.value,
        'aria-invalid': input['aria-invalid'],
        'aria-errormessage': input['aria-errormessage'],
    })
    const shared = { ...control, value: optionValue(option), ref: input.inputRef }

    return (
        <Field
            {...root}
            orientation='horizontal'
        >
            {multiple ? (
                <Checkbox
                    {...shared}
                    checked={checked}
                    name={input.name}
                    readOnly={input.readOnly}
                    onCheckedChange={on => setChecked(option, on)}
                />
            ) : (
                <RadioGroupItem {...shared} />
            )}
            <FieldLabel
                {...labelProps}
                data-choice-label=''
                data-locked={input.disabled || input.readOnly ? '' : undefined}
            >
                {picture && <Assembly.Image {...image} />}
                <Assembly.Markdown {...label.markdown} />
            </FieldLabel>
        </Field>
    )
}

// The field root is already the group: it carries the control ID, the legend, the ARIA state and
// the focus reporting. The shadcn group only supplies the radio keyboard behavior and layout.
function ShadcnSelection() {
    const {
        props: { input, multiple },
        options,
        getOptionProps,
        setChecked,
    } = useSelectionControl()
    const rows = options.map((item, index) => (
        <ShadcnChoice
            key={item.option.id}
            row={getOptionProps(item, index)}
            multiple={multiple}
            setChecked={setChecked}
        />
    ))

    return multiple ? (
        <FieldGroup data-slot='checkbox-group'>
            {rows}
        </FieldGroup>
    ) : (
        <RadioGroup
            disabled={input.disabled}
            readOnly={input.readOnly}
            name={input.name}
            value={input.value[0] ?? null}
            onValueChange={value => {
                const item = options.find(({ option }) => optionValue(option) === value)
                if (item) setChecked(item.option, true)
            }}
        >
            {rows}
        </RadioGroup>
    )
}

function ShadcnPage({ title, children }: FormComponentProps<'page'>) {
    const titleProps = useSlot('form.page.title')
    const fields = useSlot('form.page.fields')

    return (
        <>
            {title && (
                <CardHeader>
                    <h2
                        {...titleProps}
                        data-slot='card-title'
                        className={cn('text-xl font-semibold', titleProps.className)}
                    >
                        {title}
                    </h2>
                </CardHeader>
            )}
            <CardContent className={title ? 'pt-6' : undefined}>
                <FieldGroup
                    {...fields}
                    className={cn('shadcn-page-fields', fields.className)}
                >
                    {children}
                </FieldGroup>
            </CardContent>
        </>
    )
}

function ShadcnFooter({ cancel, back, progress, next, finish }: FormComponentProps<'footer'>) {
    return (
        <CardFooter className='flex-wrap gap-3 border-t border-border pt-5'>
            {cancel && <Assembly.Button.Secondary {...cancel} />}
            {back && <Assembly.Button.Secondary {...back} />}
            {progress && <Assembly.Navigation.Progress />}
            {next && <Assembly.Button.Primary {...next} />}
            {finish && <Assembly.Button.Primary {...finish} />}
        </CardFooter>
    )
}

type ComboOption = PartProps<'comboBox.control'>['options'][number]
const optionValue = (option: ComboOption) => (typeof option.value === 'string' ? option.value : option.id)
const optionLabel = (option: ComboOption) => option.label ?? optionValue(option)

function ShadcnOption({ option }: { option: ComboOption }) {
    const { className } = useSlot('comboBox.option.root')

    return (
        <ComboboxItem
            className={className}
            value={option}
        >
            {optionLabel(option)}
        </ComboboxItem>
    )
}

// The widget owns searching and keyboard navigation. The prepared field owns the selected values.
function ShadcnComboBox({ input, options, multiple, placeholder }: PartProps<'comboBox.control'>) {
    const { t } = useI18n()
    const group = useRef<HTMLDivElement>(null)
    const anchor = useComboboxAnchor()
    const trigger = useSlot('comboBox.trigger.root')
    const listbox = useSlot('comboBox.listbox.root')
    const chips = useSlot('comboBox.chips')
    const selected = options.filter(option => input.value.includes(optionValue(option)))
    const shared = {
        items: options,
        autoHighlight: true,
        disabled: input.disabled,
        readOnly: input.readOnly,
        itemToStringLabel: optionLabel,
        itemToStringValue: optionValue,
        isItemEqualToValue: (a: ComboOption, b: ComboOption) => a.id === b.id,
    }
    const field = {
        id: input.id,
        ref: input.inputRef,
        placeholder: placeholder || t('examples.shadcn-ui.search'),
        'aria-labelledby': input['aria-labelledby'],
        'aria-describedby': input['aria-describedby'],
        'aria-invalid': input['aria-invalid'],
        'aria-errormessage': input['aria-errormessage'],
        'aria-required': input.required,
    }
    const popup = (
        <ComboboxContent
            anchor={multiple ? anchor : undefined}
            container={group}
        >
            <ComboboxEmpty>{t('examples.shadcn-ui.empty')}</ComboboxEmpty>
            <ComboboxList className={listbox.className}>
                {(option: ComboOption) => (
                    <ShadcnOption
                        key={option.id}
                        option={option}
                    />
                )}
            </ComboboxList>
        </ComboboxContent>
    )

    return (
        // The popup renders into this element, so the input, chips and list all stay inside the field
        // root, which reports focus once for all of them; `input.onFocus`/`onBlur` stay unattached.
        <div ref={group}>
            {multiple ? (
                <Combobox
                    {...shared}
                    multiple
                    value={selected}
                    onValueChange={next => input.onValueChange(next.map(optionValue))}
                >
                    <ComboboxChips
                        {...chips}
                        ref={anchor}
                        aria-label={t('examples.shadcn-ui.selected')}
                    >
                        {selected.map(option => (
                            <ComboboxChip
                                key={option.id}
                                showRemove={!input.readOnly && !input.disabled}
                                removeLabel={t('examples.shadcn-ui.remove', { option: optionLabel(option) })}
                                aria-description={t('examples.shadcn-ui.chip_keys')}
                            >
                                {optionLabel(option)}
                            </ComboboxChip>
                        ))}
                        <ComboboxChipsInput
                            {...field}
                            placeholder={selected.length ? undefined : field.placeholder}
                            aria-description={selected.length ? t('examples.shadcn-ui.input_keys') : undefined}
                        />
                        <ComboboxTrigger
                            className={trigger.className}
                            disabled={input.readOnly || input.disabled}
                            aria-label={t('examples.shadcn-ui.options')}
                        />
                    </ComboboxChips>
                    {popup}
                </Combobox>
            ) : (
                <Combobox
                    {...shared}
                    value={selected[0] ?? null}
                    onValueChange={next => input.onValueChange(next ? [optionValue(next)] : [])}
                >
                    <ComboboxInput
                        {...field}
                        showClear={Boolean(selected.length) && !input.disabled && !input.readOnly}
                        triggerLabel={t('examples.shadcn-ui.options')}
                        clearLabel={t('examples.shadcn-ui.clear')}
                    />
                    {popup}
                </Combobox>
            )}
        </div>
    )
}

// Keep the authored format and typed input. Picking a day preserves the time on date-time fields.
function ShadcnDateControl() {
    const { t, locale } = useI18n()
    const {
        props: { input },
        calendar,
    } = useDateFieldControl()
    const { inputRef, onValueChange, onFocus: _onFocus, onBlur: _onBlur, ...attributes } = input
    const field = useSlot('dateField.input.root', {
        ...attributes,
        value: typeof input.value === 'string' ? input.value : '',
        placeholder: input.placeholder || calendar.pattern,
        onChange: (event: ChangeEvent<HTMLInputElement>) => onValueChange(event.currentTarget.value),
    })
    const popper = useSlot('dateField.popper')
    const picker = useSlot('dateField.calendar')
    const portal = useRef<HTMLDivElement>(null)
    const [open, setOpen] = useState(false)
    const editable = !input.disabled && !input.readOnly
    const { closed } = calendar

    useEffect(() => {
        if (editable || !open) return
        setOpen(false)
        closed()
    }, [editable, open, closed])

    const changeOpen = (next: boolean) => {
        setOpen(next)
        if (next) calendar.opened()
        else calendar.closed()
    }

    return (
        <div className='shadcn-date-control'>
            <Input
                {...field}
                ref={inputRef}
            />
            <Popover
                open={editable && open}
                onOpenChange={changeOpen}
            >
                <PopoverTrigger
                    render={
                        <Button
                            variant='outline'
                            size='icon'
                        />
                    }
                    disabled={!editable}
                    aria-label={t('examples.shadcn-ui.calendar')}
                >
                    <CalendarDotsIcon aria-hidden='true' />
                </PopoverTrigger>
                <PopoverContent
                    align='end'
                    container={portal}
                    sideOffset={8}
                    className={cn('shadcn-calendar-popup', popper.className)}
                >
                    <PopoverTitle className='sr-only'>{t('examples.shadcn-ui.calendar')}</PopoverTitle>
                    <Calendar
                        mode='single'
                        required
                        autoFocus
                        className={picker.className}
                        locale={locale === 'de' ? de : enUS}
                        selected={calendar.selected ?? undefined}
                        defaultMonth={calendar.selected ?? undefined}
                        startMonth={calendar.min}
                        endMonth={calendar.max}
                        disabled={[
                            ...(calendar.min ? [{ before: calendar.min }] : []),
                            ...(calendar.max ? [{ after: calendar.max }] : []),
                        ]}
                        onSelect={date => {
                            const next = new Date(date)
                            const previous = calendar.selected
                            if (calendar.hasTime && previous) {
                                next.setHours(previous.getHours(), previous.getMinutes(), previous.getSeconds())
                            }
                            calendar.select(next, calendar.hasTime)
                            changeOpen(false)
                        }}
                    />
                </PopoverContent>
            </Popover>
            <div
                className='shadcn-date-portal'
                ref={portal}
            />
        </div>
    )
}

const components = {
    form: { page: ShadcnPage, footer: ShadcnFooter },
    fields: {
        inputField: InputField,
        emailField: InputField,
        phoneField: InputField,
        numberField: InputField,
        shortText: InputField,
        passwordField: InputField,
        textArea: TextareaField,
        comboBox: ComboBoxField,
        dateField: DateField,
        radioGroup: SelectionField,
        checkBoxGroup: SelectionField,
    },
    parts: {
        label: ShadcnLabel,
        hint: ShadcnHint,
        shortHint: ShadcnDescription,
        error: ShadcnError,
        validation: ShadcnValidation,
        'input.input': ShadcnInput,
        'textarea.input': ShadcnTextarea,
        'comboBox.control': ShadcnComboBox,
        'dateField.control': ShadcnDateControl,
        'selection.control': ShadcnSelection,
        'button.primary': ShadcnPrimaryButton,
        'button.secondary': ShadcnSecondaryButton,
    },
} satisfies FormComponentOverrides

const componentProps = {
    // Form-level unstyled keeps Formcentric's field widths and visibility. These layouts belong to shadcn.
    'form.page.fields': { unstyled: 'all' },
    'label.root': { unstyled: 'all' },
    'comboBox.trigger.root': { unstyled: 'all' },
    'comboBox.listbox.root': { unstyled: 'all' },
    'dateField.popper': { unstyled: 'all' },
    'dateField.calendar': { unstyled: 'all' },
} satisfies ComponentPropsConfig

export default function ShadcnExample({ source }: { source: DemoFormSource }) {
    return (
        <Card className='shadcn-demo overflow-visible'>
            <FormcentricForm
                {...source}
                unstyled
                components={components}
                componentProps={componentProps}
            />
        </Card>
    )
}
