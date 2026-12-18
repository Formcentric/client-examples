import {
    Assembly,
    FormcentricForm,
    useDateFieldControl,
    useField,
    useInputControl,
    useSelectionControl,
    useSlot,
    type ComponentPropsConfig,
    type PartProps,
    type FormComponentOverrides,
} from '@formcentric/client-react'
import Autocomplete, { type AutocompleteRenderInputParams } from '@mui/material/Autocomplete'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Radio from '@mui/material/Radio'
import TextField from '@mui/material/TextField'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'
import { usePickerContext, usePickerTranslations } from '@mui/x-date-pickers/hooks'
import { CalendarIcon } from '@mui/x-date-pickers/icons'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers'
import type { ChangeEvent, HTMLAttributes, Key } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './material-ui.css'

// A complete Material UI replacement on top of Assembly:
// - The form is `unstyled`, so none of the supplied visual classes compete with MUI's styles.
// - Fields keep their Assembly placements (control roots, image, hint, feedback), so the runtime
//   still owns values, validation, conditions and focus.
// - Every MUI element resolves its matching element slot with `useSlot`. Provider and form
//   `componentProps`, `classNamePrefix` and stable `fc-*` classes therefore still reach it.

// MUI's floating label lives inside the control. It takes over the prepared label's id, so the
// input's `aria-labelledby` still names it, and resolves `label.root` like the supplied label.
function useFloatingLabel(htmlFor: string | undefined) {
    const { label } = useField()
    const root = useSlot('label.root', { id: label?.id, htmlFor })
    const text = label?.element.label
    return {
        label: text ? <Assembly.Markdown markdown={text} inline limitedSyntax /> : undefined,
        labelProps: root,
    }
}

// Text inputs: the prepared `input` carries value, onChange, focus handlers and ARIA attributes.
function MuiInput({ input, state }: PartProps<'input.control'>) {
    const { inputRef, id, value, onChange, onFocus, onBlur, disabled, required, placeholder, ...attributes } = input
    const { suggestions } = useInputControl()
    const html = useSlot('input.input.root', { ...attributes, ...suggestions?.input })
    const { label, labelProps } = useFloatingLabel(id)

    return (
        <>
            <TextField
                fullWidth
                id={id}
                label={label}
                value={value ?? ''}
                onChange={event => onChange?.(event as ChangeEvent<HTMLInputElement>)}
                onFocus={onFocus}
                onBlur={onBlur}
                disabled={disabled}
                required={required}
                placeholder={placeholder}
                error={Boolean(state.error)}
                inputRef={inputRef}
                slotProps={{ htmlInput: html, inputLabel: labelProps }}
            />
            <Assembly.Input.Suggestions />
        </>
    )
}

function MuiTextarea({ input, state }: PartProps<'textarea.control'>) {
    const { inputRef, id, value, onChange, onFocus, onBlur, disabled, required, placeholder, ...attributes } = input
    const html = useSlot('textarea.input.root', attributes)
    const { label, labelProps } = useFloatingLabel(id)

    return (
        <TextField
            fullWidth
            multiline
            minRows={4}
            id={id}
            label={label}
            value={value ?? ''}
            onChange={event => onChange?.(event as ChangeEvent<HTMLTextAreaElement>)}
            onFocus={onFocus}
            onBlur={onBlur}
            disabled={disabled}
            required={required}
            placeholder={placeholder}
            error={Boolean(state.error)}
            inputRef={inputRef}
            slotProps={{ htmlInput: html, inputLabel: labelProps }}
        />
    )
}

type ComboOption = PartProps<'comboBox.control'>['options'][number]
const optionValue = (option: ComboOption) => (typeof option.value === 'string' ? option.value : option.id)
const optionLabel = (option: ComboOption) => option.label ?? optionValue(option)

// One option row; a component of its own so it can resolve `comboBox.option.root`.
function MuiComboOption({ option, ...li }: HTMLAttributes<HTMLLIElement> & { option: ComboOption }) {
    const root = useSlot('comboBox.option.root', li)

    return <li {...root}>{optionLabel(option)}</li>
}

