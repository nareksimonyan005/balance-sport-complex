import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BalanceLogo } from './components/BalanceLogo';
import { ContactSection } from './components/ContactSection';
import { DavtashenSection } from './components/DavtashenSection';
import { FaqSection } from './components/FaqSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PricingSection } from './components/PricingSection';
import { ScheduleSection } from './components/ScheduleSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialProofSection } from './components/SocialProofSection';
import { TrainersSection } from './components/TrainersSection';
import { TrialSection } from './components/TrialSection';
import { HERO_IMAGE, SECTION_BACKGROUNDS } from './data/images';
import { i18n, LANGUAGES, POOL_COACH_KEYS, type Language, type TimeSlotKey } from './i18n';
import { CLASS_SCHEDULE, GROUP_TRAINERS } from './schedule';
import { getYerevanStatus } from './utils/yerevanTime';

const NAV_IDS = ['services', 'schedule', 'pricing', 'trainers', 'contact'] as const;
type NavSectionId = (typeof NAV_IDS)[number];

export default function App() {
  const [lang, setLang] = useState<Language>('hy');
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [trialTimeSlot, setTrialTimeSlot] = useState<TimeSlotKey>('morning');
  const [trialSelectSignal, setTrialSelectSignal] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSectionId | null>(null);

  const heroRef = useRef<HTMLElement | null>(null);
  const [yerevanStatus] = useState(() => getYerevanStatus());

  const t = i18n[lang];
  const totalClassesPerWeek = CLASS_SCHEDULE.length;
  const totalTrainers = GROUP_TRAINERS.length + POOL_COACH_KEYS.length;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  useEffect(() => {
    const updateScrollState = () => {
      const heroEl = heroRef.current;
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom <= 72);
      }

      const probeY = 120;
      let current: NavSectionId | null = null;
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = id;
          break;
        }
      }
      setActiveNav(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const navItems: ReadonlyArray<{ id: NavSectionId; href: string; label: string }> = [
    { id: 'services', href: '#services', label: t.nav.services },
    { id: 'schedule', href: '#schedule', label: t.nav.schedule },
    { id: 'pricing', href: '#pricing', label: t.nav.pricing },
    { id: 'trainers', href: '#trainers', label: t.nav.trainers },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
  };

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleSelectPackageSlot = (slot: TimeSlotKey) => {
    setTrialTimeSlot(slot);
    setTrialSelectSignal((prev) => prev + 1);
  };

  const headerSolid = pastHero || menuOpen;

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[#111111] text-[#111111] pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0 overflow-x-clip"
    >
      <header
        className={`sticky top-0 z-40 ${
          headerSolid
            ? 'bg-[#FFFFFF] border-b border-[#111111]/12 text-[#111111]'
            : 'bg-[#111111] border-b border-[#FFFFFF]/10 text-[#FFFFFF]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          <BalanceLogo
            wordmarkAfterB={t.brand.wordmarkAfterB}
            sublabel={t.brand.sublabel}
            ariaLabel={t.brand.ariaLabel}
            variant={headerSolid ? 'light' : 'dark'}
          />

          <nav
            aria-label={t.nav.mainNavLabel}
            className="hidden lg:flex items-center gap-6 text-[14px] font-bold"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    headerSolid
                      ? isActive
                        ? 'text-[#111111] border-[#1F5A32]'
                        : 'text-[#111111]/75 border-transparent hover:text-[#1F5A32]'
                      : isActive
                        ? 'text-[#FFFFFF] border-[#3DBE5C]'
                        : 'text-[#F2F0EB]/82 border-transparent hover:text-[#3DBE5C]'
                  } ${headerSolid ? 'focus-visible:outline-[#1F5A32]' : 'focus-visible:outline-[#3DBE5C]'}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className={`hidden sm:flex items-center p-0.5 rounded-full border ${
                headerSolid
                  ? 'bg-[#F2F0EB] border-[#111111]/10'
                  : 'bg-[#1A1A1A] border-[#FFFFFF]/15'
              }`}
            >
              {LANGUAGES.map((option) => {
                const isActive = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => handleLanguageChange(option.code)}
                    aria-pressed={isActive}
                    className={`px-2.5 py-1.5 text-[12px] font-bold tracking-[0.04em] rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      headerSolid
                        ? isActive
                          ? 'bg-[#FFFFFF] text-[#111111] focus-visible:outline-[#1F5A32]'
                          : 'text-[#111111]/65 hover:text-[#111111] focus-visible:outline-[#1F5A32]'
                        : isActive
                          ? 'bg-[#3DBE5C] text-[#111111] focus-visible:outline-[#3DBE5C]'
                          : 'text-[#F2F0EB]/75 hover:text-[#FFFFFF] focus-visible:outline-[#3DBE5C]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <a
              href="#trial"
              className={`inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                headerSolid
                  ? 'bg-[#1F5A32] text-[#FFFFFF] hover:bg-[#23703C] focus-visible:outline-[#1F5A32]'
                  : 'bg-[#3DBE5C] text-[#111111] hover:bg-[#FFFFFF] focus-visible:outline-[#3DBE5C]'
              }`}
            >
              {t.nav.join}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                headerSolid
                  ? 'text-[#111111] hover:bg-[#F2F0EB] focus-visible:outline-[#1F5A32]'
                  : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/10 focus-visible:outline-[#3DBE5C]'
              }`}
            >
              {menuOpen ? (
                <X className="w-5 h-5" strokeWidth={2} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav" className="lg:hidden bg-[#FFFFFF] border-t border-[#111111]/10">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              <div
                role="group"
                aria-label={t.nav.languageLabel}
                className="sm:hidden flex items-center bg-[#F2F0EB] p-0.5 rounded-full self-start mb-3 border border-[#111111]/10"
              >
                {LANGUAGES.map((option) => {
                  const isActive = lang === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleLanguageChange(option.code)}
                      aria-pressed={isActive}
                      className={`px-3 py-2 text-[12px] font-bold tracking-[0.04em] rounded-full min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#111111]'
                          : 'text-[#111111]/65 hover:text-[#111111]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`py-3 px-2 text-[15px] font-bold border-b border-[#111111]/8 last:border-b-0 min-h-[44px] flex items-center hover:text-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F5A32] ${
                      isActive ? 'text-[#1F5A32]' : 'text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        {/* 1. Hero (dark) */}
        <section
          ref={heroRef}
          className="relative bg-[#111111] text-[#FFFFFF] overflow-hidden"
        >
          {!heroImageFailed ? (
            <img
              src={HERO_IMAGE}
              alt={t.hero.imageAlt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setHeroImageFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-[#111111]" />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111111]/94 via-[#111111]/74 to-[#111111]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111]/82 via-transparent to-[#111111]/35"
          />

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 min-h-[540px] lg:min-h-[620px] flex flex-col justify-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span
                  className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[12px] font-extrabold border whitespace-nowrap ${
                    yerevanStatus.isOpen
                      ? 'bg-[#3DBE5C] border-[#3DBE5C] text-[#111111]'
                      : 'bg-[#111111]/75 border-[#FFFFFF]/30 text-[#F2F0EB]'
                  }`}
                >
                  {yerevanStatus.isOpen ? t.hero.openNow : t.hero.closedNow}
                </span>

                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#FFFFFF]/25 bg-[#111111]/65 text-[12px] font-bold text-[#F2F0EB]">
                  {t.hero.badge}
                </span>
              </div>

              <h1 className="text-[40px] sm:text-[48px] lg:text-[64px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#FFFFFF] [text-wrap:balance]">
                {t.hero.headlinePrefix}{' '}
                <span className="underline decoration-[#3DBE5C] decoration-[5px] underline-offset-[8px]">
                  {t.hero.headlineAccent}
                </span>
              </h1>

              <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.5] text-[#F2F0EB]/90 max-w-xl">
                {t.hero.subline}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#trial"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-[#1F5A32] text-[#FFFFFF] text-[15px] font-bold text-center sm:whitespace-nowrap hover:bg-[#23703C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                >
                  {t.hero.primaryCta}
                </a>

                <a
                  href={t.hero.phoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[#FFFFFF]/35 bg-[#111111]/60 text-[#FFFFFF] text-[15px] font-bold text-center sm:whitespace-nowrap tabular-nums hover:bg-[#FFFFFF] hover:text-[#111111] hover:border-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>

              <p className="mt-6 text-[13px] sm:text-[14px] font-medium text-[#F2F0EB]/82 tabular-nums">
                {t.hero.trustRow}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Stats strip (dark photo with #111111/85 overlay) */}
        <section
          aria-label={t.stats.ariaLabel}
          className="relative overflow-hidden bg-[#111111] text-[#FFFFFF] border-b border-[#FFFFFF]/10"
        >
          <img
            src={SECTION_BACKGROUNDS.stats}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#111111]/85" />

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="min-w-0">
                <dt className="text-[13px] sm:text-[14px] font-semibold text-[#F2F0EB]/82">
                  {t.stats.daysLabel}
                </dt>
                <dd className="mt-1 text-[32px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#FFFFFF] tabular-nums">
                  {t.stats.daysValue}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[13px] sm:text-[14px] font-semibold text-[#F2F0EB]/82">
                  {t.stats.classesLabel}
                </dt>
                <dd className="mt-1 text-[32px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#3DBE5C] tabular-nums">
                  {totalClassesPerWeek}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[13px] sm:text-[14px] font-semibold text-[#F2F0EB]/82">
                  {t.stats.trainersLabel}
                </dt>
                <dd className="mt-1 text-[32px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#FFFFFF] tabular-nums">
                  {totalTrainers}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[13px] sm:text-[14px] font-semibold text-[#F2F0EB]/82">
                  {t.stats.followersLabel}
                </dt>
                <dd className="mt-1 text-[32px] lg:text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#3DBE5C] tabular-nums">
                  {t.stats.followersValue}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 3. Services (white) */}
        <ServicesSection t={t} />

        {/* 4. Schedule (off-white) */}
        <ScheduleSection t={t} initialDay={yerevanStatus.dayKey} />

        {/* 5. Pricing (dark) */}
        <PricingSection t={t} onSelectTimeSlot={handleSelectPackageSlot} />

        {/* 6. FAQ (off-white) */}
        <FaqSection t={t} />

        {/* 7. Trainers (white) */}
        <TrainersSection t={t} />

        {/* 8. Davtashen (dark green) */}
        <DavtashenSection t={t} />

        {/* 9. Reviews / Social proof (off-white) */}
        <SocialProofSection t={t} />

        {/* 10. Trial form (white) */}
        <TrialSection
          t={t}
          timeSlot={trialTimeSlot}
          onTimeSlotChange={setTrialTimeSlot}
          selectSignal={trialSelectSignal}
        />

        {/* 11. Contact (dark) */}
        <ContactSection t={t} />
      </main>

      {/* 12. Footer (near-black) */}
      <footer className="bg-[#0B0B0B] text-[#FFFFFF] border-t border-[#FFFFFF]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <BalanceLogo
              wordmarkAfterB={t.brand.wordmarkAfterB}
              sublabel={t.brand.sublabel}
              ariaLabel={t.brand.ariaLabel}
              variant="dark"
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#F2F0EB]/72">
              <span>{t.footer.copyright}</span>
              <span aria-hidden="true">·</span>
              <span>{t.footer.location}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <nav
              aria-label={t.footer.socialLabel}
              className="flex items-center gap-5 text-[14px] font-bold text-[#FFFFFF]"
            >
              <a
                href={t.socialProof.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3DBE5C]"
              >
                {t.footer.instagram}
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3DBE5C]"
              >
                {t.footer.facebook}
              </a>
              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3DBE5C]"
              >
                {t.footer.tiktok}
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#F2F0EB]/68 md:border-l md:border-[#FFFFFF]/15 md:pl-6">
              <span>{t.footer.photoNote}</span>
              <span aria-hidden="true">·</span>
              <span>{t.footer.demoNote}</span>
            </div>
          </div>
        </div>
      </footer>

      <MobileBottomBar t={t} />
    </div>
  );
}
