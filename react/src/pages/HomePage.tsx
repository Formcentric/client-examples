import { AppLink } from '../components/AppLink'
import { FeatureBlock } from '../components/ui/FeatureBlock'
import { HorizontalDivider } from '../components/ui/HorizontalDivider'
import { ListItem } from '../components/ui/ListItem'
import { ResourceLink } from '../components/ui/ResourceLink'
import { ReactLogo } from '../components/ReactLogo'
import { useI18n } from '../i18n/useI18n'

export const HomePage = () => {
  const { t } = useI18n()

  return (
    <main className="container">
      <section className="hero">
        <div className="logo-row">
          <img className="formcentric-logo" src="/formcentric-logo.svg" alt="Formcentric" />
          <span className="plus">+</span>
          <ReactLogo className="framework-logo" />
        </div>

        <h1 className="hero-headline-hidden">{t('hero.headline')}</h1>
        <p>{t('hero.subheadline')}</p>
        <AppLink href="/forms" className="button-primary">
          {t('cta_button_label')}
        </AppLink>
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
            <AppLink href="/single-form" className="button-primary">
              {t('landing.open_single_form')}
            </AppLink>
            <AppLink href="/forms" className="button-primary">
              {t('landing.open_multiple_forms')}
            </AppLink>
          </div>
        </div>
      </section>

      <HorizontalDivider />

      <section className="card-section">
        <h2>{t('resources.title')}</h2>
        <div className="resource-grid">
          <ResourceLink icon="📁" url="https://github.com" heading={t('resources.github')} subheading={t('code_example.view_source')} />
          <ResourceLink icon="📖" url="https://help.formcentric.com" heading={t('resources.formcentric_docs')} subheading="help.formcentric.com" />
          <ResourceLink icon="🚀" url="https://react.dev" heading={t('resources.framework_docs')} subheading="react.dev" />
          <ResourceLink icon="📝" url="/forms" heading={t('form_link_label')} subheading={t('cta_button_label')} />
        </div>
      </section>
    </main>
  )
}