// Comboboxes: MUI Autocomplete. The selection is always a string array, also in single mode.
// The editable input takes the trigger's slot, the popup list the listbox slot.
function MuiComboBox({ input, options, multiple, placeholder, state }: PartProps<'comboBox.control'>) {
    const { label, labelProps } = useFloatingLabel(input.id)
    const trigger = useSlot('comboBox.trigger.root', {
        'aria-labelledby': input['aria-labelledby'],
        'aria-describedby': input['aria-describedby'],
        'aria-invalid': input['aria-invalid'],
        'aria-errormessage': input['aria-errormessage'],
    })
    const listbox = useSlot('comboBox.listbox.root')
    const selected = options.filter(option => input.value.includes(optionValue(option)))

    const field = (params: AutocompleteRenderInputParams) => (
        <TextField
            {...params}
            label={label}
            required={input.required}
            placeholder={selected.length ? undefined : placeholder}
            error={Boolean(state.error)}
            inputRef={input.inputRef}
            onFocus={input.onFocus}
            onBlur={input.onBlur}
            slotProps={{
                ...params.slotProps,
                inputLabel: { ...params.slotProps.inputLabel, ...labelProps },
                htmlInput: {
                    ...params.slotProps.htmlInput,
                    ...trigger,
                    className: [params.slotProps.htmlInput.className, trigger.className].filter(Boolean).join(' '),
                    // The browser must not block submission; the form validates required fields.
                    required: input.required && selected.length === 0,
                },
            }}
        />
    )

    const shared = {
        id: input.id,
        options,
        disabled: input.disabled,
        readOnly: input.readOnly,
        getOptionLabel: optionLabel,
        getOptionKey: (option: ComboOption) => option.id,
        isOptionEqualToValue: (option: ComboOption, value: ComboOption) => option.id === value.id,
        renderInput: field,
        renderOption: ({ key, ...props }: HTMLAttributes<HTMLLIElement> & { key: Key }, option: ComboOption) => (
            <MuiComboOption
                key={key}
                {...props}
                option={option}
            />
        ),
        slotProps: { listbox },
    }

    return multiple ? (
        <Autocomplete
            {...shared}
            multiple
            disableCloseOnSelect
            value={selected}
            onChange={(_event, next: ComboOption[]) => input.onValueChange(next.map(optionValue))}
        />
    ) : (
        <Autocomplete
            {...shared}
            value={selected[0] ?? null}
            onChange={(_event, next: ComboOption | null) => input.onValueChange(next ? [optionValue(next)] : [])}
        />
    )
}

type SelectionRow = PartProps<'selection.option'>

// One choice: MUI Radio or Checkbox in a FormControlLabel. The row, the native input and the
// label text resolve their selection slots.
function MuiChoice({
    row,
    multiple,
    disabled,
}: {
    row: SelectionRow
    multiple: boolean
    disabled: boolean
}) {
    const {
        input: { inputRef, ...input },
        option,
        label,
        checked,
    } = row
    const root = useSlot('selection.option.root')
    const native = useSlot('selection.optionInput.root', input)
    const text = useSlot('selection.optionLabel.root')
    const control = { checked, slotProps: { input: { ...native, ref: inputRef } } }

    return (
        <FormControlLabel
            {...root}
            label={
                label.markdown.markdown == null
                    ? (input.value ?? option.id)
                    : <Assembly.Markdown {...label.markdown} />
            }
            disabled={disabled}
            slotProps={{ typography: text }}
            control={multiple ? <Checkbox {...control} /> : <Radio {...control} />}
        />
    )
}

// Radio and checkbox groups. The field root is already the group: it carries the control ID, the
// legend, the ARIA state and the focus reporting, so the MUI wrapper only lays out the options.
function MuiSelection() {
    const {
        props: { input, multiple },
        options,
        getOptionProps,
    } = useSelectionControl()

    return (
        <FormGroup>
            {options.map((item, index) => (
                <MuiChoice
                    key={item.option.id}
                    row={getOptionProps(item, index)}
                    multiple={multiple}
                    disabled={Boolean(input.disabled || input.readOnly)}
                />
            ))}
        </FormGroup>
    )
}

