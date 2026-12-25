import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SERVICES = [
  {
    num: '01',
    title: 'New Website Development',
    desc: 'Business, portfolio, service and landing page websites, set up from domain to launch.',
    featured: true,
    span: 'md:col-span-2',
  },
  {
    num: '02',
    title: 'Website Redesign',
    desc: 'A fresh, modern look while keeping your content and protecting your search rankings.',
    featured: false,
    span: 'md:col-span-1',
  },
  {
    num: '03',
    title: 'Elementor Design',
    desc: 'Pixel-accurate pages that you can easily edit yourself.',
    featured: false,
    span: 'md:col-span-1',
  },
  {
    num: '04',
    title: 'Custom Design & Code',
    desc: 'Custom themes, sections and features with PHP, CSS and JavaScript.',
    featured: false,
    span: 'md:col-span-1',
  },
  {
    num: '05',
    title: 'WooCommerce Store',
    desc: 'Products, cart, checkout, payment and shipping setup.',
    featured: false,
    span: 'md:col-span-1',
  },
  {
    num: '06',
    title: 'Error & Bug Fixing',
    desc: 'Critical errors, white screen, broken layouts and plugin conflicts.',
    featured: false,
    span: 'md:col-span-2',
  },
  {
    num: '07',
    title: 'Speed & SEO',
    desc: 'Faster loading, Core Web Vitals and on-page SEO basics.',
    featured: false,
    span: 'md:col-span-2',
  },
  {
    num: '08',
    title: 'Security & Maintenance',
    desc: 'Malware cleanup, backups, updates and ongoing support.',
    featured: false,
    span: 'md:col-span-2',
  },
];

const PROBLEMS = [
  'Critical error on website',
  'White screen of death',
  'Database connection error',
  '500 / 404 errors',
  'Login problems',
  'Plugin or theme conflict',
  'Broken mobile layout',
  'Contact form not sending',
  'Hacked or malware site',
  'Slow loading',
  'Update broke the site',
  'Checkout not working',
];

const PROCESS_STEPS = [
  {
    step: 'STEP 1',
    title: 'Discuss',
    desc: 'You share your goals, pages and examples you like.',
  },
  {
    step: 'STEP 2',
    title: 'Plan & Quote',
    desc: 'I send the scope, price and timeline before starting.',
  },
  {
    step: 'STEP 3',
    title: 'Design',
    desc: 'You review the layout and request changes.',
  },
  {
    step: 'STEP 4',
    title: 'Build & Test',
    desc: 'Development, then checks on mobile and major browsers.',
  },
  {
    step: 'STEP 5',
    title: 'Launch & Support',
    desc: 'Go live, with a short guide on editing your site.',
  },
];

const BENEFITS = [
  {
    title: 'Direct communication',
    desc: 'You talk to the person who does the work.',
  },
  {
    title: 'Mobile-first',
    desc: 'Layouts designed for phones, tablets and desktops.',
  },
  {
    title: 'Safe changes',
    desc: 'A backup is taken before existing sites are edited.',
  },
];

const FAQS = [
  {
    q: 'How much does a website cost?',
    a: 'It depends on pages and features. Basic sites start at $250.',
  },
  {
    q: 'How long does it take?',
    a: 'A typical business website takes 7–14 days.',
  },
  {
    q: 'Can you fix my existing site?',
    a: 'Yes. Send the site link and a screenshot of the problem.',
  },
  {
    q: 'Can I edit the site myself?',
    a: 'Yes. I build pages so you can change text and images.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. 30 days of post-launch support, with monthly maintenance plans available.',
  },
];

