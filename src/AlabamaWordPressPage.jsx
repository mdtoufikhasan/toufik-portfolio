import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const WHY_WORDPRESS_POINTS = [
  {
    title: 'You control your content',
    desc: 'add services, photos and articles from a visual editor.',
  },
  {
    title: 'It grows with you',
    desc: 'new pages and features can be added without starting over.',
  },
  {
    title: 'Wide tool support',
    desc: 'forms, booking, payments and email tools connect through plugins.',
  },
  {
    title: 'Search friendly',
    desc: 'you can edit page titles, headings, URLs and descriptions.',
  },
];

const WP_SERVICES = [
  {
    num: '01',
    tag: 'STRATEGY & UI',
    title: 'WordPress Website Design',
    desc: 'WordPress website design for Alabama businesses starts with your customers: what they need to know and what you want them to do next. I plan the page structure, design the layout, and build it so your team can update content without editing code.',
    featured: true,
  },
  {
    num: '02',
    tag: 'BUILD',
    title: 'New Website Development',
    desc: 'I build business websites with WordPress, using tools such as Elementor and ACF Pro where they fit the project.',
    featured: false,
  },
  {
    num: '03',
    tag: 'MODERNIZE',
    title: 'Website Redesign',
    desc: 'If your site looks dated, is hard to use on a phone, or no longer reflects your services, I can redesign it while planning how to keep pages that already bring search traffic.',
    featured: false,
  },
  {
    num: '04',
    tag: 'PERFORMANCE',
    title: 'Speed Optimization',
    desc: 'Slow pages frustrate visitors. I review images, scripts, plugins and Core Web Vitals, then fix the issues found. Results depend on your hosting, theme and third-party tools.',
    featured: false,
  },
];

const SMALL_BIZ_POINTS = [
  'Clear pages for each main service',
  'A layout that is easy to use on mobile',
  'A contact or quote form, plus tap-to-call links',
  'Basic on-page SEO, such as page titles, headings and descriptions',
  'A content editor your team can manage',
];

const WEBSITE_SHOULD_DO = [
  { label: 'Home', desc: 'your main offer and a clear next step.' },
  { label: 'Service pages', desc: 'one page per service, with details customers ask about.' },
  { label: 'About', desc: 'who you are and how you work.' },
  { label: 'Proof', desc: 'real projects, photos and genuine reviews.' },
  { label: 'Contact', desc: 'a short form, phone link, email and business hours.' },
];

const STORE_COVERS = [
  'Product categories, product pages and variations such as size or color',
  'Cart, checkout and payment gateway setup',
  'Shipping and tax settings based on the rules you or your accountant provide',
  'Order emails and a test order before launch',
  'A walkthrough on adding products and managing orders',
];

const SPEED_SEO_PILLARS = [
  {
    num: '01',
    title: 'Speed',
    desc: 'compressed images, fewer unnecessary plugins, caching and Core Web Vitals checks.',
  },
  {
    num: '02',
    title: 'On-page SEO',
    desc: 'one clear H1, organized headings, unique titles and descriptions, image alt text and internal links.',
  },
  {
    num: '03',
    title: 'Tracking',
    desc: 'Google Search Console and analytics setup so you can see how people find you.',
  },
];

const WHY_WORK_WITH_ME = [
  {
    metric: '1:1',
    title: 'Direct communication',
    desc: 'you talk to the person building your site.',
  },
  {
    metric: '450+',
    title: 'Experience',
    desc: '3+ years and 450+ completed projects.',
  },
  {
    metric: 'SEO + DEV',
    title: 'Development plus SEO',
    desc: 'search basics are considered while the site is built. Rankings are never guaranteed.',
  },
  {
    metric: '11–12H',
    title: 'Remote, with a clear schedule',
    desc: 'Dhaka is 11 hours ahead of Alabama in summer and 12 in winter. Calls can be booked for your morning or evening.',
  },
];

const SELECTED_PROJECTS = [
  {
    name: 'Car Express Transport',
    tag: 'WORDPRESS · QUOTE CALCULATOR',
    desc: 'auto transport website with an instant shipping quote calculator.',
    image: '/assets/car-express-transport.jpg',
  },
  {
    name: 'First Choice Tax Pros',
    tag: 'WORDPRESS · BOOKING & REVIEWS',
    desc: 'tax advisory website with appointment booking and Google reviews.',
    image: '/assets/first-choice-tax-pros.jpg',
  },
  {
    name: 'Landmark Homecare',
    tag: 'WORDPRESS · CONSULTATION',
    desc: 'home care website with consultation booking.',
    image: '/assets/landmark-homecare.jpg',
  },
];

