<script setup lang="ts">
interface ResourceLinkProps {
    icon: string
    url: string
    heading: string
    subheading: string
    prefetch?: boolean
}

const { url, prefetch = true } = defineProps<ResourceLinkProps>()

const isExternal = computed(() => url.startsWith('http'))
</script>

<template>
    <NuxtLink
        :to="isExternal ? undefined : url"
        :href="isExternal ? url : undefined"
        :target="isExternal ? '_blank' : undefined"
        :rel="isExternal ? 'noopener noreferrer' : undefined"
        :prefetch="isExternal ? undefined : prefetch"
        class="resource-link"
    >
        <span>{{ icon }}</span>
        <div>
            <h3>{{ heading }}</h3>
            <p>{{ subheading }}</p>
        </div>
    </NuxtLink>
</template>
