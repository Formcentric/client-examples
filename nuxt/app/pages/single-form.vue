<script setup lang="ts">
import { useAppRuntimeConfig } from '../utils/runtime-config'

const { t } = useI18n()
const appConfig = useAppRuntimeConfig()
const isHeadlessEnvironment = appConfig.environment === 'headless'
const headlessFormDefinition = appConfig.headlessFormDefinition
// Headless mode in this demo uses one configured form definition, but the wrapper
// still expects an embed-style identifier to keep the mounted instance stable.
const headlessPlaceholderId = 'headless-development-form'
const firstCloudFormId = appConfig.formIds[0]
</script>

<template>
    <main class="container">
        <section class="page-header">
            <h1>{{ t('single_form.title') }}</h1>
            <p>{{ t('single_form.description') }}</p>
        </section>

        <section>
            <FormcentricDemoForm
                v-if="isHeadlessEnvironment"
                class="form-card"
                :id="headlessPlaceholderId"
                :form-definition="headlessFormDefinition"
            />
            <FormcentricDemoForm
                v-else-if="firstCloudFormId"
                class="form-card"
                :id="firstCloudFormId"
            />
            <p v-else>{{ t('single_form.no_cloud_forms') }}</p>
        </section>
    </main>
</template>
