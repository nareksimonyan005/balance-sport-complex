import { ArrowUpRight, Instagram } from 'lucide-react';
import type { Translations } from '../i18n';

interface SocialProofSectionProps {
  t: Translations;
}

function RatingStars({ ariaLabel }: { ariaLabel: string }) {
  const starPath =
    'M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z';

  return (
    <div className="inline-flex items-center gap-1" role="img" aria-label={ariaLabel}>
      {[0, 1, 2, 3, 4].map((index) => {
        const fillRatio = index < 4 ? 100 : 30;
        const clipId = `star-clip-${index}`;
        return (
          <svg
            key={index}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={(24 * fillRatio) / 100} height="24" />
              </clipPath>
            </defs>
            <path d={starPath} fill="#111111" fillOpacity="0.14" />
            <path d={starPath} fill="#1F5A32" clipPath={`url(#${clipId})`} />
          </svg>
        );
      })}
    </div>
  );
}

export function SocialProofSection({ t }: SocialProofSectionProps) {
  return (
    <section className="bg-[#F2F0EB] border-t border-[#111111]/10 py-16 lg:py-24 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
              {t.socialProof.heading}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] px-5 py-4 self-start lg:self-auto">
            <div className="flex items-baseline gap-1 tabular-nums shrink-0">
              <span className="text-[40px] lg:text-[48px] font-extrabold leading-none tracking-[-0.03em] text-[#111111]">
                {t.socialProof.ratingValue}
              </span>
              <span className="text-[18px] font-bold text-[#111111]/65">
                {t.socialProof.ratingScale}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <RatingStars ariaLabel={t.socialProof.starsAriaLabel} />
              <span className="text-[14px] font-semibold text-[#111111]/75">
                {t.socialProof.ratingCaption}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {t.socialProof.testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] p-6 flex flex-col justify-between min-w-0"
            >
              <p className="text-[15px] leading-[1.5] text-[#111111]/82">
                “{item.quote}”
              </p>
              <div className="mt-5 pt-4 border-t border-[#111111]/8 flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-[#111111]/70">
                  {item.authorLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F2F0EB] font-bold text-[#1F5A32] lowercase">
                  {item.marker}
                </span>
              </div>
            </article>
          ))}

          <a
            href={t.socialProof.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#111111] text-[#FFFFFF] border border-[#111111] rounded-[16px] p-6 flex flex-col justify-between hover:bg-[#1F5A32] hover:border-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F2F0EB]/85">
                <Instagram className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                {t.socialProof.instagramLabel}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#3DBE5C] shrink-0" strokeWidth={2} aria-hidden="true" />
            </div>

            <div className="mt-8">
              <div className="text-[28px] font-extrabold tracking-[-0.025em] leading-[1.1] tabular-nums text-[#FFFFFF]">
                {t.socialProof.instagramHeadline}
              </div>
              <div className="mt-1.5 text-[14px] text-[#F2F0EB]/82">
                {t.socialProof.instagramHandle}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15 text-[13px] font-bold text-[#3DBE5C]">
              {t.socialProof.instagramCta}
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
