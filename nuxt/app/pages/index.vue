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
                <NuxtLogo class="framework-logo" />
            </div>

            <h1 class="hero-headline-hidden">{{ t('hero.headline') }}</h1>
            <p>{{ t('hero.subheadline') }}</p>
            <NuxtLink
                to="/forms"
                no-prefetch
                class="button-primary"
            >
                {{ t('cta_button_label') }}
            </NuxtLink>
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
                    <NuxtLink
                        to="/single-form"
                        no-prefetch
                        class="button-primary"
                    >
                        {{ t('landing.open_single_form') }}
                    </NuxtLink>
                    <NuxtLink
                        to="/forms"
                        no-prefetch
                        class="button-primary"
                    >
                        {{ t('landing.open_multiple_forms') }}
                    </NuxtLink>
                </div>
            </div>
        </section>

        <HorizontalDivider />

        <section class="card-section">
            <h2>{{ t('resources.title') }}</h2>
            <div class="resource-grid">
                <ResourceLink
                    icon="📁"
                    url="https://github.com"
                    :heading="t('resources.github')"
                    :subheading="t('code_example.view_source')"
                />
                <ResourceLink
                    icon="📖"
                    url="https://help.formcentric.com"
                    :heading="t('resources.formcentric_docs')"
                    subheading="help.formcentric.com"
                />
                <ResourceLink
                    icon="🚀"
                    url="https://nuxt.com/docs"
                    :heading="t('resources.framework_docs')"
                    subheading="nuxt.com/docs"
                />
                <ResourceLink
                    icon="📝"
                    url="/forms"
                    :prefetch="false"
                    :heading="t('form_link_label')"
                    :subheading="t('cta_button_label')"
                />
            </div>
        </section>
    </main>
</template>

<script setup>
const { t } = useI18n()
</script>
