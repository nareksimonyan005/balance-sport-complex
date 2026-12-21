import { useState } from 'react';
import type { Translations } from '../i18n';
import {
  CLASS_CATEGORY_MAP,
  CLASS_CATEGORY_ORDER,
  CLASS_SCHEDULE,
  DAY_ORDER,
  type ClassCategoryKey,
  type DayKey,
} from '../schedule';

interface ScheduleSectionProps {
  t: Translations;
  initialDay: DayKey;
}

const CATEGORY_BADGE_STYLES: Record<ClassCategoryKey, string> = {
  yoga: 'bg-[#E6F4EA] text-[#1F5A32] border-[#1F5A32]/20',
  pilates: 'bg-[#E8F1F5] text-[#1B4965] border-[#1B4965]/20',
  strength: 'bg-[#EFECE6] text-[#3F3A2F] border-[#3F3A2F]/20',
  combat: 'bg-[#FCEAEA] text-[#8B1E1E] border-[#8B1E1E]/20',
  dance: 'bg-[#F5EBF5] text-[#6B2158] border-[#6B2158]/20',
  stretching: 'bg-[#FEF3E2] text-[#7A4409] border-[#7A4409]/20',
};

const CATEGORY_ACTIVE_STYLES: Record<ClassCategoryKey, string> = {
  yoga: 'bg-[#1F5A32] text-[#FFFFFF] border-[#1F5A32]',
  pilates: 'bg-[#1B4965] text-[#FFFFFF] border-[#1B4965]',
  strength: 'bg-[#3F3A2F] text-[#FFFFFF] border-[#3F3A2F]',
  combat: 'bg-[#8B1E1E] text-[#FFFFFF] border-[#8B1E1E]',
  dance: 'bg-[#6B2158] text-[#FFFFFF] border-[#6B2158]',
  stretching: 'bg-[#7A4409] text-[#FFFFFF] border-[#7A4409]',
};

export function ScheduleSection({ t, initialDay }: ScheduleSectionProps) {
  const [activeDay, setActiveDay] = useState<DayKey>(initialDay);
  const [activeCategory, setActiveCategory] = useState<ClassCategoryKey | 'all'>('all');

  const dayClasses = CLASS_SCHEDULE.filter((entry) => entry.day === activeDay);
  const visibleClasses =
    activeCategory === 'all'
      ? dayClasses
      : dayClasses.filter((entry) => CLASS_CATEGORY_MAP[entry.classKey] === activeCategory);

  return (
    <section
      id="schedule"
      className="bg-[#F2F0EB] texture-green-stripes border-t border-[#111111]/10 py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
            {t.schedule.heading}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.5] text-[#111111]/72">
            {t.schedule.intro}
          </p>
        </div>

        {/* Day tabs (horizontally scrollable on mobile) */}
        <div
          role="tablist"
          aria-label={t.schedule.tabsLabel}
          className="flex flex-nowrap overflow-x-auto gap-2 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap mb-4 [overscroll-behavior-x:contain]"
        >
          {DAY_ORDER.map((day) => {
            const isActive = day === activeDay;
            return (
              <button
                key={day}
                id={`tab-${day}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${day}`}
                onClick={() => setActiveDay(day)}
                className={`min-h-[44px] px-5 py-2.5 rounded-full text-[14px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
                  isActive
                    ? 'bg-[#111111] border-[#111111] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#111111]/12 text-[#111111] hover:border-[#111111]'
                }`}
              >
                <span className="sm:hidden">{t.schedule.days[day].short}</span>
                <span className="hidden sm:inline">{t.schedule.days[day].full}</span>
              </button>
            );
          })}
        </div>

        {/* Class type filter pills */}
        <div
          role="group"
          aria-label={t.schedule.filterLabel}
          className="flex flex-nowrap overflow-x-auto gap-2 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap mb-6 [overscroll-behavior-x:contain]"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`min-h-[36px] px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
              activeCategory === 'all'
                ? 'bg-[#1F5A32] border-[#1F5A32] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border-[#111111]/12 text-[#111111]/80 hover:border-[#1F5A32] hover:text-[#1F5A32]'
            }`}
          >
            {t.schedule.filterAll}
          </button>
          {CLASS_CATEGORY_ORDER.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[36px] px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
                  isActive
                    ? CATEGORY_ACTIVE_STYLES[category]
                    : `${CATEGORY_BADGE_STYLES[category]} hover:border-[#111111]/40`
                }`}
              >
                {t.schedule.categories[category]}
              </button>
            );
          })}
        </div>

        <div id={`panel-${activeDay}`} role="tabpanel" aria-labelledby={`tab-${activeDay}`}>
          {visibleClasses.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] px-6 py-12 text-center">
              <p className="text-[16px] font-semibold text-[#111111]/72">
                {dayClasses.length === 0 ? t.schedule.emptyDay : t.schedule.emptyFiltered}
              </p>
            </div>
          ) : (
            <>
              {/* Mobile cards */}
              <ul className="md:hidden grid grid-cols-1 gap-3">
                {visibleClasses.map((entry) => {
                  const category = CLASS_CATEGORY_MAP[entry.classKey];
                  return (
                    <li
                      key={entry.id}
                      className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-extrabold text-[#1F5A32] tabular-nums">
                          {entry.time}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[12px] font-bold border whitespace-nowrap ${CATEGORY_BADGE_STYLES[category]}`}
                        >
                          {t.schedule.categories[category]}
                        </span>
                      </div>
                      <div className="text-[18px] font-extrabold text-[#111111]">
                        {t.schedule.classes[entry.classKey]}
                      </div>
                      <div className="text-[14px] font-medium text-[#111111]/70">
                        {t.schedule.trainers[entry.trainerKey]}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Desktop table */}
              <div className="hidden md:block bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#111111]/10 flex items-center justify-between">
                  <h3 className="text-[18px] font-extrabold text-[#111111]">
                    {t.schedule.days[activeDay].full}
                  </h3>
                </div>
                <div className="grid grid-cols-[160px_1fr_180px] gap-4 px-6 py-3 border-b border-[#111111]/8 text-[12px] font-bold text-[#111111]/65">
                  <span>{t.schedule.timeColumn}</span>
                  <span>{t.schedule.classColumn}</span>
                  <span>{t.schedule.trainerColumn}</span>
                </div>
                <ul className="divide-y divide-[#111111]/8">
                  {visibleClasses.map((entry) => {
                    const category = CLASS_CATEGORY_MAP[entry.classKey];
                    return (
                      <li
                        key={entry.id}
                        className="px-6 py-4 grid grid-cols-[160px_1fr_180px] gap-4 items-center hover:bg-[#F2F0EB]/60"
                      >
                        <span className="text-[15px] font-extrabold text-[#1F5A32] tabular-nums">
                          {entry.time}
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-[16px] font-bold text-[#111111]">
                            {t.schedule.classes[entry.classKey]}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[12px] font-bold border whitespace-nowrap ${CATEGORY_BADGE_STYLES[category]}`}
                          >
                            {t.schedule.categories[category]}
                          </span>
                        </div>
                        <span className="text-[14px] font-medium text-[#111111]/72">
                          {t.schedule.trainers[entry.trainerKey]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}
        </div>

        <p className="mt-4 text-[14px] text-[#111111]/65">{t.schedule.note}</p>
      </div>
    </section>
  );
}
