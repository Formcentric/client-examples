<script setup lang="ts">
import { FormcentricForm } from '@formcentric/client/bridges/vue'
import '@formcentric/client/themes/geneva/styles.css'
import '@formcentric/client/themes/geneva/script.js'
import type { DemoFormSource } from '../../../../demo/runtime/types'

const props = withDefaults(
    defineProps<{
        source: DemoFormSource
        dataUrl?: string
        srcUrl?: string
    }>(),
    {
        dataUrl: '',
        srcUrl: '',
    },
)
const normalizeUrl = (value?: string) => value?.trim().replace(/\/+$/, '') ?? ''
// Keep this component focused on per-form inputs. Shared transport, theme, and
// other wrapper defaults are provided once at the app root.
const formConfig = computed(() => ({
    embedId: props.source.embedId,
    ...(props.source.formDefinition ? { formDefinition: props.source.formDefinition } : {}),
    ...(normalizeUrl(props.dataUrl) ? { dataUrl: normalizeUrl(props.dataUrl) } : {}),
    ...(normalizeUrl(props.srcUrl) ? { srcUrl: normalizeUrl(props.srcUrl) } : {}),
}))
</script>

<template>
    <section>
        <FormcentricForm v-bind="formConfig" />
    </section>
</template>
