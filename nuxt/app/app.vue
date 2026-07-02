<script setup lang="ts">
import { provideFormcentricConfig } from '@formcentric/client-vue'
import { useFormcentricProviderConfig } from './utils/runtime-config'

// Provide the shared Formcentric defaults once instead of repeating them on every form.
provideFormcentricConfig(useFormcentricProviderConfig())
</script>

<template>
    <div>
        <Header />
        <NuxtPage />
        <Footer />
    </div>
</template>
