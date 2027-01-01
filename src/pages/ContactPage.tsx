import { Check } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import type { Language } from '../data/types';
import { PUBLICATION_EMAIL, UI_STRINGS } from '../data/uiStrings';

interface ContactPageProps {
  language: Language;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ language }: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    const e = UI_STRINGS.contact.form.errors;

    if (!draft.name.trim()) {
      next.name = e.nameRequired[language];
    } else if (draft.name.trim().length < 2) {
      next.name = e.nameShort[language];
    }

    if (!draft.email.trim()) {
      next.email = e.emailRequired[language];
    } else if (!EMAIL_PATTERN.test(draft.email.trim())) {
      next.email = e.emailInvalid[language];
    }

    if (!draft.subject.trim()) {
      next.subject = e.subjectRequired[language];
    }

    if (!draft.message.trim()) {
      next.message = e.messageRequired[language];
    } else if (draft.message.trim().length < 20) {
      next.message = e.messageShort[language];
    }

    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...values });
  };

  const handleReset = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(null);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <header className="max-w-3xl pb-10 border-b border-[#E5E5E2]">
        <div className="text-[12px] font-mono text-[#5C6066] mb-3">
          {UI_STRINGS.contact.eyebrow[language]}
        </div>
        <h1 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#17191D]">
          {UI_STRINGS.contact.title[language]}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#5C6066] max-w-[60ch]">
          {UI_STRINGS.contact.description[language]}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 pb-8">
        {/* Correspondence Info */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="space-y-2 pb-6 border-b border-[#E5E5E2]">
            <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066]">
              {UI_STRINGS.contact.deskTitle[language]}
            </h2>
            <p className="font-mono text-[14px] text-[#17191D]">{PUBLICATION_EMAIL}</p>
            <p className="pt-2 text-[14px] leading-[1.65] text-[#5C6066]">
              {UI_STRINGS.contact.responseNote[language]}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5C6066]">
              {UI_STRINGS.contact.topicsTitle[language]}
            </h2>
            <ul className="space-y-2.5 text-[14px] leading-[1.55] text-[#2A2D33]">
              {UI_STRINGS.contact.topics.map((topic) => (
                <li key={topic.en} className="border-b border-[#E5E5E2] pb-2.5 last:border-b-0">
                  {topic[language]}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Form Column */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div
              role="status"
              className="border border-[#17191D] bg-[#EFEFEC]/50 p-7 sm:p-10 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.06em] text-[#17191D]">
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>{UI_STRINGS.contact.form.successTitle[language]}</span>
              </div>
              <p className="text-[15px] leading-[1.68] text-[#4B4F56]">
                {UI_STRINGS.contact.form.successBody[language]}
              </p>

              <dl className="border-t border-[#D4D4CE] pt-5 space-y-3 text-[14px]">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-3 font-mono text-[12px] text-[#5C6066]">
                    {UI_STRINGS.contact.form.name[language]}
                  </dt>
                  <dd className="sm:col-span-9 text-[#17191D]">{submitted.name}</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-3 font-mono text-[12px] text-[#5C6066]">
                    {UI_STRINGS.contact.form.email[language]}
                  </dt>
                  <dd className="sm:col-span-9 font-mono text-[13px] text-[#17191D]">
                    {submitted.email}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-3 font-mono text-[12px] text-[#5C6066]">
                    {UI_STRINGS.contact.form.subject[language]}
                  </dt>
                  <dd className="sm:col-span-9 text-[#17191D]">{submitted.subject}</dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-3 font-mono text-[12px] text-[#5C6066]">
                    {UI_STRINGS.contact.form.message[language]}
                  </dt>
                  <dd className="sm:col-span-9 text-[#2A2D33] whitespace-pre-wrap leading-[1.6]">
                    {submitted.message}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleReset}
                className="bg-[#17191D] text-[#F7F7F5] px-5 py-2.5 text-[14px] font-semibold hover:bg-[#2A2D33] transition-colors cursor-pointer"
              >
                {UI_STRINGS.contact.form.sendAnother[language]}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-semibold text-[#17191D] mb-2"
                  >
                    {UI_STRINGS.contact.form.name[language]}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={UI_STRINGS.contact.form.namePlaceholder[language]}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full h-11 px-3.5 bg-[#F7F7F5] border text-[14.5px] text-[#17191D] placeholder:text-[#777B80] focus:outline-none focus:border-[#17191D] transition-colors ${
                      errors.name ? 'border-[#8C2D2D]' : 'border-[#D4D4CE]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-[12.5px] text-[#8C2D2D]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-[#17191D] mb-2"
                  >
                    {UI_STRINGS.contact.form.email[language]}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={UI_STRINGS.contact.form.emailPlaceholder[language]}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full h-11 px-3.5 bg-[#F7F7F5] border text-[14.5px] text-[#17191D] placeholder:text-[#777B80] focus:outline-none focus:border-[#17191D] transition-colors ${
                      errors.email ? 'border-[#8C2D2D]' : 'border-[#D4D4CE]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-[12.5px] text-[#8C2D2D]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[13px] font-semibold text-[#17191D] mb-2"
                >
                  {UI_STRINGS.contact.form.subject[language]}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder={UI_STRINGS.contact.form.subjectPlaceholder[language]}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full h-11 px-3.5 bg-[#F7F7F5] border text-[14.5px] text-[#17191D] placeholder:text-[#777B80] focus:outline-none focus:border-[#17191D] transition-colors ${
                    errors.subject ? 'border-[#8C2D2D]' : 'border-[#D4D4CE]'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" role="alert" className="mt-1.5 text-[12.5px] text-[#8C2D2D]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-semibold text-[#17191D] mb-2"
                >
                  {UI_STRINGS.contact.form.message[language]}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={UI_STRINGS.contact.form.messagePlaceholder[language]}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full p-3.5 bg-[#F7F7F5] border text-[14.5px] leading-[1.6] text-[#17191D] placeholder:text-[#777B80] focus:outline-none focus:border-[#17191D] transition-colors resize-y ${
                    errors.message ? 'border-[#8C2D2D]' : 'border-[#D4D4CE]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" role="alert" className="mt-1.5 text-[12.5px] text-[#8C2D2D]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="bg-[#17191D] text-[#F7F7F5] px-7 py-3 text-[14px] font-semibold hover:bg-[#2A2D33] transition-colors cursor-pointer whitespace-nowrap self-start"
                >
                  {UI_STRINGS.contact.form.submit[language]}
                </button>
                <p className="text-[12.5px] leading-[1.55] text-[#5C6066] max-w-md">
                  {UI_STRINGS.contact.form.clientOnlyNote[language]}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
