export const damageMapClass = 'claim-zones'

// The form author picks a presentation in the editor's style_class field. Components react to that
// authored value, never to a field name, so they work for every form that uses the class.
export const hasAuthoredClass = (element: { properties: { style_class?: unknown } }, name: string) =>
    String(element.properties.style_class ?? '')
        .split(/\s+/)
        .includes(name)
