<script setup lang="ts">
interface ListItemProps {
    heading: string
    subheading: string
}

defineProps<ListItemProps>()
</script>

<template>
    <div class="list-item">
        <h3>{{ heading }}</h3>
        <p>{{ subheading }}</p>
    </div>
</template>
