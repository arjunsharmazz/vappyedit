import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Camera,
  ChartSpline,
  ChevronRight,
  Clock3,
  Code2,
  Globe2,
  Instagram,
  LayoutTemplate,
  Mail,
  Menu,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  Phone,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Zap,
  X,
  Youtube,
} from 'lucide-react';
import Reveal from './components/Reveal.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import logoMark from './assets/vappyedit-mark.svg';

const navItems = ['Home', 'Services', 'Portfolio', 'Pricing', 'Contact'];

const services = [
  {
    icon: Instagram,
    title: 'Instagram Management',
    points: ['Content calendars that stay consistent', 'Reels strategy and post optimization', 'Audience growth backed by monthly reporting'],
  },
  {
    icon: Youtube,
    title: 'YouTube Channel',
    points: ['Channel positioning and packaging', 'Editing systems for shorts and long-form', 'Retention-focused thumbnails and metadata'],
  },
  {
    icon: Code2,
    title: 'Website Development',
    points: ['High-conversion landing pages', 'Premium responsive UI with fast load times', 'SEO-friendly structure for lead generation'],
  },
  {
    icon: MonitorSmartphone,
    title: 'App Development',
    points: ['Product strategy for MVP launches', 'Cross-device user experiences', 'Clean scalable frontend architecture'],
  },
  {
    icon: LayoutTemplate,
    title: 'Instagram Page Setup',
    points: ['Bio, highlight, and profile optimization', 'Visual identity system for feeds', 'Launch-ready posting templates'],
  },
  {
    icon: Sparkles,
    title: 'Extra Services',
    points: ['Ad creatives and campaign support', 'Brand messaging refinement', 'Growth audits for social funnels'],
  },
];

const plans = [
  {
    name: 'Starter Plan',
    price: '₹8000',
    cadence: '/month',
    highlight: false,
    features: ['12 branded posts per month', 'Weekly performance summary', 'Basic reel editing support', 'Email support'],
  },
  {
    name: 'Standard Plan',
    price: '₹20000',
    cadence: '/month',
    highlight: false,
    features: ['20 premium content assets', 'Reels + YouTube Shorts editing', 'Lead-focused landing page advice', 'Bi-weekly strategy calls'],
  },
  {
    name: 'Premium Plan',
    price: '₹50000',
    cadence: '/month',
    highlight: true,
    features: ['Full-funnel brand growth support', 'Dedicated creative direction', 'Advanced analytics and reporting', 'Priority revisions and consulting'],
  },
];

const extras = [
  {
    title: 'Website Development',
    price: '₹90000',
    description: 'Custom premium website design with responsive development and launch support.',
  },
  {
    title: 'App Development',
    price: '₹150000',
    description: 'User-focused app interfaces with scalable frontend systems and polished interactions.',
  },
  {
    title: 'Instagram Page Setup',
    price: '₹8000',
    description: 'Account setup, branding direction, profile optimization, and highlight design.',
  },
];

const reasons = [
  { icon: BadgeCheck, text: 'Premium creative quality built to attract high-value clients.' },
  { icon: ChartSpline, text: 'Growth decisions based on content performance and market signals.' },
  { icon: Clock3, text: 'Fast execution with structured review cycles and clear timelines.' },
  { icon: MousePointerClick, text: 'Conversion-focused websites, funnels, and social campaigns.' },
  { icon: MessageSquareText, text: 'Direct communication and strategic guidance instead of vague updates.' },
];

const processSteps = ['Understand', 'Plan', 'Create', 'Promote', 'Track'];

const testimonials = [
  {
    name: 'Aarav Malhotra',
    company: 'Founder, Luxe Interiors',
    review: 'VappyEdit transformed our online presence. The content quality looked expensive, and the strategy finally turned views into qualified leads.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Naina Kapoor',
    company: 'Director, GlowLab Beauty',
    review: 'Their team gave us a sharper brand voice, cleaner reels, and a premium site aesthetic that matched our pricing power.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Rohan Sethi',
    company: 'Creator, Build With Rohan',
    review: 'From channel packaging to short-form editing, every asset felt intentional. The result was better retention and more serious sponsorship interest.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
  },
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Youtube, label: 'YouTube' },
  { icon: PlayCircle, label: 'Behance' },
];

