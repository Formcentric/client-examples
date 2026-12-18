<script setup lang="ts">
import type { PageTranslate } from '../../../i18n/dictionaries'
import type { DemoFormSource } from '../../../runtime/types'

defineProps<{ kind: 'single' | 'multiple'; sources: readonly DemoFormSource[]; t: PageTranslate }>()
</script>

<template>
    <main class="container">
        <section class="page-header">
            <h1>{{ t(kind === 'single' ? 'single_form.title' : 'forms.title') }}</h1>
            <p>{{ t(kind === 'single' ? 'single_form.description' : 'forms.description') }}</p>
        </section>
        <section
            v-for="source in sources"
            :key="source.embedId"
            class="form-card"
        >
            <slot :source="source" />
        </section>
        <p v-if="kind === 'single' && sources.length === 0">{{ t('single_form.no_cloud_forms') }}</p>
    </main>
</template>
