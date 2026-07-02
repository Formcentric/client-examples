<template>
  <header class="site-header">
    <nav class="site-nav">
      <div class="nav-top-row">
        <NuxtLink
          to="/"
          class="brand"
          no-prefetch
          @click="closeMenu"
        >
          <img
            class="brand-logo"
            src="/formcentric-logo.svg"
            alt="Formcentric"
          />
        </NuxtLink>
        <button
          type="button"
          class="burger-button"
          :aria-expanded="isMenuOpen"
          aria-controls="primary-nav"
          @click="toggleMenu"
        >
          <span class="sr-only">Toggle navigation</span>
          <span
            aria-hidden="true"
            class="burger-lines"
          >
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <ul
        id="primary-nav"
        :class="['nav-list', { 'nav-list-open': isMenuOpen }]"
      >
        <li>
          <NuxtLink
            :class="navLinkClass(route.path === '/single-form')"
            to="/single-form"
            no-prefetch
            @click="closeMenu"
          >
            {{ $t('single_form_link_label') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            :class="navLinkClass(route.path === '/forms')"
            to="/forms"
            no-prefetch
            @click="closeMenu"
          >
            {{ $t('form_link_label') }}
          </NuxtLink>
        </li>
        <li>
          <a
            :href="`https://help.formcentric.com/${locale}`"
            class="nav-link"
            target="_blank"
            rel="noopener noreferrer"
            @click="closeMenu"
          >
            {{ $t('docs_link_label') }}
          </a>
        </li>
        <li>
          <label
            class="sr-only"
            for="locale-select"
          >
            Language
          </label>
          <div class="lang-select-wrap">
            <select
              id="locale-select"
              :value="locale"
              class="lang-select"
              @change="onLocaleChange"
            >
              <option value="en">EN</option>
              <option value="de">DE</option>
            </select>
            <span
              class="lang-select-caret"
              aria-hidden="true"
            >
              <ChevronIcon />
            </span>
          </div>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
const { setLocale, locale } = useI18n()
const route = useRoute()
const isMenuOpen = ref(false)
const navLinkClass = (isActive: boolean) => ['nav-link', { 'nav-link-active': isActive }]

watch(
    () => route.path,
    () => {
        isMenuOpen.value = false
    },
)

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
    isMenuOpen.value = false
}

const onLocaleChange = (event: Event) => {
    const target = event.target as HTMLSelectElement | null
    if (!target || target.value === locale.value) return
    setLocale(target.value as 'en' | 'de')
    closeMenu()
}
</script>
