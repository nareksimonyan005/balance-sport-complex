import { useState } from 'react';
import { POOL_COACH_KEYS, type Translations } from '../i18n';
import { getClassesForTrainer, GROUP_TRAINERS } from '../schedule';

interface TrainersSectionProps {
  t: Translations;
}

type TrainerTab = 'group' | 'pool';

function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

export function TrainersSection({ t }: TrainersSectionProps) {
  const [activeTab, setActiveTab] = useState<TrainerTab>('group');

  return (
    <section
      id="trainers"
      className="bg-[#FFFFFF] border-t border-[#111111]/10 py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
              {t.trainers.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#111111]/72">
              {t.trainers.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.trainers.tabsLabel}
            className="inline-flex items-center p-1 bg-[#F2F0EB] rounded-full border border-[#111111]/10 self-start md:self-auto"
          >
            <button
              id="trainers-tab-group"
              type="button"
              role="tab"
              aria-selected={activeTab === 'group'}
              aria-controls="trainers-panel-group"
              onClick={() => setActiveTab('group')}
              className={`min-h-[40px] px-5 py-2 rounded-full text-[14px] font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
                activeTab === 'group'
                  ? 'bg-[#1F5A32] text-[#FFFFFF]'
                  : 'text-[#111111]/75 hover:text-[#111111]'
              }`}
            >
              {t.trainers.groupHeading}
            </button>
            <button
              id="trainers-tab-pool"
              type="button"
              role="tab"
              aria-selected={activeTab === 'pool'}
              aria-controls="trainers-panel-pool"
              onClick={() => setActiveTab('pool')}
              className={`min-h-[40px] px-5 py-2 rounded-full text-[14px] font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32] ${
                activeTab === 'pool'
                  ? 'bg-[#1F5A32] text-[#FFFFFF]'
                  : 'text-[#111111]/75 hover:text-[#111111]'
              }`}
            >
              {t.trainers.poolHeading}
            </button>
          </div>
        </div>

        {activeTab === 'group' ? (
          <div
            id="trainers-panel-group"
            role="tabpanel"
            aria-labelledby="trainers-tab-group"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {GROUP_TRAINERS.map((trainerKey) => {
              const name = t.schedule.trainers[trainerKey];
              const classNames = getClassesForTrainer(trainerKey).map(
                (classKey) => t.schedule.classes[classKey],
              );

              return (
                <article
                  key={trainerKey}
                  className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] p-6 flex flex-col gap-4 min-w-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#F2F0EB] text-[#111111] ring-2 ring-[#1F5A32] ring-offset-2 flex items-center justify-center text-[20px] font-extrabold shrink-0 select-none"
                    >
                      {getInitial(name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-extrabold text-[#111111] leading-snug">
                        {name}
                      </h3>
                      <p className="text-[13px] font-semibold text-[#111111]/65 mt-0.5">
                        {t.trainers.groupRole}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {classNames.map((className) => (
                      <span
                        key={className}
                        className="px-3 py-1 rounded-full bg-[#F2F0EB] text-[#111111] text-[12px] font-bold border border-[#111111]/8 whitespace-nowrap"
                      >
                        {className}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            id="trainers-panel-pool"
            role="tabpanel"
            aria-labelledby="trainers-tab-pool"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {POOL_COACH_KEYS.map((coachKey) => {
              const name = t.trainers.poolCoaches[coachKey];

              return (
                <article
                  key={coachKey}
                  className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] p-6 flex flex-col gap-4 min-w-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#111111] text-[#FFFFFF] ring-2 ring-[#1F5A32] ring-offset-2 flex items-center justify-center text-[20px] font-extrabold shrink-0 select-none"
                    >
                      {getInitial(name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-extrabold text-[#111111] leading-snug">
                        {name}
                      </h3>
                      <p className="text-[13px] font-semibold text-[#111111]/65 mt-0.5">
                        {t.trainers.poolRole}
                      </p>
                    </div>
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4EA] text-[#1F5A32] text-[12px] font-bold border border-[#1F5A32]/20">
                      {t.trainers.poolSpecialty}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