const PROCESS_STEPS = [
  { step: '01', title: 'Discovery', desc: 'your goals, customers and current site.' },
  { step: '02', title: 'Scope', desc: 'pages, features, timeline and price in writing.' },
  { step: '03', title: 'Design', desc: 'layout for your review.' },
  { step: '04', title: 'Development', desc: 'the approved design built in WordPress.' },
  { step: '05', title: 'Testing', desc: 'mobile, forms, links and speed.' },
  { step: '06', title: 'Launch', desc: 'publishing and final checks.' },
  { step: '07', title: 'Support', desc: 'help after launch under agreed terms.' },
];

const FAQS = [
  {
    q: 'How much does a WordPress website cost?',
    a: 'It depends on the number of pages, custom design, features, online selling and content. If you need an affordable WordPress developer in Alabama, we can start with the essential pages and add features later. You get a written quote before work begins.',
  },
  {
    q: 'How long does a project take?',
    a: 'Timelines depend on scope and how quickly content and feedback arrive. You receive an estimate with your quote.',
  },
  {
    q: 'Are you located in Alabama?',
    a: 'No. I am based in Dhaka, Bangladesh, and work with clients remotely.',
  },
  {
    q: 'Will I own my website?',
    a: 'Your domain, hosting account and website content should be in your name. Licenses for premium themes and plugins are agreed in the project scope.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Post-launch support terms, what is included, and ongoing maintenance options are agreed clearly in your project scope.',
  },
  {
    q: 'Can you improve my current website instead of rebuilding it?',
    a: 'Often, yes. I review the theme, plugins, speed and content first, then recommend a repair, redesign or rebuild.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'Your goals, service list, logo, photos, any existing website access and examples of sites you like.',
  },
  {
    q: 'Can I update the website myself?',
    a: 'Yes. WordPress has a visual editor, and you can edit text, images and posts after handover.',
  },
  {
    q: 'How do we communicate across time zones?',
    a: 'By email, WhatsApp and scheduled calls, at times that suit your morning or evening.',
  },
];

