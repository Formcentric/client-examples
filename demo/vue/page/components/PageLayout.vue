<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'
import type { PageLocale, PageTranslate } from '../../../i18n/dictionaries'
import { getNavigationLinks, isNavigationLinkActive } from '../../../routing/links'

const props = defineProps<{
    pathname: string
    link: Component
    locale: PageLocale
    t: PageTranslate
    customizationHref?: string
}>()

const emit = defineEmits<{ 'locale-change': [locale: PageLocale] }>()
const isMenuOpen = ref(false)

function closeMenu() {
    isMenuOpen.value = false
}

const selectedLocale = computed({
    get: () => props.locale,
    set: (locale: PageLocale) => {
        if (locale === props.locale) return
        emit('locale-change', locale)
        closeMenu()
    },
})

watch(() => props.pathname, closeMenu)
</script>

<template>
    <div>
        <header class="site-header">
            <nav class="site-nav" :aria-label="t('navigation.main')">
                <div class="nav-top-row">
                    <component :is="link" to="/" class="brand" :aria-label="t('navigation.home')" @click="closeMenu">
                        <img class="brand-logo" src="/formcentric-logo.svg" alt="Formcentric" />
                    </component>
                    <button
                        type="button"
                        class="burger-button"
                        :aria-expanded="isMenuOpen"
                        aria-controls="primary-nav"
                        @click="isMenuOpen = !isMenuOpen"
                    >
                        <span class="sr-only">{{ t('navigation.toggle') }}</span>
                        <span class="burger-lines" aria-hidden="true"><span /><span /><span /></span>
                    </button>
                </div>
                <ul id="primary-nav" :class="['nav-list', { 'nav-list-open': isMenuOpen }]">
                    <li v-for="{ href, label } in getNavigationLinks(t, customizationHref)" :key="href">
                        <component
                            :is="link"
                            :to="href"
                            :class="['nav-link', { 'nav-link-active': isNavigationLinkActive(pathname, href) }]"
                            @click="closeMenu"
                        >
                            {{ label }}
                        </component>
                    </li>
                    <li>
                        <label class="sr-only" for="locale-select">{{ t('navigation.language') }}</label>
                        <div class="lang-select-wrap">
                            <select id="locale-select" v-model="selectedLocale" class="lang-select">
                                <option value="en" :selected="locale === 'en'">EN</option>
                                <option value="de" :selected="locale === 'de'">DE</option>
                            </select>
                            <span class="lang-select-caret" aria-hidden="true"></span>
                        </div>
                    </li>
                </ul>
            </nav>
        </header>
        <slot />
        <footer class="site-footer">
            <p>{{ t('footer.description') }}</p>
        </footer>
    </div>
</template>
