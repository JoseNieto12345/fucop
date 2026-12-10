import { useEffect, useState } from 'react'
import { CookieBanner } from './components/CookieBanner'
import { CtaStatsSection, Footer } from './components/CtaStatsFooter'
import { HeroSection } from './components/HeroSection'
import { LegalPage } from './components/LegalPage'
import { Modal, type ModalKind } from './components/Modal'
import { Navbar } from './components/Navbar'
import { ServicesSection } from './components/ServicesSection'
import { ShowcaseSection } from './components/ShowcaseSection'
import { TestimonialSection } from './components/TestimonialSection'
import { TrustedBySection } from './components/TrustedBySection'
import { WebTypesSection } from './components/WebTypesSection'
import { parseLegalHash, type LegalDocId } from './data/legalData'
import {
  loadCookiePreferences,
  loadSessionContext,
  saveCookiePreferences,
  saveSessionContext,
  type CookiePreferences,
} from './utils/cookieConsent'
import './styles/landing.css'

/** Root application coordinating the FUCOP landing page, legal documents, and cookie preferences. */
function App() {
  const [modalKind, setModalKind] = useState<ModalKind>(null)
  const [selectedService, setSelectedService] = useState(
    () => loadSessionContext() ?? 'Software de automatización',
  )
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(() =>
    parseLegalHash(window.location.hash),
  )
  const [cookiePreferences, setCookiePreferences] =
    useState<CookiePreferences | null>(() => loadCookiePreferences())
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false)

  useEffect(() => {
    const handleHashChange = () => {
      const nextLegal = parseLegalHash(window.location.hash)
      setActiveLegalDoc(nextLegal)
      if (nextLegal) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const openQuoteModal = (defaultService = 'Software de automatización') => {
    setSelectedService(defaultService)
    saveSessionContext(defaultService)
    setModalKind('quote')
  }

  const openLegalDoc = (docId: LegalDocId) => {
    setActiveLegalDoc(docId)
    if (window.location.hash !== `#${docId}`) {
      window.history.pushState(null, '', `#${docId}`)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToSection = (href: string) => {
    const scrollToTarget = () => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }

    if (activeLegalDoc) {
      setActiveLegalDoc(null)
      window.history.pushState(null, '', href === '#top' ? '#' : href)
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTarget)
      })
      return
    }

    scrollToTarget()
  }

  const handleSelectService = (serviceTitle: string, href: string) => {
    if (href === '#contacto') {
      openQuoteModal(serviceTitle)
      return
    }
    navigateToSection(href)
  }

  const handleSaveConsent = (preferences: boolean, analytics: boolean) => {
    const saved = saveCookiePreferences(preferences, analytics)
    setCookiePreferences(saved)
    setCookieSettingsOpen(false)
  }

  return (
    <div className="landing-page">
      <Navbar
        onOpenQuote={openQuoteModal}
        onOpenLogin={() => setModalKind('login')}
        onNavigateSection={navigateToSection}
      />

      {activeLegalDoc ? (
        <LegalPage
          docId={activeLegalDoc}
          cookiePreferences={cookiePreferences}
          onSelectDoc={openLegalDoc}
          onBackHome={() => navigateToSection('#top')}
          onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          onOpenQuote={openQuoteModal}
        />
      ) : (
        <main>
          <HeroSection onOpenQuote={openQuoteModal} />
          <TrustedBySection />
          <ServicesSection onSelectService={handleSelectService} />
          <WebTypesSection />
          <ShowcaseSection onOpenQuote={openQuoteModal} />
          <TestimonialSection />
          <CtaStatsSection onOpenQuote={openQuoteModal} />
        </main>
      )}

      <Footer
        onOpenQuote={openQuoteModal}
        onOpenLegal={openLegalDoc}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
        onNavigateSection={navigateToSection}
      />

      {modalKind && (
        <Modal
          key={`${modalKind}-${selectedService}`}
          kind={modalKind}
          defaultService={selectedService}
          onClose={() => setModalKind(null)}
          onOpenLegal={openLegalDoc}
        />
      )}

      <CookieBanner
        key={cookiePreferences?.updatedAt ?? 'uninitialized'}
        visible={cookiePreferences === null}
        settingsOpen={cookieSettingsOpen}
        currentPreferences={cookiePreferences}
        onAcceptAll={() => handleSaveConsent(true, true)}
        onRejectOptional={() => handleSaveConsent(false, false)}
        onSaveCustom={handleSaveConsent}
        onOpenSettings={() => setCookieSettingsOpen(true)}
        onCloseSettings={() => setCookieSettingsOpen(false)}
        onOpenLegal={openLegalDoc}
      />
    </div>
  )
}

export default App
