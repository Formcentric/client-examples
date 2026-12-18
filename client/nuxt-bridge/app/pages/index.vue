<script setup lang="ts">
import HomePage from '@demo/vue/page/pages/HomePage.vue'
import { PageLink } from '../utils/page-link'

const { t } = useI18n()
</script>

<template>
    <HomePage app="nuxt" :link="PageLink" :t="t" />
</template>
