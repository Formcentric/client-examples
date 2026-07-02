<script setup lang="ts">
import { useAppRuntimeConfig } from '../utils/runtime-config'

const { t } = useI18n()
const appConfig = useAppRuntimeConfig()
const isHeadless = appConfig.environment === 'headless'
const formIds = appConfig.formIds
const headlessFormDefinition = appConfig.headlessFormDefinition
// Headless mode in this demo uses one configured form definition, but the wrapper
// still expects an embed-style identifier to keep the mounted instance stable.
const headlessPlaceholderId = 'headless-development-form'
</script>

<template>
    <main class="container">
        <section class="page-header">
            <h1>{{ t('forms.title') }}</h1>
            <p>{{ t('forms.description') }}</p>
        </section>

        <section>
            <FormcentricDemoForm
                v-if="isHeadless"
                class="form-card"
                :id="headlessPlaceholderId"
                :form-definition="headlessFormDefinition"
            />
            <template v-else>
                <FormcentricDemoForm
                    v-for="formId in formIds"
                    :key="formId"
                    class="form-card"
                    :id="formId"
                />
            </template>
        </section>
    </main>
</template>
