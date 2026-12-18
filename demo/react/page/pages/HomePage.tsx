'use client'

import { getResourceLinks } from '../../../routing/links'
import { appBranding } from '../../../branding'
import { PageLink } from '../components/PageLink'
import { FeatureBlock } from '../components/FeatureBlock'
import { HorizontalDivider } from '../components/HorizontalDivider'
import { ListItem } from '../components/ListItem'
import { ResourceLink } from '../components/ResourceLink'
import { useI18n } from '../i18n/LocaleProvider'

export const HomePage = ({ app, customizationHref }: { app: keyof typeof appBranding; customizationHref?: string }) => {
  const { t } = useI18n()
  const branding = appBranding[app]

  return (
    <main className="container">
      <section className="hero">
        <div className="logo-row">
          <img className="formcentric-logo" src="/formcentric-logo.svg" alt="Formcentric" />
          <span className="plus">+</span>
          <img className="framework-logo" src={branding.logo} alt={branding.name} />
        </div>

        <h1 className="hero-headline-hidden">{t('hero.headline')}</h1>
        <p>{t('hero.subheadline')}</p>
        <PageLink href="/forms" className="button-primary">
          {t('cta_button_label')}
        </PageLink>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('overview.title')}</h2>
        <p>{t('overview.description')}</p>
        <div className="soft-card">
          <h3>{t('overview.what_is_formcentric')}</h3>
          <p>{t('overview.formcentric_description')}</p>
        </div>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('features.title')}</h2>
        <div className="feature-grid">
          <FeatureBlock icon="📦" heading={t('features.form_embedding')} subheading={t('features.form_embedding_desc')} />
          <FeatureBlock icon="🔄" heading={t('features.lifecycle')} subheading={t('features.lifecycle_desc')} />
          <FeatureBlock icon="📘" heading={t('features.typescript')} subheading={t('features.typescript_desc')} />
        </div>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('how_it_works.title')}</h2>
        <p>{t('how_it_works.intro')}</p>
        <ListItem heading={t('how_it_works.step1_title')} subheading={t('how_it_works.step1_desc', { component: '<FormcentricForm>' })} />
        <ListItem heading={t('how_it_works.step2_title')} subheading={t('how_it_works.step2_desc')} />
        <ListItem heading={t('how_it_works.step3_title')} subheading={t('how_it_works.step3_desc')} />
        <div className="soft-card">
          <p>
            <strong>{t('how_it_works.important_note')}</strong> {t('how_it_works.important_note_text', { component: '<FormcentricForm>' })}
          </p>
        </div>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('code_example.title')}</h2>
        <div className="soft-card">
          <p>{t('overview.description')}</p>
          <p>{t('landing.formless_description')}</p>
          <p>{t('landing.integration_docs')}</p>
          <div className="route-box">
            {t('landing.route_root')}
            <br />
            {t('landing.route_single')}
            <br />
            {t('landing.route_forms')}
          </div>
          <div className="button-row">
            <PageLink href="/single-form" className="button-primary">
              {t('landing.open_single_form')}
            </PageLink>
            <PageLink href="/forms" className="button-primary">
              {t('landing.open_multiple_forms')}
            </PageLink>
          </div>
        </div>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('resources.title')}</h2>
        <div className="resource-grid">
          {getResourceLinks(t, branding.docsUrl, customizationHref).map(({ href, icon, label, description }) => (
            <ResourceLink
              key={href}
              icon={icon}
              url={href}
              heading={label}
              subheading={description}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
