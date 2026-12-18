export function ExampleIntro({
    title,
    description,
    tryLabel,
    instructions,
}: {
    title: string
    description: string
    tryLabel: string
    instructions: string
}) {

    return (
        <section className='page-header'>
            <h1>{title}</h1>
            <p>{description}</p>
            <p className='example-try'>
                <strong>{tryLabel}</strong> {instructions}
            </p>
        </section>
    )
}
