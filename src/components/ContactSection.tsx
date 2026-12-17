import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolio';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedPayload, setSubmittedPayload] =
    useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedPayload({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 md:py-24"
    >
      <div className="portfolio-container">
        <div className="contact-grid">
          {/* Left Column: Direct Channels */}
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                05. Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
              >
                Let&apos;s build something responsive together.
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">
                Open to frontend engineering roles, responsive web builds, and
                UI architecture collaborations. Send a message using the form or
                reach out directly.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#64748B]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F1F5F9] whitespace-nowrap shrink-0 interactive-transition"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 py-4">
                <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#64748B]">Location &amp; Status</p>
                  <p className="text-sm font-medium text-[#0F172A]">
                    <span>{PROFILE.location}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">
                      ·
                    </span>
                    <span className="text-[#475569]">{PROFILE.availability}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 py-4 text-sm font-medium text-[#334155]">
                <span>{PROFILE.githubHandle}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  /
                </span>
                <span>{PROFILE.linkedinHandle}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Validated HTML5 Contact Form */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 md:p-8">
            {submittedPayload ? (
              <div
                role="status"
                className="space-y-5 rounded-xl border border-[#BBF7D0] bg-white p-6"
              >
                <div className="flex items-center gap-2.5 text-[#15803D]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    Message prepared for delivery
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#334155]">
                  Thank you, <strong className="font-semibold text-[#0F172A]">{submittedPayload.name}</strong>.
                  Your inquiry regarding{' '}
                  <strong className="font-semibold text-[#0F172A]">
                    {submittedPayload.subject}
                  </strong>{' '}
                  has been recorded with reply address{' '}
                  <span className="font-mono-tabular text-[#0F172A]">
                    {submittedPayload.email}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#1E293B] whitespace-nowrap interactive-transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Ananya Rao"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#0F172A] placeholder:text-[#94A3B8] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs font-medium text-[#DC2626]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="ananya@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#0F172A] placeholder:text-[#94A3B8] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs font-medium text-[#DC2626]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Frontend Role or Responsive Web Project"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#0F172A] placeholder:text-[#94A3B8] ${
                      errors.subject ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="text-xs font-medium text-[#DC2626]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share a brief overview of your project, timeline, or role..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs font-medium text-[#DC2626]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 min-h-[44px] text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap interactive-transition"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
