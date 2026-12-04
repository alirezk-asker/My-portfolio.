import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import {
  CV_PDF_URL,
  FAQ_GROUPS,
  getWhatsAppUrl,
  PORTRAIT_IMAGE,
  PRICING_TIERS,
} from '../data/studioData';

interface PricingFaqSectionProps {
  selectedSize?: string;
  onSelectSize: (size: string) => void;
}

const SERVICE_OPTIONS = [
  {
    id: 'ux',
    title: 'UX Design',
    description: 'Research-led flows and interfaces.',
  },
  {
    id: 'dev',
    title: 'Web Development',
    description: 'Fast, resilient sites and web apps.',
  },
  {
    id: 'unsure',
    title: 'Not sure yet',
    description: 'Help me figure out what I need.',
  },
];

export const PricingFaqSection: React.FC<PricingFaqSectionProps> = ({
  selectedSize,
  onSelectSize,
}) => {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [projectSize, setProjectSize] = useState(selectedSize || '');
  const [message, setMessage] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (selectedSize) {
      setProjectSize(selectedSize);
    }
  }, [selectedSize]);

  const toggleService = (id: string) => {
    setServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToContactWithTier = (tierName: string) => {
    onSelectSize(tierName);
    setProjectSize(tierName);
    setSent(false);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const buildWhatsAppMessage = () => {
    const selectedLabels = SERVICE_OPTIONS.filter((s) =>
      services.includes(s.id)
    ).map((s) => s.title);

    const parts = [
      `Hello Ali Rezk!`,
      firstName ? `My name is ${firstName}${lastName ? ` ${lastName}` : ''}.` : '',
      companyName ? `Company: ${companyName}.` : '',
      workEmail ? `Email: ${workEmail}.` : '',
      projectSize ? `Project Size: ${projectSize}.` : '',
      selectedLabels.length ? `Services: ${selectedLabels.join(', ')}.` : '',
      message ? `Details: ${message}` : 'I would like to discuss starting a new project.',
    ].filter(Boolean);

    return parts.join('\n');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !workEmail.trim()) return;
    setSent(true);
  };

  return (
    <>
      {/* 1. PRICING SECTION */}
      <section id="pricing" className="dot-grid-light text-[#0D0D0F] pt-12 pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#001EFF]" aria-hidden="true" />
            <span>PRICING</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <h2 className="text-[46px] sm:text-[64px] lg:text-[72px] font-bold tracking-[-0.04em] leading-[0.98] text-balance">
              <span className="block text-[#0D0D0F]">Choose.</span>
              <span className="block text-[#71717A]">Your project.</span>
            </h2>
            <p className="text-[15px] leading-[1.55] text-[#52525B] max-w-[390px]">
              One fixed price per project, agreed before any work starts. Pick the size
              that fits, or let&apos;s work it out together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => {
              const headerGradient =
                tier.headerTheme === 'blue'
                  ? 'bg-gradient-to-br from-[#0026FF] via-[#001EFF] to-[#0014A8]'
                  : tier.headerTheme === 'black'
                    ? 'bg-gradient-to-br from-[#27272B] to-[#09090B]'
                    : 'bg-gradient-to-br from-[#62626B] to-[#4A4A52]';

              const checkBadge =
                tier.headerTheme === 'blue'
                  ? 'bg-[#001EFF] text-white'
                  : tier.headerTheme === 'black'
                    ? 'bg-[#0D0D0F] text-white'
                    : 'bg-[#686870] text-white';

              const buttonStyle =
                tier.headerTheme === 'blue'
                  ? 'bg-[#001EFF] hover:bg-[#0017D6] text-white'
                  : tier.headerTheme === 'black'
                    ? 'bg-[#0D0D0F] hover:bg-[#1E1E22] text-white'
                    : 'bg-[#6A6A72] hover:bg-[#52525A] text-white';

              const arrowCircleStyle =
                tier.headerTheme === 'blue'
                  ? 'bg-white text-[#001EFF]'
                  : tier.headerTheme === 'black'
                    ? 'bg-[#001EFF] text-white'
                    : 'bg-[#0D0D0F] text-white';

              return (
                <div
                  key={tier.id}
                  className="rounded-[30px] bg-white border border-black/6 p-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.04)] flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`rounded-[22px] p-6 sm:p-7 text-white min-h-[195px] flex flex-col justify-between ${headerGradient}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-[22px] font-bold tracking-[-0.02em]">
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span className="px-3 py-1 rounded-full bg-white/18 text-[11px] font-semibold whitespace-nowrap">
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <div className="pt-8">
                        <div className="text-[12px] text-white/80 font-medium mb-1">
                          {tier.priceLabel}
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[40px] sm:text-[44px] font-bold tracking-[-0.03em] leading-none tabular-nums">
                            {tier.price}
                          </span>
                          {tier.priceSuffix && (
                            <span className="text-[14px] text-white/85 font-medium">
                              {tier.priceSuffix}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pt-6 pb-4">
                      <p className="text-[14px] leading-[1.6] text-[#52525B] mb-6 min-h-[66px]">
                        {tier.description}
                      </p>

                      <ul className="space-y-3.5 mb-8">
                        {tier.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-3 text-[14px] font-medium text-[#18181B]"
                          >
                            <span
                              className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${checkBadge}`}
                            >
                              <Check className="w-3 h-3 stroke-[2.75]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-2 pb-2">
                    <button
                      type="button"
                      onClick={() => scrollToContactWithTier(tier.name)}
                      className={`group w-full inline-flex items-center justify-between pl-6 pr-2 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${buttonStyle}`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <span
                        className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5 ${arrowCircleStyle}`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 sm:mt-16 pt-8 pb-12 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-[18px] font-bold tracking-[-0.02em] text-[#0D0D0F]">
                Something else in mind?
              </div>
              <div className="text-[16px] font-medium text-[#71717A]">
                Let&apos;s work out the scope together.
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToContactWithTier('Custom project')}
              className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-white hover:bg-[#FAFAFB] border border-black/12 text-[#0D0D0F] shadow-sm transition-all cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] font-semibold">Book a free intro call</span>
              <span className="w-9 h-9 rounded-full bg-[#0D0D0F] text-white inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. FAQ SECTION */}
      <section id="faq" className="dot-grid-light text-[#0D0D0F] pb-24 sm:pb-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#001EFF]" aria-hidden="true" />
                <span>FAQ</span>
              </div>

              <h2 className="text-[46px] sm:text-[60px] font-bold tracking-[-0.04em] leading-[1.0] mb-6 text-balance">
                <span className="block text-[#0D0D0F]">Your questions.</span>
                <span className="block text-[#71717A]">My answers.</span>
              </h2>

              <p className="text-[15px] text-[#52525B] max-w-[340px]">
                Not in the list? Ask it in the form below. I reply the same day.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-12">
              {FAQ_GROUPS.map((group) => (
                <div key={group.category}>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] pb-3 border-b border-black/10">
                    {group.category}
                  </div>
                  <div className="divide-y divide-black/10 border-b border-black/10">
                    {group.items.map((item) => {
                      const key = `${group.category}-${item.question}`;
                      const isOpen = openKey === key;
                      return (
                        <div key={key} className="py-5">
                          <button
                            type="button"
                            onClick={() => setOpenKey(isOpen ? null : key)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                          >
                            <span className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.015em] text-[#0D0D0F] group-hover:text-[#001EFF] transition-colors">
                              {item.question}
                            </span>
                            <span className="text-[#52525B] shrink-0">
                              {isOpen ? (
                                <Minus className="w-4 h-4 text-[#001EFF]" />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                            </span>
                          </button>
                          {isOpen && (
                            <p className="mt-3 text-[15px] leading-[1.6] text-[#52525B] max-w-[65ch]">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTACT SECTION */}
      <section id="contact" className="dot-grid-light text-[#0D0D0F] pb-24 sm:pb-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#001EFF]" aria-hidden="true" />
                <span>CONTACT</span>
              </div>

              <h2 className="text-[46px] sm:text-[60px] font-bold tracking-[-0.04em] leading-[1.0] mb-6 text-balance">
                <span className="block text-[#0D0D0F]">Another question?</span>
                <span className="block text-[#71717A]">Let&apos;s talk.</span>
              </h2>

              <p className="text-[15px] leading-[1.6] text-[#52525B] max-w-[360px] mb-10">
                Got a project, or just a question about one? Send it over or message me
                directly on WhatsApp — I reply the same day.
              </p>

              <img
                src={PORTRAIT_IMAGE}
                alt="Ali Rezk"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover mb-6 bg-[#18181B]"
              />

              <div className="space-y-2 text-[14px] text-[#52525B] mb-7">
                <div className="flex items-center gap-2 text-[#18181B] font-medium">
                  <span
                    className="w-2 h-2 rounded-full bg-emerald-500 inline-block"
                    aria-hidden="true"
                  />
                  <span>Available for new projects</span>
                </div>
                <div>Reply the same day</div>
                <div>San Diego, US · Cairo, EG</div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#18181B] hover:bg-[#001EFF] text-white text-[13px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: 01201847164</span>
                </a>
                <a
                  href={CV_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/12 hover:border-black/30 text-[13px] font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>CV (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[32px] bg-[#EBEBEE] p-6 sm:p-10 border border-black/5">
                {sent ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#001EFF] mx-auto mb-4" />
                    <h3 className="text-[26px] font-bold tracking-[-0.025em] mb-2">
                      Ready to send, {firstName}.
                    </h3>
                    <p className="text-[15px] text-[#52525B] max-w-[400px] mx-auto mb-7">
                      Your project brief is ready. Click below to send it straight to my
                      WhatsApp (<span className="font-semibold text-[#0D0D0F]">01201847164</span>)
                      for an instant reply.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={getWhatsAppUrl(buildWhatsAppMessage())}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white text-[14px] font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send directly on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setFirstName('');
                          setLastName('');
                          setWorkEmail('');
                          setCompanyName('');
                          setMessage('');
                          setServices([]);
                        }}
                        className="px-6 py-3 rounded-full bg-white border border-black/12 text-[#0D0D0F] text-[14px] font-semibold cursor-pointer hover:bg-black/5 transition-colors"
                      >
                        Edit message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="first-name"
                          className="block text-[12px] font-semibold text-[#18181B] mb-2"
                        >
                          First name
                        </label>
                        <input
                          id="first-name"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="First name"
                          className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="last-name"
                          className="block text-[12px] font-semibold text-[#18181B] mb-2"
                        >
                          Last name
                        </label>
                        <input
                          id="last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Last name"
                          className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-[12px] font-semibold text-[#18181B] mb-2"
                        >
                          Work email
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          required
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="company-name"
                          className="block text-[12px] font-semibold text-[#18181B] mb-2"
                        >
                          Company name
                        </label>
                        <input
                          id="company-name"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Company name"
                          className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-size"
                        className="block text-[12px] font-semibold text-[#18181B] mb-2"
                      >
                        Project size
                      </label>
                      <select
                        id="project-size"
                        value={projectSize}
                        onChange={(e) => setProjectSize(e.target.value)}
                        className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] focus:outline-none focus:border-[#001EFF]"
                      >
                        <option value="">Choose a project size</option>
                        <option value="Small project">Small project (From €1,500)</option>
                        <option value="Larger project">
                          Larger project (From €5,000)
                        </option>
                        <option value="Custom project">Custom project (On request)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="project-message"
                        className="block text-[12px] font-semibold text-[#18181B] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="project-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me a bit about your project..."
                        className="w-full px-5 py-3.5 rounded-2xl bg-white border border-black/5 text-[14px] text-[#0D0D0F] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF] resize-y"
                      />
                    </div>

                    <div>
                      <div className="text-[12px] font-semibold text-[#18181B] mb-2.5">
                        What services do you need?{' '}
                        <span className="font-normal text-[#71717A]">
                          (select all that apply)
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {SERVICE_OPTIONS.map((service) => {
                          const selected = services.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => toggleService(service.id)}
                              className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                                selected
                                  ? 'bg-white border-[#001EFF] ring-1 ring-[#001EFF]'
                                  : 'bg-white border-black/5 hover:border-black/20'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="text-[14px] font-bold text-[#0D0D0F]">
                                  {service.title}
                                </span>
                                <span
                                  className={`w-4 h-4 rounded-full border inline-flex items-center justify-center shrink-0 ${
                                    selected
                                      ? 'bg-[#001EFF] border-[#001EFF] text-white'
                                      : 'border-black/15'
                                  }`}
                                >
                                  {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                </span>
                              </div>
                              <p className="text-[12px] leading-[1.4] text-[#71717A]">
                                {service.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white text-[14px] font-semibold shadow-[0_10px_28px_rgba(0,30,255,0.28)] transition-all cursor-pointer"
                      >
                        <span>Send message</span>
                        <span className="w-9 h-9 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>

                      <a
                        href={getWhatsAppUrl(buildWhatsAppMessage())}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-black/5 border border-black/12 text-[#0D0D0F] text-[13px] font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#001EFF]" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRE-FOOTER CTA */}
      <section className="dot-grid-light text-[#0D0D0F] pt-6 pb-16 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="max-w-[780px]">
            <h2 className="text-[44px] sm:text-[62px] lg:text-[72px] font-bold tracking-[-0.04em] leading-[0.98] mb-8 text-balance">
              <span className="block text-[#0D0D0F]">
                This is where the page ends.
              </span>
              <span className="block text-[#71717A]">Your project starts here.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.28)] transition-all whitespace-nowrap shrink-0"
              >
                <div className="text-left leading-tight">
                  <div className="text-[14px] font-semibold">Start a project</div>
                  <div className="text-[11px] text-white/80 font-normal">
                    WhatsApp · Free intro call
                  </div>
                </div>
                <span className="w-10 h-10 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-white hover:bg-[#FAFAFB] border border-black/12 text-[#0D0D0F] shadow-sm transition-all whitespace-nowrap shrink-0"
              >
                <span className="text-[14px] font-semibold">See pricing</span>
                <span className="w-10 h-10 rounded-full bg-[#0D0D0F] text-white inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
