<script setup lang="ts">
import { onMounted, useTemplateRef, type Component } from 'vue'
import type { PageTranslate } from '../../../i18n/dictionaries'

// The guide is the package's finished HTML page. Links between guides and to headings work inside the
// frame. The page reports the guide's title; the app's head manager owns `document.title`.
defineProps<{
    src?: string
    link: Component
    t: PageTranslate
}>()
const emit = defineEmits<{ title: [title: string] }>()

const frame = useTemplateRef<HTMLIFrameElement>('frame')
const reportTitle = (target: HTMLIFrameElement | null) => {
    const title = target?.contentDocument?.title
    if (title) emit('title', title)
}

// A server-rendered frame can finish loading before hydration attaches the load listener.
onMounted(() => {
    if (frame.value?.contentDocument?.readyState === 'complete') reportTitle(frame.value)
})
</script>

<template>
    <main v-if="src" class="docs-frame-page">
        <iframe
            ref="frame"
            :key="src"
            :src="src"
            :title="t('docs_link_label')"
            class="docs-frame"
            @load="reportTitle($event.target as HTMLIFrameElement)"
        />
    </main>
    <main v-else class="container">
        <h1>{{ t('docs_page_not_found') }}</h1>
        <component :is="link" to="/docs">{{ t('docs_back_link') }}</component>
    </main>
</template>