export default function WordPressDevelopmentPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.wp-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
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
      {/* 1. HERO SECTION */}
      <section className="relative pt-[calc(64px+clamp(52px,8vw,108px))] lg:pt-[calc(90px+clamp(52px,8vw,108px))] pb-[clamp(64px,8vw,112px)] px-[clamp(16px,3vw,40px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_70%,rgba(202,251,61,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_50%_at_50%_70%,rgba(202,251,61,0.12),transparent_70%)]"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
          <div className="wp-anim text-[11px] font-extrabold uppercase tracking-[0.24em] text-volt-light dark:text-volt mb-4">
            WORDPRESS DEVELOPMENT SERVICES
          </div>

          <h1 className="wp-anim text-[clamp(2.3rem,6vw,4.5rem)] font-black uppercase leading-[0.98] tracking-[-0.03em]">
            WORDPRESS WEBSITES
            <br />
            BUILT, FIXED &amp;{' '}
            <span className="text-volt-light dark:text-volt">IMPROVED.</span>
          </h1>

          <p className="wp-anim mt-5 text-sm sm:text-base md:text-[17px] leading-relaxed text-charcoal/70 dark:text-white/70 max-w-xl mx-auto">
            New website, redesign, Elementor or custom design, speed, errors and bug fixes. One
            developer for everything your WordPress site needs.
          </p>

          <div className="wp-anim mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-[#F3F6F4] dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] hover:scale-[1.03] active:scale-[0.98] transition-transform"
            >
              GET A FREE QUOTE
            </button>
            <button
              type="button"
              onClick={() => navigate('works')}
              className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-charcoal dark:text-[#F3F6F4] text-xs font-extrabold uppercase tracking-[0.14em] hover:border-volt-light dark:hover:border-volt hover:text-volt-light dark:hover:text-volt transition-colors"
            >
              VIEW MY WORK
            </button>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="w-full px-[clamp(16px,3vw,40px)] py-[clamp(44px,6vw,80px)] border-t border-charcoal/10 dark:border-white/10">
        <div className="wp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2">
            WHAT I DO
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {SERVICES.map((srv) => (
            <div
              key={srv.num}
              className={`wp-anim ${srv.span} rounded-2xl p-6 sm:p-7 transition-colors ${
                srv.featured
                  ? 'bg-volt text-charcoal-ink border border-volt'
                  : 'bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50'
              }`}
            >
              <div
                className={`text-[11px] font-extrabold tracking-[0.14em] mb-3 ${
                  srv.featured ? 'text-charcoal-ink/70' : 'text-volt-light dark:text-volt'
                }`}
              >
                {srv.num}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mb-2">
                {srv.title}
              </h3>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  srv.featured
                    ? 'text-charcoal-ink/85'
                    : 'text-charcoal/65 dark:text-white/65'
                }`}
              >
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROBLEMS I FIX */}
      <section className="w-full px-[clamp(16px,3vw,40px)] py-[clamp(44px,6vw,80px)] border-t border-charcoal/10 dark:border-white/10">
        <div className="wp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2">
            SOMETHING BROKEN?
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Problems I fix</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROBLEMS.map((item) => (
            <div
              key={item}
              className="wp-anim flex items-center gap-2.5 rounded-xl px-4 py-3.5 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 text-xs sm:text-sm font-medium text-charcoal/85 dark:text-white/85"
            >
              <span
                aria-hidden="true"
                className="text-volt-light dark:text-volt font-extrabold text-sm shrink-0"
              >
                ✓
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. MY PROCESS */}
      <section className="w-full px-[clamp(16px,3vw,40px)] py-[clamp(44px,6vw,80px)] border-t border-charcoal/10 dark:border-white/10">
        <div className="wp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2">
            HOW IT WORKS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">My process</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((st) => (
            <div
              key={st.step}
              className="wp-anim rounded-2xl p-5 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-2.5">
                {st.step}
              </div>
              <h3 className="text-base font-extrabold mb-1.5">{st.title}</h3>
              <p className="text-xs leading-relaxed text-charcoal/65 dark:text-white/65">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHAT YOU GET */}
      <section className="w-full px-[clamp(16px,3vw,40px)] py-[clamp(44px,6vw,80px)] border-t border-charcoal/10 dark:border-white/10">
        <div className="wp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2">
            WHY WORK WITH ME
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">What you get</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="wp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <h3 className="text-base font-extrabold mb-2">{b.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
                {b.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="wp-anim mt-6 text-xs text-charcoal/55 dark:text-white/50 tracking-wide">
          Tools: WordPress · Elementor · WooCommerce · PHP · HTML · CSS · JavaScript
        </p>
      </section>

      {/* 6. COMMON QUESTIONS (Interactive FAQ Accordion) */}
      <section className="w-full max-w-[1460px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(44px,6vw,80px)] border-t border-charcoal/10 dark:border-white/10">
        <div className="wp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Common questions</h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`wp-anim rounded-2xl border transition-colors ${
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
                    <div className="px-6 pb-5 pt-3.5 text-xs sm:text-sm text-charcoal/70 dark:text-white/70 leading-relaxed border-t border-charcoal/8 dark:border-white/8">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. BOTTOM VOLT CTA BANNER (Full Width, No Border Radius) */}
      <section className="w-full">
        <div className="wp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[0.98] tracking-tight">
            LET&apos;S BUILD
            <br />
            SOMETHING GREAT.
          </h2>
          <a
            href="mailto:mdtoufikhasan35@gmail.com"
            className="inline-block mt-4 text-sm sm:text-base font-extrabold underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            mdtoufikhasan35@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
