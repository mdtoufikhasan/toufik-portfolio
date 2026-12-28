import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'WordPress bug fixing',
    desc: 'I reproduce the problem, check for theme or plugin conflicts and test a fix on a separate copy where possible.',
    featured: true,
  },
  {
    num: '02',
    title: 'WooCommerce development',
    desc: 'I configure product choices, delivery zones and order emails, then check each step with a test purchase.',
  },
  {
    num: '03',
    title: 'Custom theme development',
    desc: 'I build templates for products and services so layout changes can carry across your site consistently.',
  },
  {
    num: '04',
    title: 'Elementor landing pages',
    desc: 'Give a promotion a focused mobile page with a product demonstration, delivery details and one clear action.',
  },
  {
    num: '05',
    title: 'Redesign and speed optimization',
    desc: 'I compare load times and mobile usability before and after changing images, scripts or heavy page sections.',
  },
  {
    num: '06',
    title: 'WordPress maintenance',
    desc: 'I schedule backups and updates and check critical tasks such as adding an item to the cart or sending an inquiry.',
  },
];

const FAQS = [
  {
    q: '01. How do I choose the best WordPress developer for my Rangpur business?',
    a: 'Ask for a way to reproduce the problem and verify the repair. Before you hire me, we’ll agree on the scope, timeline and who handles updates after launch.',
  },
  {
    q: '02. What should I send when reporting a bug?',
    a: 'A public URL, the steps you followed and a screenshot with private details hidden. Please leave passwords and customer information out of the message.',
  },
  {
    q: '03. Can you fix a single Elementor page?',
    a: 'Yes. I can check the page alongside the shared header, footer and theme styles to see where the issue starts.',
  },
  {
    q: '04. Will a faster homepage fix a slow checkout?',
    a: 'Checkout uses different scripts and services. I’ll test it separately so improvements address the delay your customer experiences.',
  },
  {
    q: '05. Can you take over an existing WooCommerce store?',
    a: 'Yes. I’ll review the current checkout, shipping settings and active extensions with you before proposing changes.',
  },
];

