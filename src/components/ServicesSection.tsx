import { useState } from 'react';
import { SERVICE_IMAGES } from '../data/images';
import type { ServiceId, Translations } from '../i18n';

interface ServicesSectionProps {
  t: Translations;
}

export function ServicesSection({ t }: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Partial<Record<ServiceId, boolean>>>({});

  const handleImageError = (id: ServiceId) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const largeIds: readonly ServiceId[] = ['gym', 'pool'];
  const largeItems = t.services.items.filter((item) => largeIds.includes(item.id));
  const smallItems = t.services.items.filter((item) => !largeIds.includes(item.id));

  const renderTile = (
    service: Translations['services']['items'][number],
    sizeClass: string,
    isLarge: boolean,
  ) => {
    const imageFailed = Boolean(failedImages[service.id]);

    return (
      <article
        key={service.id}
        className={`relative rounded-[16px] overflow-hidden bg-[#111111] border border-[#111111]/12 min-w-0 ${sizeClass}`}
      >
        {!imageFailed && (
          <img
            src={SERVICE_IMAGES[service.id]}
            alt={t.services.imageAlts[service.id]}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(service.id)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/48 to-[#111111]/15"
        />
        <div className="relative h-full flex flex-col justify-end p-4 sm:p-5 lg:p-6">
          <span className="text-[12px] font-bold tracking-[0.04em] text-[#3DBE5C] tabular-nums">
            {service.number}
          </span>
          <h3
            className={`mt-1 font-extrabold text-[#FFFFFF] leading-[1.15] tracking-[-0.02em] ${
              isLarge ? 'text-[20px] sm:text-[24px] lg:text-[28px]' : 'text-[16px] sm:text-[18px]'
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`mt-1.5 text-[#F2F0EB]/88 leading-[1.45] ${
              isLarge ? 'text-[14px] max-w-md' : 'text-[12px] sm:text-[13px] line-clamp-2'
            }`}
          >
            {service.description}
          </p>
          {service.detailLine && (
            <p className="mt-2 text-[11px] sm:text-[12px] font-semibold text-[#3DBE5C] leading-[1.35] line-clamp-2">
              {service.detailLine}
            </p>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-xl">
            <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
              {t.services.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#111111]/72">
              {t.services.intro}
            </p>
          </div>
          <p className="text-[12px] text-[#111111]/65 shrink-0">{t.services.photoNote}</p>
        </div>

        {/* Top row: large Gym and Pool tiles */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
          {largeItems.map((service) =>
            renderTile(service, 'h-[190px] sm:h-[240px] lg:h-[280px] col-span-2 sm:col-span-1', true),
          )}
        </div>

        {/* Bottom row: compact bento tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {smallItems.map((service, idx) =>
            renderTile(
              service,
              `h-[176px] sm:h-[200px] lg:h-[220px] ${
                idx === smallItems.length - 1 ? 'col-span-2 sm:col-span-1' : 'col-span-1'
              }`,
              false,
            ),
          )}
        </div>
      </div>
    </section>
  );
}
