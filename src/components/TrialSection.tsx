import { Check } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SECTION_BACKGROUNDS } from '../data/images';
import type { InterestKey, TimeSlotKey, Translations } from '../i18n';
import { isValidArmenianPhone } from '../utils/validation';

interface TrialSectionProps {
  t: Translations;
  timeSlot: TimeSlotKey;
  onTimeSlotChange: (slot: TimeSlotKey) => void;
  selectSignal: number;
}

const TIME_SLOTS: readonly TimeSlotKey[] = ['morning', 'middle', 'offPeak'];
const INTERESTS: readonly InterestKey[] = ['gym', 'pool', 'classes'];

export function TrialSection({
  t,
  timeSlot,
  onTimeSlotChange,
  selectSignal,
}: TrialSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<InterestKey>('gym');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectSignal > 0) {
      setSubmitted(false);
    }
  }, [selectSignal]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = t.trial.errorName;
    }
    if (!isValidArmenianPhone(phone)) {
      nextErrors.phone = t.trial.errorPhone;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    onTimeSlotChange('morning');
    setInterest('gym');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="trial"
      className="bg-[#F2F0EB] border-t border-[#111111]/10 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[600px]">
        {/* Left half: gym photo with dark gradient & white benefits (200px banner on mobile) */}
        <div className="relative bg-[#111111] h-[200px] lg:h-auto overflow-hidden flex items-end lg:items-center">
          <img
            src={SECTION_BACKGROUNDS.trial}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/72 to-[#111111]/45 lg:bg-gradient-to-r lg:from-[#111111]/92 lg:via-[#111111]/82 lg:to-[#111111]/72"
          />

          <div className="relative z-10 w-full max-w-[600px] lg:ml-auto px-4 sm:px-6 lg:px-12 xl:px-16 pb-6 lg:py-20">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
              {t.trial.heading}
            </h2>

            <div className="hidden lg:block">
              <p className="mt-4 text-[16px] leading-[1.5] text-[#F2F0EB]/92 max-w-md">
                {t.trial.intro}
              </p>

              <ul className="mt-8 space-y-4">
                {t.trial.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 text-[16px] font-bold text-[#FFFFFF]"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#3DBE5C] text-[#111111] inline-flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-[13px] font-medium text-[#F2F0EB]/82">
                {t.trial.demoNotice}
              </p>
            </div>
          </div>
        </div>

        {/* Right half: off-white form panel (solid readable surface) */}
        <div className="bg-[#F2F0EB] flex items-center">
          <div className="w-full max-w-[600px] px-4 sm:px-6 lg:px-12 xl:px-16 py-10 lg:py-20 min-w-0">
            <div className="lg:hidden mb-8">
              <p className="text-[16px] leading-[1.5] text-[#111111]/75">
                {t.trial.intro}
              </p>

              <ul className="mt-5 space-y-3">
                {t.trial.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 text-[15px] font-bold text-[#111111]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#E6F4EA] text-[#1F5A32] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitted ? (
              <div role="status">
                <h3 className="text-[22px] font-extrabold text-[#111111]">
                  {t.trial.successTitle}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-[#111111]/75">
                  {t.trial.successBody}
                </p>
                <div className="mt-4 pt-4 border-t border-[#111111]/10 flex flex-wrap gap-x-3 gap-y-1 text-[14px] text-[#111111]/80">
                  <span className="font-semibold">{name.trim()}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{phone.trim()}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trial.timeSlots[timeSlot]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.trial.interests[interest]}</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#111111]/25 bg-[#FFFFFF] text-[14px] font-bold text-[#111111] cursor-pointer hover:bg-[#111111] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                >
                  {t.trial.resetLabel}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
              >
                <div>
                  <label
                    htmlFor="trial-name"
                    className="block text-[13px] font-bold text-[#111111] mb-1.5"
                  >
                    {t.trial.nameLabel}
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.trial.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#111111]/20 text-[15px] text-[#111111] placeholder:text-[#111111]/60 focus:border-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-phone"
                    className="block text-[13px] font-bold text-[#111111] mb-1.5"
                  >
                    {t.trial.phoneLabel}
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.trial.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#111111]/20 text-[15px] text-[#111111] placeholder:text-[#111111]/60 tabular-nums focus:border-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#B91C1C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trial-timeslot"
                    className="block text-[13px] font-bold text-[#111111] mb-1.5"
                  >
                    {t.trial.timeSlotLabel}
                  </label>
                  <select
                    id="trial-timeslot"
                    value={timeSlot}
                    onChange={(event) => onTimeSlotChange(event.target.value as TimeSlotKey)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#111111]/20 text-[15px] text-[#111111] focus:border-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {t.trial.timeSlots[slot]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trial-interest"
                    className="block text-[13px] font-bold text-[#111111] mb-1.5"
                  >
                    {t.trial.interestLabel}
                  </label>
                  <select
                    id="trial-interest"
                    value={interest}
                    onChange={(event) => setInterest(event.target.value as InterestKey)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] border border-[#111111]/20 text-[15px] text-[#111111] focus:border-[#1F5A32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                  >
                    {INTERESTS.map((item) => (
                      <option key={item} value={item}>
                        {t.trial.interests[item]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full bg-[#1F5A32] text-[#FFFFFF] text-[15px] font-bold text-center cursor-pointer hover:bg-[#23703C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A32]"
                  >
                    {t.trial.submitLabel}
                  </button>
                </div>
              </form>
            )}

            <p className="lg:hidden mt-6 text-[13px] font-medium text-[#111111]/65">
              {t.trial.demoNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
