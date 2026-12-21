import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { Translations } from '../i18n';

interface FaqSectionProps {
  t: Translations;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#F2F0EB] texture-green-stripes border-t border-[#111111]/10 py-16 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,360px)_1fr] gap-8 lg:gap-16">
          <div>
            <h2 className="text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
              {t.faq.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#111111]/72">
              {t.faq.intro}
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#111111]/12 rounded-[16px] overflow-hidden divide-y divide-[#111111]/10">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F2F0EB]/55 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F5A32]"
                  >
                    <span className="text-[16px] font-bold text-[#111111]">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#1F5A32]" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="w-5 h-5" strokeWidth={2} />
                      ) : (
                        <Plus className="w-5 h-5" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="px-5 sm:px-6 pb-5 pt-0.5"
                    >
                      <p className="text-[14px] sm:text-[16px] leading-[1.5] text-[#111111]/75">
                        {item.answer}{' '}
                        <span className="font-semibold text-[#1F5A32]">
                          ({item.statusNote})
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
