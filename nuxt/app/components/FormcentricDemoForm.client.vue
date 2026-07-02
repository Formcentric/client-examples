<script setup lang="ts">
import { FormcentricForm } from '@formcentric/client-vue'
import '@formcentric/client/themes/geneva/styles.css'
import '@formcentric/client/themes/geneva/script.js'

const props = withDefaults(
    defineProps<{
        id: string
        formDefinition?: string
        dataUrl?: string
        srcUrl?: string
    }>(),
    {
        formDefinition: undefined,
        dataUrl: '',
        srcUrl: '',
    },
)
const normalizeUrl = (value?: string) => value?.trim().replace(/\/+$/, '') ?? ''
// Keep this component focused on per-form inputs. Shared transport, theme, and
// other wrapper defaults are provided once at the app root.
const formConfig = computed(() => ({
    embedId: props.id,
    ...(props.formDefinition ? { formDefinition: props.formDefinition } : {}),
    ...(normalizeUrl(props.dataUrl) ? { dataUrl: normalizeUrl(props.dataUrl) } : {}),
    ...(normalizeUrl(props.srcUrl) ? { srcUrl: normalizeUrl(props.srcUrl) } : {}),
}))
</script>

<template>
    <section>
        <FormcentricForm v-bind="formConfig" />
    </section>
</template>
