import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Globe,
  Layers,
  Mail,
  PenTool,
  Share2,
  ShoppingBag,
  Video,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ShineCta } from './GsapInteractive';

const WHATSAPP_BASE = 'https://wa.me/27678541485';
const STUDIO_EMAIL = 'teamwejustbrand@gmail.com';

const SERVICE_OPTIONS = [
  { id: 'Website Design', label: 'Website Design', Icon: Globe },
  { id: 'Logo / Branding', label: 'Logo / Branding', Icon: PenTool },
  { id: 'Social Media Content', label: 'Social Media Content', Icon: Share2 },
  { id: 'Video / Podcast Editing', label: 'Video / Podcast Editing', Icon: Video },
  { id: 'E-commerce Store', label: 'E-commerce Store', Icon: ShoppingBag },
  { id: 'Something Else', label: 'Something Else', Icon: Layers },
] as const;

const BUDGET_OPTIONS = [
  'Under R2,000',
  'R2,000 - R5,000',
  'R5,000 - R10,000',
  'R10,000+',
];

export const StartProjectSection: React.FC = () => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState('R2,000 - R5,000');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailTriggerRef = useRef<HTMLAnchorElement | null>(null);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const formattedMessage = [
    'Hi WE JUST BRAND, new project enquiry:',
    `Name: ${name.trim() || '-'}`,
    `Business: ${businessName.trim() || '-'}`,
    `WhatsApp / Phone: ${phone.trim() || '-'}`,
    `Services: ${selectedServices.length > 0 ? selectedServices.join(', ') : 'Not specified'}`,
    `Budget: ${budget}`,
    `Project Details: ${details.trim() || '-'}`,
  ].join('\n');

  const whatsappSubmitUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(formattedMessage)}`;
  const emailSubject = `New Project Enquiry — ${businessName.trim() || name.trim() || 'WE JUST BRAND'}`;
  const emailSubmitUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your WhatsApp or phone number.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: emailSubject,
          _template: 'table',
          Name: name.trim(),
          Business: businessName.trim() || '-',
          Phone: phone.trim(),
          Services: selectedServices.length > 0 ? selectedServices.join(', ') : 'Not specified',
          Budget: budget,
          Details: details.trim() || '-',
        }),
      });

      setSubmitted(true);
      if (!response.ok) {
        window.setTimeout(() => {
          emailTriggerRef.current?.click();
        }, 50);
      }
    } catch {
      setSubmitted(true);
      window.setTimeout(() => {
        emailTriggerRef.current?.click();
      }, 50);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="start-project"
      className="relative w-full bg-transparent py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      {/* Hidden Email Handoff Anchor */}
      <a
        ref={emailTriggerRef}
        href={emailSubmitUrl}
        className="sr-only"
        tabIndex={-1}
      >
        Send via Email
      </a>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
            Get Started
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white">
            Start a Project
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/70">
            Tell us what you need — we will respond within 24 hours.
          </p>
        </div>

        {/* 2-Column Layout: Form Card + Big Green WhatsApp Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Modern Dark Form Card */}
          <div className="lg:col-span-8 rounded-2xl border border-white/15 bg-[#080808] p-6 sm:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="py-10 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#25D366]/15 border border-[#25D366] text-[#25D366] mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" strokeWidth={2.5} />
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  Thanks! Your brief was submitted to {STUDIO_EMAIL}.
                </h3>

                <p className="text-sm text-white/65 max-w-md mx-auto">
                  We&apos;ll review your details and reply shortly. You can also send directly from your email app or open it on WhatsApp below.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <MagneticButton>
                    <ShineCta lightSurface>
                      <a
                        href={emailSubmitUrl}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-display font-bold uppercase tracking-wider text-black transition-colors"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                    </ShineCta>
                  </MagneticButton>
                  <MagneticButton>
                    <ShineCta>
                      <a
                        href={whatsappSubmitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-display font-bold uppercase tracking-wider text-black transition-colors"
                      >
                        Open WhatsApp
                      </a>
                    </ShineCta>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-white/80 hover:text-white hover:border-white transition-colors cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Contact Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="project-name"
                      className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="project-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Thabo Mokoena"
                      className="w-full min-h-[48px] rounded-xl bg-black border border-white/20 focus:border-white px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-business"
                      className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-2"
                    >
                      Business Name
                    </label>
                    <input
                      id="project-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Apex Studio"
                      className="w-full min-h-[48px] rounded-xl bg-black border border-white/20 focus:border-white px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="project-phone"
                      className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-2"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="project-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+27 67 000 0000"
                      className="w-full min-h-[48px] rounded-xl bg-black border border-white/20 focus:border-white px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* What do you need? Checkboxes with icons */}
                <div>
                  <span className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-3">
                    What do you need? (Select one or more)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {SERVICE_OPTIONS.map(({ id, label, Icon }) => {
                      const checked = selectedServices.includes(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleService(id)}
                          className={`min-h-[52px] rounded-xl border px-4 py-3 flex items-center gap-3 text-left transition-all duration-150 cursor-pointer ${
                            checked
                              ? 'bg-white text-black border-white font-semibold'
                              : 'bg-black text-white/85 border-white/20 hover:border-white/50'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              checked ? 'text-black' : 'text-white/70'
                            }`}
                          />
                          <span className="text-sm leading-tight flex-1">{label}</span>
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-black border-black text-white'
                                : 'border-white/35'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Dropdown */}
                <div>
                  <label
                    htmlFor="project-budget"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-2"
                  >
                    Budget
                  </label>
                  <select
                    id="project-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl bg-black border border-white/20 focus:border-white px-4 py-3 text-base text-white outline-none transition-colors cursor-pointer"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-black text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tell us about your project */}
                <div>
                  <label
                    htmlFor="project-details"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-white/80 mb-2"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="project-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your goals, timeline, or links..."
                    className="w-full rounded-xl bg-black border border-white/20 focus:border-white px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#E60000]">
                    {error}
                  </p>
                )}

                {/* Big White Submit Button */}
                <MagneticButton className="block w-full" strength={0.18}>
                  <ShineCta className="block w-full" lightSurface>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[56px] rounded-full bg-white hover:bg-white/90 disabled:opacity-60 active:scale-[0.99] px-8 py-4 text-base font-display font-black uppercase tracking-wider text-black transition-colors duration-150 cursor-pointer"
                    >
                      {submitting ? 'Sending...' : 'Send Project →'}
                    </button>
                  </ShineCta>
                </MagneticButton>
              </form>
            )}
          </div>

          {/* Right: Direct WhatsApp Card with Big Green WhatsApp Button */}
          <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#080808] p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-display font-bold uppercase tracking-[0.28em] text-[#25D366]">
                Instant Chat
              </p>
              <h3 className="mt-3 font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                Prefer to message directly?
              </h3>
              <p className="mt-3 text-sm text-white/65 leading-relaxed">
                Skip the form and chat with WE JUST BRAND directly on WhatsApp. We will respond within 24 hours.
              </p>
              <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-sm text-white/80">
                <div>
                  <span className="text-white/45">WhatsApp:</span>{' '}
                  <span className="font-semibold text-white">+27 67 854 1485</span>
                </div>
                <div className="break-all">
                  <span className="text-white/45">Email:</span>{' '}
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="font-semibold text-white hover:underline underline-offset-4"
                  >
                    {STUDIO_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <MagneticButton className="block w-full" strength={0.18}>
              <ShineCta className="block w-full">
                <a
                  href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                    'Hi WE JUST BRAND, we want to start a project'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[58px] inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] hover:brightness-105 active:scale-[0.98] px-7 py-4 text-base font-display font-black uppercase tracking-wider text-black transition-colors duration-150"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </ShineCta>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};
