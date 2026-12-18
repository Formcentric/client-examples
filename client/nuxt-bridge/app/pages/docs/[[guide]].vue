<script setup lang="ts">
import { NuxtLink } from '#components'
import DocsPage from '@demo/vue/page/pages/DocsPage.vue'
import { docsSource } from '../../../../../demo/docs/guides'

const route = useRoute()
const { locale, t } = useI18n()
const src = computed(() =>
    docsSource(locale.value === 'de' ? 'de' : 'en', route.params.guide as string | undefined, 'vue-bridge'),
)

// The guide's own title once its frame has loaded; until then the app title stays.
const guideTitle = ref<string>()
watch(src, () => {
    guideTitle.value = undefined
})

useHead(() => (src.value ? { title: guideTitle.value } : { title: t('docs_page_not_found') }))
</script>

<template>
    <DocsPage :src="src" :link="NuxtLink" :t="t" @title="guideTitle = $event" />
</template>