export default function AlabamaWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.alabama-anim', {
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
      {/* 1. MODERN HERO SECTION WITH ARCHITECTURAL GRID & SNAPSHOT CARD */}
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
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="alabama-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <a
              href="/wordpress-website-development"
              onClick={(e) => {
                e.preventDefault();
                navigate('usa-dir');
              }}
              className="hover:text-volt-light dark:hover:text-volt"
            >
              WordPress Website Development
            </a>
            <span>/</span>
            <span className="text-volt-light dark:text-volt">Alabama</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="alabama-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPER IN ALABAMA
              </div>

              <h1 className="alabama-anim text-[clamp(2.2rem,5vw,4.25rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Website Developer in Alabama for{' '}
                <span className="text-volt-light dark:text-volt">Growing Businesses</span>
              </h1>

              <p className="alabama-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                Hire a freelance WordPress developer for your Alabama business, working remotely with
                you from planning to launch. Get a website that explains your services clearly,
                works well on phones, and makes it easy for customers to contact you.
              </p>

              <div className="alabama-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Discuss Your WordPress Project
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  See My Work →
                </CircleButton>
              </div>
            </div>

            {/* Modern Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 alabama-anim">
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
                        CMS Developer &amp; SEO Specialist
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                    <span className="w-1.5 h-1.5 rounded-full bg-volt-light dark:bg-volt" />
                    Remote
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-5 border-b border-charcoal/10 dark:border-white/10">
                  <div>
                    <div className="text-2xl font-black text-volt-light dark:text-volt">3+ Yrs</div>
                    <div className="text-xs text-charcoal/65 dark:text-white/65">
                      CMS &amp; SEO Experience
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-volt-light dark:text-volt">450+</div>
                    <div className="text-xs text-charcoal/65 dark:text-white/65">
                      Completed Projects
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/50 dark:text-white/50 mb-3">
                    CORE STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['WordPress', 'Elementor', 'ACF Pro', 'WooCommerce', 'On-Page SEO'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-semibold bg-paper-alt dark:bg-white/5 border border-charcoal/10 dark:border-white/10"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </CircleBox>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WORDPRESS DEVELOPMENT FOR ALABAMA BUSINESSES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 alabama-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DIRECT COLLABORATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              WordPress Development for Alabama Businesses
            </h2>
          </div>

          <div className="lg:col-span-7 alabama-anim space-y-4 text-base sm:text-[17px] leading-[1.85] text-charcoal/80 dark:text-white/80">
            <p>
              I&apos;m Md Toufik Hasan, a CMS developer and digital marketing specialist based in
              Dhaka, Bangladesh. I work remotely with business owners, including those in Alabama,
              who need a new WordPress website or a better version of the one they have.
            </p>
            <p>
              You work directly with me. We start with what your business needs the website to do,
              then choose the design and features that support that goal.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE WORDPRESS FOR YOUR BUSINESS? */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              OWNERSHIP &amp; FLEXIBILITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Why Choose WordPress for Your Business?
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              WordPress lets you own and manage your website without paying a developer for every
              small text change. It works for a five-page service site and can grow into a blog,
              booking system or online store.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_WORDPRESS_POINTS.map((pt, i) => (
              <CircleBox
                key={pt.title}
                overlayClass="bg-volt/15"
                className="alabama-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-paper-alt dark:bg-white/5 flex items-center justify-center text-xs font-extrabold text-volt-light dark:text-volt mb-4 group-hover:bg-volt group-hover:text-charcoal-ink transition-colors">
                  0{i + 1}
                </div>
                <h3 className="text-base font-extrabold mb-2">{pt.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
                  {pt.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <p className="alabama-anim mt-6 text-xs sm:text-sm text-charcoal/65 dark:text-white/60">
            WordPress also needs care. Core, theme and plugin updates and regular backups keep it
            working well.
          </p>
        </div>
      </section>

      {/* 4. WORDPRESS SERVICES (MODERN BENTO CARDS) */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CORE CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">WordPress Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WP_SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`alabama-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 transition-all duration-300 hover:-translate-y-1 ${
                  srv.featured
                    ? 'bg-volt text-charcoal-ink border border-volt shadow-[0_18px_45px_rgba(202,251,61,0.18)]'
                    : 'bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none ${
                    srv.featured ? 'text-charcoal-ink/10' : 'text-charcoal/[0.04] dark:text-white/[0.04]'
                  }`}
                >
                  {srv.num}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full ${
                        srv.featured
                          ? 'bg-charcoal-ink/10 text-charcoal-ink'
                          : 'bg-paper-alt dark:bg-white/5 text-volt-light dark:text-volt'
                      }`}
                    >
                      {srv.tag}
                    </span>
                    <span
                      className={`text-xs font-extrabold ${
                        srv.featured ? 'text-charcoal-ink/65' : 'text-charcoal/40 dark:text-white/40'
                      }`}
                    >
                      {srv.num}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                    {srv.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      srv.featured ? 'text-charcoal-ink/85' : 'text-charcoal/70 dark:text-white/70'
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

      {/* 5. SMALL BUSINESS WORDPRESS WEBSITES + WHAT YOUR WEBSITE SHOULD DO */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 alabama-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ESSENTIALS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
              Small Business WordPress Websites
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-6">
              A small business WordPress website does not need to be complicated. For most Alabama
              service businesses, a strong starting point includes:
            </p>
            <ul className="space-y-3">
              {SMALL_BIZ_POINTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-sm sm:text-[15px]"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold mt-0.5">✓</span>
                  <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 alabama-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SITE STRUCTURE
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                What Your Website Should Do
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-6">
                A good business website answers a visitor&apos;s questions quickly: what you do,
                where you work, why they can trust you and how to reach you.
              </p>
              <ul className="space-y-3 mb-6">
                {WEBSITE_SHOULD_DO.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-sm sm:text-[15px]"
                  >
                    <span className="text-volt-light dark:text-volt font-extrabold">•</span>
                    <span className="text-charcoal/85 dark:text-white/85">
                      <strong className="font-bold text-charcoal dark:text-white">
                        {item.label}:
                      </strong>{' '}
                      {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs sm:text-sm text-charcoal/65 dark:text-white/60 pt-4 border-t border-charcoal/10 dark:border-white/10">
              Before we start, it helps to gather your logo, service list, photos and two or three
              websites you like.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CUSTOM WORDPRESS DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              TAILORED ENGINEERING
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Custom WordPress Development
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <CircleBox
              overlayClass="bg-volt/15"
              className="alabama-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-volt-light dark:text-volt mb-4">
                BESPOKE THEME
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">Custom Theme Development</h3>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-charcoal/75 dark:text-white/75">
                Custom WordPress theme development makes sense when a ready-made theme cannot
                support your layout or brand, or carries many features you never use. The process
                covers design approval, development, testing on common screen sizes, and handover. A
                custom theme usually takes more time and budget than adapting an existing one.
              </p>
            </CircleBox>

            <CircleBox
              overlayClass="bg-volt/15"
              className="alabama-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-volt-light dark:text-volt mb-4">
                CUSTOM FUNCTIONALITY
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">
                Custom Plugin Development
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-charcoal/75 dark:text-white/75">
                Custom WordPress plugin development adds a feature that existing plugins do not
                handle well, such as a special calculator or a workflow unique to your business.
                Before building, I check whether a maintained plugin already does the job. Custom
                plugins need testing and updates over time.
              </p>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 7. WOOCOMMERCE STORES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 alabama-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              E-COMMERCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              WooCommerce Stores
            </h2>
            <p className="text-base leading-[1.8] text-charcoal/75 dark:text-white/75 mb-5">
              Planning to sell online? I build WooCommerce storefronts with product pages, cart and
              checkout set up around how you sell. Ask about your products, shipping and payment
              needs.
            </p>
            <p className="text-xs text-charcoal/60 dark:text-white/55">
              Payment providers charge their own fees, and premium extensions may need yearly
              licenses.
            </p>
          </div>

          <div className="lg:col-span-7 alabama-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <h3 className="text-xl font-extrabold mb-5">What a Store Project Covers</h3>
            <ul className="space-y-3">
              {STORE_COVERS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-sm sm:text-[15px]"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold mt-0.5">✓</span>
                  <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. SPEED, MOBILE AND ON-PAGE SEO */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PERFORMANCE &amp; VISIBILITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Speed, Mobile and On-Page SEO
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              Many visitors will see your site on a phone first. I build layouts that adjust to small
              screens, with readable text and buttons that are easy to tap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SPEED_SEO_PILLARS.map((item) => (
              <CircleBox
                key={item.title}
                overlayClass="bg-volt/15"
                className="alabama-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <p className="alabama-anim mt-6 text-xs sm:text-sm text-charcoal/60 dark:text-white/55">
            These give your site a sound base. They do not guarantee a ranking.
          </p>
        </div>
      </section>

      {/* 9. WHY WORK WITH ME? */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              THE DIFFERENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Why Work With Me?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_WORK_WITH_ME.map((item) => (
              <CircleBox
                key={item.title}
                overlayClass="bg-volt/15"
                className="alabama-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-black text-volt-light dark:text-volt mb-3">
                  {item.metric}
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SELECTED WORDPRESS PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PROOF &amp; PORTFOLIO
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected WordPress Projects
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-5 py-2.5 rounded-full border border-charcoal/20 dark:border-white/20 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              See my WordPress projects →
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.name}
                overlayClass="bg-volt/15"
                onClick={() => navigate('works')}
                className="alabama-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-alt dark:bg-charcoal-ink">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                    {proj.tag}
                  </span>
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold mb-1.5 group-hover:text-volt-light dark:group-hover:text-volt transition-colors">
                      {proj.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/65 dark:text-white/65 leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>
                  <span className="shrink-0 w-9 h-9 rounded-full border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-sm group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                    ↗
                  </span>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HOW A PROJECT WORKS (CONNECTED STEPPER TIMELINE) */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="alabama-anim mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WORKFLOW
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">How a Project Works</h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-9 left-8 right-8 h-px bg-charcoal/15 dark:bg-white/15"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3.5 relative z-10">
              {PROCESS_STEPS.map((st) => (
                <CircleBox
                  key={st.step}
                  overlayClass="bg-volt/15"
                  className="alabama-anim group rounded-2xl p-5 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-paper-alt dark:bg-charcoal border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-[11px] font-extrabold text-volt-light dark:text-volt mb-3.5 group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                    {st.step}
                  </div>
                  <h3 className="text-sm font-extrabold mb-1.5">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-charcoal/65 dark:text-white/65">
                    {st.desc}
                  </p>
                </CircleBox>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FREQUENTLY ASKED QUESTIONS (1520px Interactive Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="alabama-anim mb-8">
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
                className={`alabama-anim rounded-2xl border transition-colors ${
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

      {/* 13. READY TO TALK ABOUT YOUR WEBSITE? (Full-Width Volt CTA, No Border Radius) */}
      <section className="w-full">
        <div className="alabama-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Talk About Your Website?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/85 max-w-xl mx-auto">
            Tell me about your business, your current site and what you want to improve.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Discuss Your WordPress Project
            </CircleButton>
          </div>
          <div className="mt-5 text-xs sm:text-sm font-bold text-charcoal-ink/85">
            Email:{' '}
            <a
              href="mailto:mdtoufikhasan35@gmail.com"
              className="underline underline-offset-4 hover:opacity-75"
            >
              mdtoufikhasan35@gmail.com
            </a>{' '}
            · WhatsApp:{' '}
            <a
              href="https://wa.me/8801511548165"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-75"
            >
              +880 1511 548165
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