const deliverables = [
  { label: 'Brand Positioning', value: 'Premium messaging and offer clarity' },
  { label: 'Content Systems', value: 'Reels, shorts, carousels, and campaign assets' },
  { label: 'Growth Execution', value: 'Launch plans, analytics, and funnel improvement' },
];

const agencyNotes = [
  {
    icon: ShieldCheck,
    title: 'Built to look credible fast',
    text: 'We shape your online presence so premium pricing feels justified before the sales conversation even starts.',
  },
  {
    icon: Rocket,
    title: 'Creative backed by momentum',
    text: 'Every asset is designed to support reach, retention, and better conversion quality across your channels.',
  },
  {
    icon: Globe2,
    title: 'One visual system everywhere',
    text: 'Social content, websites, and launch campaigns all feel part of the same brand instead of disconnected outputs.',
  },
];

const portfolioMetrics = [
  { value: '+187%', label: 'average reach lift after content refinement' },
  { value: '41%', label: 'better landing-page inquiry conversion on redesigns' },
  { value: '2.8x', label: 'more qualified brand conversations from polished positioning' },
];

function BrandLogo({ compact = false, withText = true }) {
  return (
    <span className={`inline-flex items-center ${compact ? 'gap-3' : 'gap-4'}`}>
      <span className={`relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-gold/35 bg-white/5 ${compact ? 'h-11 w-11' : 'h-14 w-14'} shadow-soft`}>
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.28),transparent_70%)]" />
        <img src={logoMark} alt="VappyEdit logo mark" className={compact ? 'h-7 w-7' : 'h-9 w-9'} />
      </span>
      {withText ? (
        <span>
          <span className="block text-xl font-semibold tracking-[0.18em] text-white md:text-2xl">
            Vappy<span className="text-gold">Edit</span>
          </span>
          {!compact ? <span className="block text-[11px] uppercase tracking-[0.32em] text-white/45">Digital Growth Studio</span> : null}
        </span>
      ) : null}
    </span>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-matte/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="shrink-0">
          <BrandLogo compact />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-white/72 transition hover:text-gold">
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-gold/50 bg-gold px-5 py-2 text-sm font-medium text-black transition hover:shadow-glow md:inline-flex"
        >
          Book a Call
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex rounded-full border border-white/15 p-3 text-white transition hover:border-gold/60 hover:text-gold md:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-black/90 md:hidden"
          >
            <div className="space-y-4 px-6 py-5">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block text-base text-white/78 transition hover:text-gold"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex rounded-full bg-gold px-5 py-3 text-sm font-medium text-black"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function HeroMockups() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute left-1/2 top-10 h-52 w-52 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-soft backdrop-blur-xl"
      >
        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#121212]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-gold/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
            alt="Agency dashboard mockup"
            className="h-[320px] w-full object-cover md:h-[420px]"
          />
        </div>

        <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/55 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70 backdrop-blur-xl">
          Strategy Dashboard
        </div>

        <div className="absolute bottom-6 left-6 max-w-[230px] rounded-[1.5rem] border border-white/10 bg-black/65 p-4 shadow-soft backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold/80">Monthly Snapshot</p>
          <div className="mt-3 flex items-end gap-3">
            <p className="text-3xl font-semibold text-white">+214%</p>
            <p className="pb-1 text-xs text-white/55">engagement growth</p>
          </div>
          <div className="mt-4 h-16 rounded-2xl bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))] p-3">
            <div className="flex h-full items-end gap-2">
              {[38, 54, 48, 68, 72, 92].map((height) => (
                <span key={height} className="w-full rounded-t-full bg-gradient-to-t from-gold to-white/70" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-10 right-4 w-40 rounded-[2rem] border border-white/10 bg-[#111111]/95 p-3 shadow-glow backdrop-blur-xl md:-bottom-16 md:right-8 md:w-56"
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80"
              alt="Mobile social media mockup"
              className="h-64 w-full object-cover md:h-80"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-matte text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8%] h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute right-[-10%] top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%)]" />
      </div>

      <Navbar />

      <main className="relative">
        <section id="home" className="overflow-hidden px-6 pb-24 pt-16 lg:px-8 lg:pt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal className="max-w-2xl">
              <div className="mb-8 flex flex-wrap items-center gap-4">
                <p className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-gold/90">
                  Premium Growth Agency
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/60">
                  <Zap size={14} className="text-gold" />
                  Content. Funnels. Positioning.
                </div>
              </div>
              <BrandLogo withText={false} />
              <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-6xl xl:text-7xl">
                We Grow Your <span className="text-gold">Brand</span> Online
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/68 md:text-xl">
                VappyEdit builds high-end digital systems for brands that want stronger content, sharper positioning, and a premium online presence that converts attention into revenue.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {deliverables.map((item) => (
                  <div key={item.label} className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.28em] text-gold/75">{item.label}</p>
                    <p className="mt-2 text-sm leading-6 text-white/68">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-medium text-black transition hover:-translate-y-0.5 hover:shadow-glow"
                >
                  Hire Us
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-base font-medium text-white transition hover:border-gold/50 hover:text-gold"
                >
                  View Portfolio
                  <ChevronRight size={18} />
                </a>
              </div>
              <div className="mt-12 grid gap-6 text-sm text-white/62 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                  <p className="text-3xl font-semibold text-white">120+</p>
                  <p className="mt-2">Brands supported with content and digital growth.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                  <p className="text-3xl font-semibold text-white">4.9/5</p>
                  <p className="mt-2">Average client satisfaction across retainers.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                  <p className="text-3xl font-semibold text-white">3x</p>
                  <p className="mt-2">Typical content engagement lift in early campaigns.</p>
                </div>
              </div>
            </Reveal>

            <HeroMockups />
          </div>

          <Reveal className="mx-auto mt-14 max-w-7xl">
            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 shadow-soft backdrop-blur-xl lg:grid-cols-[0.92fr_1.08fr] lg:p-7">
              <div className="rounded-[1.6rem] border border-gold/20 bg-gradient-to-br from-gold/10 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-gold/80">What makes us premium</p>
                <p className="mt-4 text-2xl font-medium text-white">We do not just post content. We shape how your brand is perceived.</p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/65">
                  Better visuals alone are not enough. We align content style, offer clarity, web presence, and growth communication so customers understand why your brand deserves attention and higher pricing.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {agencyNotes.map((note) => {
                  const Icon = note.icon;

                  return (
                    <div key={note.title} className="rounded-[1.6rem] border border-white/10 bg-black/35 p-5">
                      <div className="inline-flex rounded-2xl border border-gold/30 bg-gold/10 p-3 text-gold">
                        <Icon size={20} />
                      </div>
                      <p className="mt-4 text-lg font-medium text-white">{note.title}</p>
                      <p className="mt-3 text-sm leading-6 text-white/62">{note.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>

        <section id="services" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Services"
                title="Everything your brand needs to look sharp, stay consistent, and scale online."
                description="We combine editing, social growth, premium web experiences, and strategic execution so your online presence feels intentional at every touchpoint."
              />
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <Reveal key={service.title} delay={index * 0.06}>
                    <article className="group h-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-glow">
                      <div className="inline-flex rounded-2xl border border-gold/30 bg-gold/10 p-4 text-gold transition group-hover:scale-105 group-hover:bg-gold group-hover:text-black">
                        <Icon size={26} />
                      </div>
                      <div className="mt-5 inline-flex rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/45">
                        Tailored Deliverables
                      </div>
                      <h3 className="mt-6 text-2xl font-medium text-white">{service.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-white/58">
                        Designed for brands that need polished execution, cleaner messaging, and assets that feel ready for serious clients.
                      </p>
                      <ul className="mt-5 space-y-3 text-sm leading-6 text-white/65">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="portfolio" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.03] p-8 shadow-soft backdrop-blur-xl md:p-12">
            <Reveal>
              <SectionHeading
                eyebrow="Portfolio Snapshot"
                title="Premium assets designed to make your brand look established from the first impression."
                description="These showcase tiles use curated visuals to represent campaign creative, landing pages, and channel systems we can build for your business."
              />
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <Reveal>
                <div className="overflow-hidden rounded-[2rem] border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80"
                    alt="Video editing portfolio showcase"
                    className="h-full min-h-[320px] w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {portfolioMetrics.map((metric) => (
                    <div key={metric.label} className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5">
                      <p className="text-3xl font-semibold text-gold">{metric.value}</p>
                      <p className="mt-3 text-sm leading-6 text-white/62">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
              <div className="grid gap-6">
                {[
                  'Luxury social media campaign visuals',
                  'Conversion-driven website interfaces',
                  'Creator channel packaging and growth systems',
                ].map((item, index) => (
                  <Reveal key={item} delay={index * 0.08}>
                    <div className="rounded-[2rem] border border-white/10 bg-black/40 p-6 shadow-soft">
                      <div className="flex items-center gap-4">
                        <div className="rounded-2xl border border-gold/40 bg-gold/10 p-3 text-gold">
                          <Camera size={22} />
                        </div>
                        <div>
                          <p className="text-xl font-medium text-white">{item}</p>
                          <p className="mt-2 text-sm leading-6 text-white/65">
                            Tailored creative direction, premium editing, and platform-first design that supports sales and visibility.
                          </p>
                          <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm text-gold transition hover:text-white">
                            Ask for a custom showcase
                            <ArrowUpRight size={16} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Pricing"
                title="Clear plans for brands at different stages of growth."
                description="Choose a plan that matches your current scale, then expand into more aggressive content and growth systems as you gain traction."
                align="center"
              />
            </Reveal>

            <div className="mt-14 grid gap-6 xl:grid-cols-3">
              {plans.map((plan, index) => (
                <Reveal key={plan.name} delay={index * 0.07}>
                  <article
                    className={`h-full rounded-[2rem] border p-8 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 ${
                      plan.highlight
                        ? 'border-gold bg-gradient-to-b from-gold/10 to-white/[0.04] shadow-glow'
                        : 'border-white/10 bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.3em] text-white/52">{plan.name}</p>
                        <div className="mt-4 flex items-end gap-2">
                          <p className="text-5xl font-semibold text-white">{plan.price}</p>
                          <span className="pb-2 text-white/58">{plan.cadence}</span>
                        </div>
                      </div>
                      {plan.highlight ? (
                        <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-gold">
                          Best Value
                        </span>
                      ) : null}
                    </div>

                    <ul className="mt-8 space-y-4 text-sm leading-6 text-white/70">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <BadgeCheck className="mt-0.5 text-gold" size={18} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className={`mt-10 inline-flex w-full items-center justify-center rounded-full px-6 py-4 text-sm font-medium transition ${
                        plan.highlight
                          ? 'bg-gold text-black hover:shadow-glow'
                          : 'border border-white/12 bg-white/5 text-white hover:border-gold/50 hover:text-gold'
                      }`}
                    >
                      Choose Plan
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Additional Services"
                title="One-time builds for brands that need premium launch assets."
                description="These focused engagements are ideal when you need a polished digital foundation before scaling recurring growth work."
              />
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {extras.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <article className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-soft transition duration-300 hover:border-gold/50 hover:shadow-glow">
                    <p className="text-sm uppercase tracking-[0.3em] text-white/45">Special Project</p>
                    <h3 className="mt-4 text-2xl font-medium text-white">{item.title}</h3>
                    <p className="mt-6 text-4xl font-semibold text-gold">{item.price}</p>
                    <p className="mt-5 text-sm leading-6 text-white/65">{item.description}</p>
                    <div className="mt-6 inline-flex rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/45">
                      Scope, design, revisions, launch handoff
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Built for brands that want premium perception, not generic content churn."
                description="VappyEdit combines aesthetic discipline with growth strategy so every deliverable looks stronger and performs with intent."
              />
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <Reveal key={reason.text} delay={index * 0.06}>
                    <div className="flex h-full gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-soft backdrop-blur-xl">
                      <div className="rounded-2xl border border-gold/35 bg-gold/10 p-3 text-gold">
                        <Icon size={22} />
                      </div>
                      <p className="text-sm leading-7 text-white/72">{reason.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-soft backdrop-blur-xl md:p-12">
            <Reveal>
              <SectionHeading
                eyebrow="Work Process"
                title="A simple execution system that keeps quality high and momentum visible."
                description="From discovery to reporting, each stage is designed to remove guesswork and move the brand toward measurable growth."
              />
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <Reveal key={step} delay={index * 0.06}>
                  <div className="relative h-full rounded-[2rem] border border-white/10 bg-black/40 p-6">
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-lg font-semibold text-gold">
                      0{index + 1}
                    </div>
                    <p className="text-xl font-medium text-white">{step}</p>
                    <p className="mt-3 text-sm leading-6 text-white/58">
                      {
                        [
                          'We study your brand, audience, and current gaps before suggesting direction.',
                          'We map deliverables, visual tone, campaign priorities, and measurable goals.',
                          'We build polished creative assets, pages, edits, and systemized content outputs.',
                          'We distribute with purpose using channel-first formatting and launch sequencing.',
                          'We review metrics, refine the system, and scale what clearly works.',
                        ][index]
                      }
                    </p>
                    {index !== processSteps.length - 1 ? (
                      <div className="absolute left-[calc(100%-1rem)] top-10 hidden h-px w-10 bg-gradient-to-r from-gold/70 to-transparent lg:block" />
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Testimonials"
                title="Clients trust us to elevate how their brand looks and performs."
                description="These sample reviews represent the type of outcomes we aim to deliver for agencies, creators, and growth-focused businesses."
                align="center"
              />
            </Reveal>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.name} delay={index * 0.08}>
                  <article className="h-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-soft backdrop-blur-xl">
                    <div className="flex items-center gap-1 text-gold">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star key={starIndex} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-6 text-base leading-8 text-white/72">“{testimonial.review}”</p>
                    <div className="mt-8 flex items-center gap-4">
                      <img src={testimonial.image} alt={testimonial.name} className="h-14 w-14 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-white">{testimonial.name}</p>
                        <p className="text-sm text-white/55">{testimonial.company}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 pb-16 pt-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-gold/20 bg-gradient-to-br from-gold/10 via-white/[0.04] to-white/[0.02] p-8 shadow-glow backdrop-blur-xl lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-[0.35em] text-gold/90">Contact</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Let’s Grow Your Business
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-white/70">
                Tell us what you sell, what you need, and where your brand feels underpowered right now. We will map the right creative and growth approach.
              </p>
              <div className="mt-8 space-y-4 text-white/72">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gold" />
                  <span>hello@vappyedit.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <BarChart3 size={18} className="text-gold" />
                  <span>Strategy, content systems, web builds, and brand growth retainers.</span>
                </div>
              </div>
              <div className="mt-8 rounded-[1.6rem] border border-white/10 bg-black/35 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-gold/78">Best fit clients</p>
                <p className="mt-3 text-sm leading-7 text-white/64">
                  Founders, personal brands, coaches, ecommerce labels, local premium businesses, and creators who want a cleaner online image and consistent lead quality.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <form onSubmit={handleSubmit} className="grid gap-5 rounded-[2rem] border border-white/10 bg-black/35 p-6 md:grid-cols-2 md:p-8">
                <label className="grid gap-2 text-sm text-white/65">
                  Name
                  <input
                    type="text"
                    placeholder="Your name"
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-gold/60"
                  />
                </label>
                <label className="grid gap-2 text-sm text-white/65">
                  Email
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-gold/60"
                  />
                </label>
                <label className="grid gap-2 text-sm text-white/65 md:col-span-2">
                  Message
                  <textarea
                    rows="6"
                    placeholder="Tell us about your brand, your goals, and the type of support you need."
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-gold/60"
                  />
                </label>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    Send Inquiry
                    <ArrowRight size={18} />
                  </button>
                  {isSubmitted ? (
                    <p className="mt-4 text-sm text-gold/90">
                      Thanks. This is a demo form, so no data was sent, but your UI flow is ready for backend integration.
                    </p>
                  ) : null}
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#home" className="inline-flex">
              <BrandLogo />
            </a>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/55">
              Premium digital growth for brands that want better content, sharper positioning, and a stronger online reputation.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-white/58">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-gold">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href="#home"
                  aria-label={item.label}
                  className="rounded-full border border-white/10 bg-white/5 p-3 text-white/72 transition hover:border-gold/50 hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/42">
          Copyright © 2026 VappyEdit. All rights reserved.
        </div>
      </footer>
    </div>
  );
}