export type ExampleCard = {
    slug: string
    // The levels of the React guide (Easy → Professional), plus journeys that combine them.
    level: 'easy' | 'beginner' | 'advanced' | 'professional' | 'journey'
}

export type ExampleGroup<Item extends ExampleCard = ExampleCard> = {
    id: string
    examples: readonly Item[]
}
