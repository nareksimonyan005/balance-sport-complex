import { useState, type FormEvent } from 'react';
import { SECTION_BACKGROUNDS } from '../data/images';
import type { Translations } from '../i18n';
import { isValidArmenianPhone } from '../utils/validation';

interface DavtashenSectionProps {
  t: Translations;
}

export function DavtashenSection({ t }: DavtashenSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      nextErrors.name = t.davtashen.errorName;
    }
    if (!isValidArmenianPhone(phone)) {
      nextErrors.phone = t.davtashen.errorPhone;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section className="relative overflow-hidden bg-[#1F5A32] text-[#FFFFFF] py-16 lg:py-24">
      <img
        src={SECTION_BACKGROUNDS.davtashen}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1F5A32]/85" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#111111]/45 border border-[#FFFFFF]/30 text-[12px] font-bold text-[#FFFFFF]">
              {t.davtashen.kicker}
            </span>
            <h2 className="mt-4 text-[32px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] [text-wrap:balance]">
              {t.davtashen.heading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.5] text-[#FFFFFF]">
              {t.davtashen.body}
            </p>
          </div>

          <div className="bg-[#111111] border border-[#FFFFFF]/15 rounded-[16px] p-6 sm:p-8 min-w-0">
            {submitted ? (
              <div role="status">
                <h3 className="text-[20px] font-extrabold text-[#3DBE5C]">
                  {t.davtashen.successTitle}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[16px] leading-[1.5] text-[#F2F0EB]/85">
                  {t.davtashen.successBody}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#FFFFFF]/30 text-[14px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#FFFFFF] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                >
                  {t.davtashen.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="davtashen-name"
                    className="block text-[13px] font-bold text-[#F2F0EB] mb-1.5"
                  >
                    {t.davtashen.nameLabel}
                  </label>
                  <input
                    id="davtashen-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.davtashen.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#1A1A1A] border border-[#FFFFFF]/25 text-[15px] text-[#FFFFFF] placeholder:text-[#F2F0EB]/60 focus:border-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#FCA5A5]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="davtashen-phone"
                    className="block text-[13px] font-bold text-[#F2F0EB] mb-1.5"
                  >
                    {t.davtashen.phoneLabel}
                  </label>
                  <input
                    id="davtashen-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.davtashen.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#1A1A1A] border border-[#FFFFFF]/25 text-[15px] text-[#FFFFFF] placeholder:text-[#F2F0EB]/60 tabular-nums focus:border-[#3DBE5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DBE5C]"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-[13px] font-medium text-[#FCA5A5]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#3DBE5C] text-[#111111] text-[15px] font-extrabold text-center cursor-pointer hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                >
                  {t.davtashen.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
