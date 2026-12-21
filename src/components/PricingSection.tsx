import { Check } from 'lucide-react';
import type { TimeSlotKey, Translations } from '../i18n';

interface PricingSectionProps {
  t: Translations;
  onSelectTimeSlot: (slot: TimeSlotKey) => void;
}

export function PricingSection({ t, onSelectTimeSlot }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#111111] text-[#FFFFFF] py-16 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="watermark-balance select-none pointer-events-none absolute -bottom-[0.16em] right-2 lg:right-6 text-[clamp(96px,22vw,280px)] font-extrabold leading-none tracking-[-0.05em] whitespace-nowrap"
      >
        balance.
      </span>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
            {t.pricing.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#F2F0EB]/78">
            {t.pricing.intro}
          </p>
        </div>

        {/* Promo banner */}
        <div className="bg-[#1A1A1A] border border-[#3DBE5C]/45 rounded-[16px] p-6 sm:p-8 mb-10 lg:mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-bold tracking-[0.02em] text-[#3DBE5C]">
                {t.pricing.promo.kicker}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[#FFFFFF]/25 text-[#F2F0EB] whitespace-nowrap">
                {t.pricing.promo.demoTag}
              </span>
            </div>
            <h3 className="mt-2 text-[22px] sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] tabular-nums [text-wrap:balance]">
              {t.pricing.promo.headline}
            </h3>
            <p className="mt-2 text-[14px] sm:text-[16px] text-[#F2F0EB]/78">
              {t.pricing.promo.details}
            </p>
          </div>
          <a
            href="#trial"
            className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-full bg-[#1F5A32] text-[#FFFFFF] text-[14px] font-bold text-center sm:whitespace-nowrap sm:shrink-0 hover:bg-[#23703C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
          >
            {t.pricing.promo.cta}
          </a>
        </div>

        {/* 3 package cards side by side at >=1024px with raised Daytime card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-2">
          {t.pricing.packages.map((pkg) => {
            const isHighlighted = pkg.id === 'middle';

            return (
              <article
                key={pkg.id}
                className={`flex flex-col p-6 sm:p-8 rounded-[16px] min-w-0 ${
                  isHighlighted
                    ? 'bg-[#171717] border-2 border-[#3DBE5C] lg:-mt-4 lg:mb-0'
                    : 'bg-[#1A1A1A] border border-[#FFFFFF]/15 lg:mt-2'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {isHighlighted ? (
                    <span className="px-3 py-1 rounded-full bg-[#3DBE5C] text-[#111111] text-[12px] font-extrabold whitespace-nowrap">
                      {t.pricing.mostPopular}
                    </span>
                  ) : (
                    <span className="text-[12px] font-semibold text-[#F2F0EB]/70">
                      {t.pricing.annualLabel}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[#FFFFFF]/25 text-[#F2F0EB] whitespace-nowrap">
                    {pkg.demoTag}
                  </span>
                </div>

                <h3 className="mt-5 text-[24px] font-extrabold tracking-[-0.02em] text-[#FFFFFF]">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#F2F0EB]/72">
                  {pkg.slotNote}
                </p>

                <div className="mt-6 pt-5 border-t border-[#FFFFFF]/12">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
                    <span
                      className={`font-extrabold tracking-[-0.025em] ${
                        pkg.priceUnit
                          ? 'text-[26px] sm:text-[28px] text-[#3DBE5C]'
                          : 'text-[22px] sm:text-[24px] text-[#FFFFFF]'
                      }`}
                    >
                      {pkg.priceLabel}
                    </span>
                    {pkg.priceUnit && (
                      <span className="text-[14px] font-medium text-[#F2F0EB]/72">
                        {pkg.priceUnit}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[14px] leading-[1.45]">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 mt-0.5 shrink-0 text-[#3DBE5C]"
                        strokeWidth={2.5}
                      />
                      <span className="text-[#F2F0EB]/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#trial"
                  onClick={() => onSelectTimeSlot(pkg.id)}
                  className={`mt-8 inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-full text-[14px] font-bold text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C] ${
                    isHighlighted
                      ? 'bg-[#3DBE5C] text-[#111111] hover:bg-[#FFFFFF]'
                      : 'bg-[#1F5A32] text-[#FFFFFF] hover:bg-[#23703C]'
                  }`}
                >
                  {pkg.cta}
                </a>
              </article>
            );
          })}
        </div>

        {/* What's included comparison table */}
        <div className="mt-12 bg-[#1A1A1A] border border-[#FFFFFF]/12 rounded-[16px] overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-[#FFFFFF]/12">
            <h3 className="text-[18px] font-extrabold text-[#FFFFFF]">
              {t.pricing.comparison.heading}
            </h3>
          </div>
          <div className="overflow-x-auto [overscroll-behavior-x:contain]">
            <table className="w-full min-w-[540px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#FFFFFF]/10 text-[13px] font-bold text-[#F2F0EB]/75">
                  <th className="py-3.5 px-5 sm:px-6 font-bold">
                    {t.pricing.comparison.featureColumn}
                  </th>
                  {t.pricing.packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className={`py-3.5 px-4 font-bold ${
                        pkg.id === 'middle' ? 'text-[#3DBE5C]' : 'text-[#F2F0EB]'
                      }`}
                    >
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFFFFF]/8 text-[14px]">
                {t.pricing.comparison.rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FFFFFF]/4">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-[#FFFFFF] whitespace-nowrap">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 text-[#F2F0EB]/82 tabular-nums">
                      {row.morning}
                    </td>
                    <td className="py-3.5 px-4 text-[#F2F0EB]/90 font-medium tabular-nums">
                      {row.middle}
                    </td>
                    <td className="py-3.5 px-4 text-[#F2F0EB]/82 tabular-nums">
                      {row.offPeak}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 sm:px-6 py-4 border-t border-[#FFFFFF]/10 bg-[#141414]">
            <p className="text-[14px] leading-[1.5] text-[#F2F0EB]/85">
              {t.pricing.comparison.summaryNote}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#FFFFFF]/12 flex flex-col gap-3">
          <p className="text-[14px] font-semibold text-[#F2F0EB]/80">
            {t.pricing.disclaimer}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] text-[#F2F0EB]/85">
            <span className="font-bold text-[#3DBE5C]">{t.pricing.specialOffersLabel}:</span>
            {t.pricing.specialOffers.map((offer, index) => (
              <span key={offer} className="inline-flex items-center gap-3">
                <span>{offer}</span>
                {index < t.pricing.specialOffers.length - 1 && (
                  <span aria-hidden="true" className="text-[#F2F0EB]/40">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