export default function RangpurWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.rng-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="bg-paper dark:bg-charcoal text-charcoal dark:text-[#F3F6F4] overflow-hidden"
    >
      {/* 01 — HERO SECTION */}
      <section className="relative pt-[calc(64px+clamp(36px,6vw,72px))] lg:pt-[calc(90px+clamp(36px,6vw,72px))] pb-[clamp(56px,7vw,96px)] px-[clamp(16px,3vw,40px)] border-b border-charcoal/12 dark:border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.05] bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_75%_35%,rgba(202,251,61,0.14),transparent_70%)]"
        />

        <div className="relative z-10 w-full max-w-[1520px] mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="rng-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="hover:text-volt-light dark:hover:text-volt"
            >
              Home
            </a>
            <span>/</span>
            <span className="text-volt-light dark:text-volt">WordPress Developer for Rangpur</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="rng-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPMENT • RANGPUR
              </div>

              <h1 className="rng-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Developer for Businesses in{' '}
                <span className="text-volt-light dark:text-volt">Rangpur</span>
              </h1>

              <p className="rng-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                A page looks fine on your laptop, but customers say the order button does nothing. I
                trace the problem on the device they use and check the full order after the fix.
              </p>

              <div className="rng-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Start a Project ↗
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  Explore My Work ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 rng-anim">
              <CircleBox
                overlayClass="bg-volt/10"
                className="rounded-3xl border border-charcoal/12 dark:border-white/12 bg-white/85 dark:bg-charcoal-card/90 backdrop-blur-md p-7 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)] hover:border-volt-light dark:hover:border-volt/50"
              >
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-charcoal/10 dark:border-white/10">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/assets/toufik-portrait.jpg"
                      alt="Md Toufik Hasan"
                      className="w-12 h-12 rounded-full object-cover border border-volt-light dark:border-volt"
                    />
                    <div>
                      <div className="text-sm font-extrabold">Md Toufik Hasan</div>
                      <div className="text-xs text-charcoal/60 dark:text-white/60">
                        WordPress Developer • Serving Rangpur
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                    <span className="w-1.5 h-1.5 rounded-full bg-volt-light dark:bg-volt" />
                    Repairs &amp; Stores
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 py-5 border-b border-charcoal/10 dark:border-white/10">
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-volt-light dark:text-volt">
                      3+
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Years of Experience
                    </div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-volt-light dark:text-volt">
                      450+
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Projects Completed
                    </div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-volt-light dark:text-volt">
                      100%
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Remote Support
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/50 dark:text-white/50 mb-3">
                    CORE CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Bug Fixing',
                      'WooCommerce',
                      'Checkout Speed',
                      'Elementor',
                      'Maintenance',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-semibold bg-paper-alt dark:bg-white/5 border border-charcoal/10 dark:border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CircleBox>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — INTRODUCTION SECTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rng-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Start with the step that stopped working
            </h2>
          </div>

          <div className="lg:col-span-7 rng-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                I’m Md Toufik Hasan, a freelance WordPress developer based in Dhaka. I help Rangpur
                businesses remotely with focused repairs, new landing pages and online stores. You
                can bring me a single issue or a complete build.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              More About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SERVICES SECTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="rng-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MY EXPERTISE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                WordPress Website Design and Development for Rangpur Businesses
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Start a Project ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`rng-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
                  srv.featured
                    ? 'bg-volt text-charcoal-ink border border-volt shadow-[0_18px_45px_rgba(202,251,61,0.18)]'
                    : 'bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute -bottom-3 right-5 text-6xl font-black leading-none ${
                    srv.featured
                      ? 'text-charcoal-ink/10'
                      : 'text-charcoal/[0.04] dark:text-white/[0.04]'
                  }`}
                >
                  {srv.num}
                </span>
                <div className="relative z-10">
                  <div
                    className={`text-[11px] font-extrabold tracking-[0.16em] mb-3 ${
                      srv.featured ? 'text-charcoal-ink/70' : 'text-volt-light dark:text-volt'
                    }`}
                  >
                    {srv.num}
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mb-2.5">
                    {srv.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      srv.featured
                        ? 'text-charcoal-ink/85'
                        : 'text-charcoal/70 dark:text-white/70'
                    }`}
                  >
                    {srv.desc}
                  </p>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — WHEN CHECKOUT WORKS FOR ONE ADDRESS BUT FAILS FOR ANOTHER */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rng-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CHECKOUT TESTING
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              When checkout works for one address but fails for another
            </h2>
          </div>

          <div className="lg:col-span-7 rng-anim">
            <CircleBox
              overlayClass="bg-volt/10"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <p className="text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80">
                Imagine a store accepting orders in Rangpur but showing no delivery option for
                Dinajpur. I’d test both addresses with the same basket, review delivery rules and
                confirm the total customers see before they order.
              </p>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 05 — SELECTED WORK */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="rng-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WORK
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected Work — Car Express Transport
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore All Projects ↗
            </CircleButton>
          </div>

          <CircleBox
            as="article"
            overlayClass="bg-volt/10"
            className="rng-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] w-full h-full overflow-hidden bg-paper-alt dark:bg-charcoal-ink">
                <img
                  src="/assets/car-express-transport.jpg"
                  alt="Car Express Transport"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                  Transportation &amp; Logistics
                </span>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                  Car Express Transport
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-7">
                  A visitor enters shipment details and gets a vehicle shipping estimate. The
                  calculator turns an open-ended pricing question into a specific request.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <CircleButton
                    as="a"
                    href="https://carexpresstransport.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    overlayClass="bg-volt-deep text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                  >
                    View Project ↗
                  </CircleButton>
                  <CircleButton
                    type="button"
                    onClick={() => navigate('works')}
                    overlayClass="bg-volt text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                  >
                    Explore All Projects ↗
                  </CircleButton>
                </div>
              </div>
            </div>
          </CircleBox>
        </div>
      </section>

      {/* 06 — COST & HOW WE'LL WORK TOGETHER */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CircleBox
            overlayClass="bg-volt/12"
            className="rng-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRICING &amp; SCOPE
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                How Much Does Website Development Cost in Rangpur?
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
                For a small business website, I’ll quote a focused repair separately from a
                redesign. A useful starting brief includes the affected page, the device and what
                changed recently. That helps keep the work affordable.
              </p>
            </div>
            <div>
              <CircleButton
                type="button"
                onClick={() => navigate('contact')}
                overlayClass="bg-volt-deep text-charcoal-ink"
                className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
              >
                Get a Custom Quote ↗
              </CircleButton>
            </div>
          </CircleBox>

          <CircleBox
            overlayClass="bg-volt/12"
            className="rng-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                WORKFLOW
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                How We’ll Work Together
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
                I confirm the problem, explain the likely scope and agree on the work before making
                changes. After testing, I’ll show you how to verify the fix yourself.
              </p>
            </div>
            <div>
              <CircleButton
                type="button"
                onClick={() => navigate('contact')}
                overlayClass="bg-volt text-charcoal-ink"
                className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
              >
                Start a Project ↗
              </CircleButton>
            </div>
          </CircleBox>
        </div>
      </section>

      {/* 07 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="rng-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`rng-anim rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-white dark:bg-charcoal-card border-volt-light dark:border-volt/60'
                    : 'bg-white dark:bg-charcoal-card border-charcoal/12 dark:border-white/10 hover:border-charcoal/25 dark:hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm sm:text-base font-extrabold">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold transition-transform duration-300 ${
                      isOpen
                        ? 'bg-volt text-charcoal-ink rotate-45'
                        : 'bg-paper-alt dark:bg-white/10 text-charcoal dark:text-white'
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 pt-3.5 text-xs sm:text-sm text-charcoal/75 dark:text-white/75 leading-relaxed border-t border-charcoal/8 dark:border-white/8">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 08 — FINAL CTA (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="rng-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Show me where customers get stuck
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            Send the page and describe what should happen when someone clicks. I’ll help you plan
            the next step.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Discuss Your Project ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-charcoal-ink text-white"
              className="px-8 py-3.5 rounded-full border border-charcoal-ink/40 text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View My Work ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
