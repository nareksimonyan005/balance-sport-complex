import { Navigation } from 'lucide-react';
import type { Translations } from '../i18n';

interface ContactSectionProps {
  t: Translations;
}

const OSM_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=44.49266%2C40.17897%2C44.50266%2C40.18497&layer=mapnik&marker=40.18197%2C44.49766';

export function ContactSection({ t }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#111111] text-[#FFFFFF] py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="texture-green-dots pointer-events-none absolute bottom-0 left-0 w-44 h-44 lg:w-60 lg:h-60"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
                {t.contact.heading}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.5] text-[#F2F0EB]/78">
                {t.contact.intro}
              </p>

              <dl className="mt-8 space-y-6 border-t border-[#FFFFFF]/12 pt-6">
                <div>
                  <dt className="text-[12px] font-bold text-[#3DBE5C]">
                    {t.contact.addressLabel}
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#FFFFFF] leading-[1.5]">
                    {t.contact.addressValue}
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-bold text-[#3DBE5C]">
                    {t.contact.phonesLabel}
                  </dt>
                  <dd className="mt-1.5 space-y-1.5 text-[16px] tabular-nums">
                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-[#F2F0EB]/72">{t.contact.membershipLabel}:</span>
                      <a
                        href={t.contact.membershipHref}
                        className="font-bold text-[#FFFFFF] hover:text-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                      >
                        {t.contact.membershipNumber}
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-[#F2F0EB]/72">{t.contact.adminLabel}:</span>
                      <a
                        href={t.contact.adminHref}
                        className="font-bold text-[#FFFFFF] hover:text-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                      >
                        {t.contact.adminNumber}
                      </a>
                    </div>
                  </dd>
                </div>

                <div>
                  <dt className="text-[12px] font-bold text-[#3DBE5C]">
                    {t.contact.hoursLabel}
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-[16px] font-semibold text-[#FFFFFF] tabular-nums">
                    <p>{t.contact.hoursMonSat}</p>
                    <p>{t.contact.hoursSun}</p>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={t.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#3DBE5C] text-[#111111] text-[15px] font-extrabold hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                <Navigation className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#FFFFFF]/15 rounded-[16px] min-h-[320px] lg:min-h-[440px] overflow-hidden">
            <iframe
              title={t.contact.mapTitle}
              src={OSM_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[320px] lg:min-h-[440px] border-0 block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