// Typed text goes straight to Formcentric, including incomplete or invalid dates.
function MuiDateInput() {
    const {
        props: { input, state },
        calendar,
    } = useDateFieldControl()
    const { open, setOpen, triggerRef, triggerStatus, rootRef } = usePickerContext()
    const { openDatePickerDialogue } = usePickerTranslations()
    const {
        inputRef,
        id,
        name,
        value,
        onValueChange,
        disabled,
        required,
        readOnly,
        placeholder,
        onFocus: _onFocus,
        onBlur: _onBlur,
        ...attributes
    } = input
    const { label, labelProps } = useFloatingLabel(id)
    const html = useSlot('dateField.input.root', attributes)
    const text = typeof value === 'string' ? value : ''

    return (
        <TextField
            ref={rootRef}
            fullWidth
            id={id}
            name={name}
            label={label}
            value={text}
            placeholder={placeholder || calendar.pattern}
            disabled={disabled}
            required={required}
            error={Boolean(state.error)}
            inputRef={inputRef}
            onChange={event => onValueChange(event.target.value)}
            slotProps={{
                htmlInput: html,
                inputLabel: labelProps,
                input: {
                    ref: triggerRef,
                    readOnly,
                    endAdornment: triggerStatus !== 'hidden' && (
                        <InputAdornment position='end'>
                            <IconButton
                                edge='end'
                                disabled={triggerStatus === 'disabled'}
                                aria-label={openDatePickerDialogue(calendar.selected ? text : null)}
                                aria-haspopup='dialog'
                                aria-expanded={open}
                                onClick={() => setOpen(previous => !previous)}
                            >
                                <CalendarIcon />
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    )
}

// Picker selections use the authored format and the date field's current bounds.
function MuiDateControl({ input }: PartProps<'dateField.control'>) {
    const { calendar } = useDateFieldControl()
    const { label } = useField()
    const popper = useSlot('dateField.popper')
    const layout = useSlot('dateField.calendar')
    const ampm = /^[hK]/.test(calendar.timeFormat ?? '')
    const showMeridiem = /[abB]/.test(calendar.pattern.replace(/'([^']|'')*'/g, ''))
    // Only offer an AM/PM choice when the authored format can represent it.
    const clock = (props: Parameters<typeof renderTimeViewClock>[0]) =>
        renderTimeViewClock({ ...props, ampmInClock: showMeridiem })
    const shared = {
        value: calendar.selected,
        onChange: (date: Date | null) => calendar.select(date, calendar.hasTime),
        format: calendar.pattern || undefined,
        minDate: calendar.min,
        maxDate: calendar.max,
        disabled: input.disabled,
        readOnly: input.readOnly,
        onOpen: calendar.opened,
        onClose: calendar.closed,
        slots: { field: MuiDateInput },
        slotProps: {
            popper: { className: popper.className, 'aria-labelledby': label?.id },
            layout: { className: layout.className },
        },
    }

    return calendar.hasTime ? (
        <DateTimePicker
            {...shared}
            ampm={ampm}
            ampmInClock
            viewRenderers={{ hours: clock, minutes: clock, seconds: null }}
        />
    ) : (
        <DatePicker {...shared} />
    )
}

// Buttons: resolve the button slot from the prepared attributes (type, onClick, disabled,
// children). The HTML `color` attribute is dropped: MUI's `color` prop selects a palette colour.
function MuiPrimaryButton({ inputRef, ...button }: PartProps<'button.primary'>) {
    const { color: _htmlColor, ...root } = useSlot('button.primary.root', button)

    return (
        <Button
            variant='contained'
            disableElevation
            {...root}
            ref={inputRef}
        />
    )
}

function MuiSecondaryButton({ inputRef, ...button }: PartProps<'button.secondary'>) {
    const { color: _htmlColor, ...root } = useSlot('button.secondary.root', button)

    return (
        <Button
            variant='outlined'
            {...root}
            ref={inputRef}
        />
    )
}

function MuiHint({ toggle }: PartProps<'hint'>) {
    const { inputRef, ...button } = toggle
    const { color: _htmlColor, ...root } = useSlot('hint.button', button)

    return (
        <>
            <IconButton
                {...root}
                ref={inputRef}
                size='small'
                sx={{
                    color: 'text.secondary',
                    marginInlineStart: '0.25rem',
                    '&[aria-expanded=true]': { bgcolor: 'action.selected', color: 'text.primary' },
                    '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main' },
                }}
            >
                <Assembly.Icon.Help />
            </IconButton>
            <Assembly.Hint.Content />
        </>
    )
}

function MuiFeedback(props: PartProps<'feedback'>) {
    const { error, shortHint, counter } = props
    const root = useSlot('feedback.root', props)
    const messages = useSlot('feedback.messages')

    if (!error && !shortHint && !counter) return null

    return (
        <FormHelperText
            {...root}
            component='div'
            sx={{ '& .fc-error': { color: 'error.main' } }}
        >
            <div {...messages}>
                {error && <Assembly.Field.Error {...error} />}
                {shortHint && <Assembly.Field.ShortHint {...shortHint} />}
            </div>
            {counter && <Assembly.Field.Counter {...counter} />}
        </FormHelperText>
    )
}

// Field layouts. Text-like fields leave out the client's label because MUI renders a floating
// label inside the control. Image, hint and feedback stay Assembly pieces.
function InputFieldLayout() {
    return (
        <>
            <Assembly.Field.Image />
            <Assembly.Input.Control />
            <Assembly.Field.Hint />
            <Assembly.Field.Feedback />
        </>
    )
}

function TextAreaLayout() {
    return (
        <>
            <Assembly.Field.Image />
            <Assembly.Textarea.Control />
            <Assembly.Field.Hint />
            <Assembly.Field.Feedback />
        </>
    )
}

function ComboBoxLayout() {
    return (
        <>
            <Assembly.Field.Image />
            <Assembly.ComboBox.Control />
            <Assembly.Field.Hint />
            <Assembly.Field.Feedback />
        </>
    )
}

function DateFieldLayout() {
    return (
        <>
            <Assembly.Field.Image />
            <Assembly.DateField.Control />
            <Assembly.Field.Hint />
            <Assembly.Field.Feedback />
        </>
    )
}

// Radio and checkbox groups: the runtime's <fieldset> is the group, so the MUI label is its
// legend. It keeps the prepared label's id, which the options' wrapper references.
function SelectionLayout() {
    const { label, state } = useField()
    const legend = useSlot('label.root', { id: label?.id })

    return (
        <>
            {label && (
                <FormLabel
                    {...legend}
                    component='legend'
                    required={state.required}
                    error={Boolean(state.error)}
                >
                    <Assembly.Markdown markdown={label.element.label} inline limitedSyntax />
                </FormLabel>
            )}
            <Assembly.Field.Image />
            <Assembly.Selection.Control />
            <Assembly.Field.Hint />
            <Assembly.Field.Feedback />
        </>
    )
}

// Registered on the form. Everything not listed keeps the supplied component (unstyled).
const components = {
    fields: {
        inputField: InputFieldLayout,
        emailField: InputFieldLayout,
        phoneField: InputFieldLayout,
        numberField: InputFieldLayout,
        shortText: InputFieldLayout,
        passwordField: InputFieldLayout,
        textArea: TextAreaLayout,
        comboBox: ComboBoxLayout,
        dateField: DateFieldLayout,
        radioGroup: SelectionLayout,
        checkBoxGroup: SelectionLayout,
    },
    parts: {
        hint: MuiHint,
        feedback: MuiFeedback,
        'input.control': MuiInput,
        'textarea.control': MuiTextarea,
        'comboBox.control': MuiComboBox,
        'selection.control': MuiSelection,
        'dateField.control': MuiDateControl,
        'button.primary': MuiPrimaryButton,
        'button.secondary': MuiSecondaryButton,
    },
} satisfies FormComponentOverrides

// Ordinary form-level configuration. It reaches the MUI elements because the adapters resolve
// their slots: no autocomplete on text inputs, and classes on the options and the submit button.
const componentProps = {
    'input.input.root': { autoComplete: 'off' },
    'comboBox.listbox.root': { unstyled: 'all' },
    'comboBox.option.root': { className: 'demo-mui-option' },
    'dateField.popper': { unstyled: 'all' },
    'dateField.calendar': { unstyled: 'all' },
    'button.primary.root': { className: 'demo-mui-submit' },
} satisfies ComponentPropsConfig

const theme = createTheme({
    shape: { borderRadius: 6 },
    typography: { fontFamily: 'inherit', button: { textTransform: 'none', fontWeight: 600 } },
})

export const MaterialUiExample = ({ source }: { source: DemoFormSource }) => (
    <ThemeProvider theme={theme}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <FormcentricForm
                {...source}
                unstyled
                className='demo-mui'
                components={components}
                componentProps={componentProps}
            />
        </LocalizationProvider>
    </ThemeProvider>
)
