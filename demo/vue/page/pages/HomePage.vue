<script setup lang="ts">
import type { Component } from 'vue'
import type { PageTranslate } from '../../../i18n/dictionaries'
import { appBranding } from '../../../branding'
import { getResourceLinks } from '../../../routing/links'
import FeatureBlock from '../components/FeatureBlock.vue'
import HorizontalDivider from '../components/HorizontalDivider.vue'
import ListItem from '../components/ListItem.vue'
import ResourceLink from '../components/ResourceLink.vue'

defineProps<{
    link: Component
    t: PageTranslate
    app: keyof typeof appBranding
    customizationHref?: string
}>()
</script>

<template>
    <main class="container">
        <section class="hero">
            <div class="logo-row">
                <img
                    class="formcentric-logo"
                    src="/formcentric-logo.svg"
                    alt="Formcentric"
                />
                <span class="plus">+</span>
                <img class="framework-logo" :src="appBranding[app].logo" :alt="appBranding[app].name" />
            </div>

            <h1 class="hero-headline-hidden">{{ t('hero.headline') }}</h1>
            <p>{{ t('hero.subheadline') }}</p>
            <component
                :is="link"
                to="/forms"
                class="button-primary"
            >
                {{ t('cta_button_label') }}
            </component>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('overview.title') }}</h2>
            <p>{{ t('overview.description') }}</p>
            <div class="soft-card">
                <h3>{{ t('overview.what_is_formcentric') }}</h3>
                <p>{{ t('overview.formcentric_description') }}</p>
            </div>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('features.title') }}</h2>
            <div class="feature-grid">
                <FeatureBlock icon="📦" :heading="t('features.form_embedding')" :subheading="t('features.form_embedding_desc')" />
                <FeatureBlock icon="🔄" :heading="t('features.lifecycle')" :subheading="t('features.lifecycle_desc')" />
                <FeatureBlock icon="📘" :heading="t('features.typescript')" :subheading="t('features.typescript_desc')" />
            </div>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('how_it_works.title') }}</h2>
            <p>{{ t('how_it_works.intro') }}</p>
            <ListItem
                :heading="t('how_it_works.step1_title')"
                :subheading="t('how_it_works.step1_desc', { component: '<FormcentricForm>' })"
            />
            <ListItem
                :heading="t('how_it_works.step2_title')"
                :subheading="t('how_it_works.step2_desc')"
            />
            <ListItem
                :heading="t('how_it_works.step3_title')"
                :subheading="t('how_it_works.step3_desc')"
            />
            <div class="soft-card">
                <p>
                    <strong>{{ t('how_it_works.important_note') }}</strong>
                    {{ t('how_it_works.important_note_text', { component: '<FormcentricForm>' }) }}
                </p>
            </div>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('code_example.title') }}</h2>
            <div class="soft-card">
                <p>{{ t('overview.description') }}</p>
                <p>{{ t('landing.formless_description') }}</p>
                <p>{{ t('landing.integration_docs') }}</p>
                <div class="route-box">
                    {{ t('landing.route_root') }}
                    <br />
                    {{ t('landing.route_single') }}
                    <br />
                    {{ t('landing.route_forms') }}
                </div>
                <div class="button-row">
                    <component
                        :is="link"
                        to="/single-form"
                        class="button-primary"
                    >
                        {{ t('landing.open_single_form') }}
                    </component>
                    <component
                        :is="link"
                        to="/forms"
                        class="button-primary"
                    >
                        {{ t('landing.open_multiple_forms') }}
                    </component>
                </div>
            </div>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('resources.title') }}</h2>
            <div class="resource-grid">
                <ResourceLink
                    v-for="{ icon, href, label, description } in getResourceLinks(t, appBranding[app].docsUrl, customizationHref)"
                    :key="href"
                    :link="link"
                    :icon="icon"
                    :href="href"
                    :heading="label"
                    :subheading="description"
                />
            </div>
        </section>
    </main>
</template>
