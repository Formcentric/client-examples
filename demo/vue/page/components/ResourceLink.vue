<script setup lang="ts">
import { computed, type Component } from 'vue'

const props = defineProps<{
    link: Component
    icon: string
    href: string
    heading: string
    subheading: string
}>()

const isExternal = computed(() => props.href.startsWith('http'))
</script>

<template>
    <component
        :is="isExternal ? 'a' : link"
        :href="isExternal ? href : undefined"
        :to="isExternal ? undefined : href"
        :target="isExternal ? '_blank' : undefined"
        :rel="isExternal ? 'noopener noreferrer' : undefined"
        class="resource-link"
    >
        <span>{{ icon }}</span>
        <div>
            <h3>{{ heading }}</h3>
            <p>{{ subheading }}</p>
        </div>
    </component>
</template>
