import { Assembly, type PartProps } from '@formcentric/client-react'

// Match the authored option values to regions in the SVG. Labels can be translated or reordered.
const damageZones = {
    front: 'M64 13C44 13 32 19 29 38l-1 16q36-12 72 0l-1-16c-3-19-15-25-35-25Z',
    rear: 'M28 178q36 14 72 0v7c-2 17-13 25-36 25s-34-8-36-25Z',
    left: 'M29 63l9 23v63l-9 22Z',
    right: 'M99 63l-9 23v63l9 22Z',
    roof: 'M46 86h36q4 0 4 4v51q0 4-4 4H46q-4 0-4-4V90q0-4 4-4Z',
    windscreen: 'M36 58q28-10 56 0l-8 22H44Z',
    rear_window: 'M44 151h40l8 23q-28 10-56 0Z',
    wheels: 'M17 43h8v32h-8q-4 0-4-4V47q0-4 4-4ZM111 43h-8v32h8q4 0 4-4V47q0-4-4-4ZM17 151h8v32h-8q-4 0-4-4v-24q0-4 4-4ZM111 151h-8v32h8q4 0 4-4v-24q0-4-4-4Z',
}

export function DamageVehicle({ selectedValues }: { selectedValues: readonly string[] }) {
    return (
        <svg
            className='claim-map__vehicle'
            viewBox='0 0 128 224'
            aria-hidden='true'
        >
            <path
                className='claim-map__body'
                d='M64 9C40 9 27 17 24 40l-1 140c0 25 14 35 41 35s41-10 41-35l-1-140C101 17 88 9 64 9Z'
            />
            {Object.entries(damageZones).map(([zone, path]) => (
                <path
                    key={zone}
                    className='claim-map__area'
                    data-zone={zone}
                    data-selected={selectedValues.includes(zone) || undefined}
                    d={path}
                />
            ))}
            <path
                className='claim-map__details'
                d='M34 28l10-6m50 6-10-6M35 192l8 5m50-5-8 5M24 82l-8-4m88 4 8-4'
            />
        </svg>
    )
}

export function DamageMap({ options }: PartProps<'selection.control'>) {
    const selected = options.filter(item => item.selected)
    const selectedValues = selected.map(item => item.option.value).filter(value => typeof value === 'string')
    const count = selected.length

    return (
        <div className='claim-map'>
            <div className='claim-map__panel'>
                <DamageVehicle selectedValues={selectedValues} />
                <div className='claim-map__options'>
                    <Assembly.Selection.Options>
                        {() => (
                            <div className='claim-map__zone'>
                                <Assembly.Selection.OptionInput />
                                <Assembly.Selection.OptionLabel />
                            </div>
                        )}
                    </Assembly.Selection.Options>
                </div>
            </div>
            <p
                className='claim-map__count'
                aria-live='polite'
            >
                {count === 0 ? 'No areas selected' : count === 1 ? '1 area selected' : `${count} areas selected`}
            </p>
        </div>
    )
}
