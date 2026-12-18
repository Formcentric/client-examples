<script setup lang="ts">
import FormPage from '@demo/vue/page/pages/FormPage.vue'
import { useFormSources } from '../utils/runtime-config'

const { t } = useI18n()
const formSources = useFormSources().slice(0, 1)
</script>

<template>
    <FormPage kind="single" :sources="formSources" :t="t" v-slot="{ source }">
        <FormcentricDemoForm :source="source" />
    </FormPage>
</template>
