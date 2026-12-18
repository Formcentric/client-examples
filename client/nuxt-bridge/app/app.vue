<script setup lang="ts">
import { provideFormcentricConfig } from '@formcentric/client/bridges/vue'
import PageLayout from '@demo/vue/page/components/PageLayout.vue'
import { PageLink } from './utils/page-link'
import { useFormcentricProviderConfig } from './utils/runtime-config'

const route = useRoute()
const { locale, setLocale, t } = useI18n()

useHead(() => ({ htmlAttrs: { lang: locale.value } }))

// Provide the shared Formcentric defaults once instead of repeating them on every form.
provideFormcentricConfig(useFormcentricProviderConfig())
</script>

<template>
    <PageLayout :pathname="route.path" :link="PageLink" :locale="locale" :t="t" @locale-change="setLocale">
        <NuxtPage />
    </PageLayout>
</template>
