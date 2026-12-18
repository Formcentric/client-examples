<script setup lang="ts">
interface FeatureBlockProps {
    icon: string
    heading: string
    subheading: string
}

defineProps<FeatureBlockProps>()
</script>

<template>
    <div class="feature-block">
        <div class="feature-icon" aria-hidden>
            {{ icon }}
        </div>
        <h3>{{ heading }}</h3>
        <p>{{ subheading }}</p>
    </div>
</template>
