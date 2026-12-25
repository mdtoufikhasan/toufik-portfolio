import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const WHY_WORDPRESS_POINTS = [
  {
    title: 'Easy Content Management',
    desc: 'Update text, images, services, and blog posts through a user-friendly dashboard.',
  },
  {
    title: 'Flexible and Scalable',
    desc: 'Add new pages, features, and functionality as your business grows.',
  },
  {
    title: 'Plugin Integration',
    desc: 'Connect contact forms, booking systems, payment gateways, and other business tools.',
  },
  {
    title: 'SEO-Friendly Structure',
    desc: 'Manage page titles, headings, URLs, and meta descriptions to support your SEO efforts.',
  },
];

const SPEED_OPT_BULLETS = [
  'Image compression and optimization.',
  'Reviewing unnecessary plugins and scripts.',
  'Browser and page caching configuration.',
  'Database and website performance checks.',
  'Core Web Vitals assessment.',
];

const SMALL_BIZ_INCLUDES = [
  {
    label: 'Homepage',
    desc: 'Introduce your business and highlight your main services.',
  },
  {
    label: 'Service Pages',
    desc: 'Explain your services and help visitors understand what you offer.',
  },
  {
    label: 'About Page',
    desc: 'Share your business background and build trust.',
  },
  {
    label: 'Contact Page',
    desc: 'Provide contact forms, email links, and other ways to reach you.',
  },
  {
    label: 'Portfolio or Testimonials',
    desc: 'Present genuine projects, customer feedback, and business experience.',
  },
];

const WOOCOMMERCE_INCLUDES = [
  'Product categories and individual product pages.',
  'Product variations such as size, color, and other options.',
  'Shopping cart and checkout configuration.',
  'Payment gateway integration.',
  'Shipping and tax configuration based on the information you provide.',
  'Order notification emails.',
  'Test orders and checkout functionality checks.',
  'Guidance on managing products and orders.',
];

const ONPAGE_SEO_ITEMS = [
  'Proper heading structure.',
  'Unique SEO titles and meta descriptions.',
  'Descriptive image alt text.',
  'Relevant internal linking.',
  'Mobile-friendly layouts.',
  'Image optimization and performance checks.',
];

const WHY_WORK_WITH_ME = [
  {
    metric: '1:1',
    title: 'Direct Communication',
    desc: 'You communicate directly with the person developing your website.',
  },
  {
    metric: '450+',
    title: 'Development Experience',
    desc: '3+ years of experience and 450+ completed projects.',
  },
  {
    metric: 'SEO + DEV',
    title: 'Development Plus SEO',
    desc: 'I consider website structure and basic SEO elements during development. Search engine rankings are never guaranteed.',
  },
  {
    metric: 'REMOTE',
    title: 'Remote Collaboration',
    desc: 'I work remotely from Dhaka, Bangladesh, with a clear project scope and scheduled communication.',
  },
];

const SELECTED_PROJECTS = [
  {
    name: 'Car Express Transport',
    tag: 'WORDPRESS · QUOTE CALCULATOR',
    desc: 'An auto transport website featuring an instant shipping quote calculator.',
    image: '/assets/car-express-transport.jpg',
  },
  {
    name: 'First Choice Tax Pros',
    tag: 'WORDPRESS · BOOKING & REVIEWS',
    desc: 'A tax advisory website with appointment booking and Google reviews.',
    image: '/assets/first-choice-tax-pros.jpg',
  },
  {
    name: 'Landmark Homecare',
    tag: 'WORDPRESS · CONSULTATION',
    desc: 'A home care website with consultation booking functionality.',
    image: '/assets/landmark-homecare.jpg',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We discuss your business, target audience, website goals, and project requirements.',
  },
  {
    step: '02',
    title: 'Project Scope',
    desc: 'I outline the required pages, functionality, estimated timeline, and project cost.',
  },
  {
    step: '03',
    title: 'Design Planning',
    desc: 'I prepare the website layout and design direction for your review and approval.',
  },
  {
    step: '04',
    title: 'WordPress Development',
    desc: 'After design approval, I develop the website using WordPress and the appropriate tools.',
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'I check the website across common devices and browsers, including forms, navigation, links, and performance.',
  },
  {
    step: '06',
    title: 'Website Launch',
    desc: 'After final approval, I help publish the website and complete the necessary launch checks.',
  },
  {
    step: '07',
    title: 'Post-Launch Support',
    desc: 'I provide support according to the agreed project terms.',
  },
];

const FAQS = [
  {
    q: 'How much does WordPress website development cost in Arizona?',
    a: 'The cost of a WordPress website depends on the number of pages, design requirements, custom functionality, and project complexity. If you are looking for an affordable WordPress developer in Arizona, we can discuss your requirements and identify the essential features needed for your business. You will receive a project quote before development begins.',
  },
  {
    q: 'How long does it take to develop a WordPress website?',
    a: "The development timeline depends on the website's size, design requirements, functionality, and availability of content. After reviewing your project requirements, I can provide an estimated timeline before development starts.",
  },
  {
    q: 'Are you located in Arizona?',
    a: 'No. I am based in Dhaka, Bangladesh, and provide remote WordPress website development services to businesses, including those in Arizona. We can communicate through email, WhatsApp, and scheduled online meetings.',
  },
  {
    q: 'Will I own my WordPress website after development?',
    a: 'Your domain, hosting account, and website content should remain under your ownership and control. Any premium theme or plugin licenses will be discussed and agreed upon as part of the project scope.',
  },
  {
    q: 'Do you provide support after launching a website?',
    a: 'Post-launch support can be discussed based on your project requirements and the agreed support terms.',
  },
  {
    q: 'Can you redesign my existing WordPress website?',
    a: 'Yes, an existing WordPress website can often be improved without rebuilding everything from scratch. I first review the current design, theme, plugins, functionality, and performance. Based on the findings, I recommend whether a redesign, repair, or complete rebuild is appropriate.',
  },
  {
    q: 'What do you need to start a WordPress development project?',
    a: 'To get started, I generally need your business information, website goals, service details, logo, images, and examples of websites you like. If you already have a website, access to the relevant WordPress and hosting accounts may also be required.',
  },
  {
    q: 'Can I update my WordPress website myself?',
    a: 'Yes. WordPress provides a dashboard that allows you to manage website content without editing code. After development, I can guide you through updating text, images, pages, and blog posts.',
  },
  {
    q: 'How do we communicate across time zones?',
    a: 'We can communicate through email and WhatsApp, with online meetings scheduled at mutually convenient times.',
  },
];

export default function ArizonaWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.arizona-anim', {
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
      {/* 1. MODERN HERO SECTION */}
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
            className="arizona-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Arizona</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="arizona-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPER IN ARIZONA
              </div>

              <h1 className="arizona-anim text-[clamp(2.2rem,5vw,4.25rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Website Development in Arizona for{' '}
                <span className="text-volt-light dark:text-volt">Growing Businesses</span>
              </h1>

              <p className="arizona-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                Need a professional website for your Arizona business? Hire a freelance WordPress
                developer who can work remotely with you from planning to launch. Get a website
                that presents your services clearly, works smoothly on mobile devices, and makes it
                easier for potential customers to contact your business.
              </p>

              <div className="arizona-anim flex flex-wrap items-center gap-4">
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

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 arizona-anim">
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

      {/* 2. WORDPRESS DEVELOPMENT FOR ARIZONA BUSINESSES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 arizona-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DIRECT COLLABORATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              WordPress Development for Arizona Businesses
            </h2>
          </div>

          <div className="lg:col-span-7 arizona-anim space-y-4 text-base sm:text-[17px] leading-[1.85] text-charcoal/80 dark:text-white/80">
            <p>
              I&apos;m Md Toufik Hasan, a CMS developer and digital marketing specialist based in
              Dhaka, Bangladesh. I work remotely with business owners, including those in Arizona,
              who need a new WordPress website or want to improve their existing one.
            </p>
            <p>
              You work directly with me throughout the project. We start by understanding your
              business goals, target audience, and website requirements. Then, I plan the design,
              structure, and functionality to create a website that supports your business.
            </p>
            <p>
              Whether you need a business website, a custom WordPress solution, or an online store, I
              focus on building websites that are practical, responsive, and easy to manage.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE WORDPRESS FOR YOUR BUSINESS? */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              OWNERSHIP &amp; FLEXIBILITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Why Choose WordPress for Your Business?
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              WordPress is a flexible website platform that allows business owners to manage their
              online presence without depending on a developer for every small content update.
              Whether you need a simple service website or a growing ecommerce store, WordPress
              provides the flexibility to build and expand your website.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_WORDPRESS_POINTS.map((pt, i) => (
              <CircleBox
                key={pt.title}
                overlayClass="bg-volt/15"
                className="arizona-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/60 hover:-translate-y-1 transition-all duration-300"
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

          <p className="arizona-anim mt-6 text-xs sm:text-sm text-charcoal/65 dark:text-white/60">
            WordPress also requires regular care. Keeping the WordPress core, themes, and plugins
            updated, along with maintaining backups, helps your website remain functional and
            secure.
          </p>
        </div>
      </section>

      {/* 4. WORDPRESS WEBSITE DEVELOPMENT SERVICES IN ARIZONA */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CORE CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              WordPress Website Development Services in Arizona
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I provide WordPress website development services for businesses that need a
              professional online presence, improved website functionality, or a better user
              experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 01 Featured */}
            <CircleBox
              overlayClass="bg-charcoal-ink/10"
              className="arizona-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 bg-volt text-charcoal-ink border border-volt shadow-[0_18px_45px_rgba(202,251,61,0.18)] hover:-translate-y-1 transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none text-charcoal-ink/10"
              >
                01
              </span>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-charcoal-ink/10 text-charcoal-ink">
                    STRATEGY &amp; UI
                  </span>
                  <span className="text-xs font-extrabold text-charcoal-ink/65">01</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                  WordPress Website Design
                </h3>
                <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-charcoal-ink/85">
                  <p>
                    Professional WordPress website design for Arizona businesses starts with
                    understanding your customers and business objectives.
                  </p>
                  <p>
                    I plan the website structure, design the layouts, and develop pages that
                    communicate your services clearly. The goal is to create a responsive website
                    that works across desktop, tablet, and mobile devices.
                  </p>
                </div>
              </div>
            </CircleBox>

            {/* 02 */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arizona-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 hover:-translate-y-1 transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none text-charcoal/[0.04] dark:text-white/[0.04]"
              >
                02
              </span>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-volt-light dark:text-volt">
                    BUILD
                  </span>
                  <span className="text-xs font-extrabold text-charcoal/40 dark:text-white/40">
                    02
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                  New WordPress Website Development
                </h3>
                <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-charcoal/70 dark:text-white/70">
                  <p>
                    Need a new website for your business? I develop WordPress websites based on your
                    requirements, branding, and business goals.
                  </p>
                  <p>
                    I use tools such as Elementor and ACF Pro where they fit the project, creating
                    flexible websites that are easy to manage and update.
                  </p>
                </div>
              </div>
            </CircleBox>

            {/* 03 */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arizona-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 hover:-translate-y-1 transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none text-charcoal/[0.04] dark:text-white/[0.04]"
              >
                03
              </span>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-volt-light dark:text-volt">
                    MODERNIZE
                  </span>
                  <span className="text-xs font-extrabold text-charcoal/40 dark:text-white/40">
                    03
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                  WordPress Website Redesign
                </h3>
                <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-charcoal/70 dark:text-white/70">
                  <p>
                    If your existing website looks outdated, has a confusing layout, or does not
                    work well on mobile devices, a redesign can improve the overall experience.
                  </p>
                  <p>
                    I review your current website, identify areas that need improvement, and
                    redesign the layout while considering existing pages and search traffic.
                  </p>
                </div>
              </div>
            </CircleBox>

            {/* 04 */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arizona-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 hover:-translate-y-1 transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none text-charcoal/[0.04] dark:text-white/[0.04]"
              >
                04
              </span>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-volt-light dark:text-volt">
                    PERFORMANCE
                  </span>
                  <span className="text-xs font-extrabold text-charcoal/40 dark:text-white/40">
                    04
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                  WordPress Speed Optimization
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70 dark:text-white/70 mb-3">
                  A slow website can frustrate visitors and make it harder for them to explore your
                  services. I review website performance, images, scripts, plugins, caching, and
                  Core Web Vitals to identify potential speed issues.
                </p>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-volt-light dark:text-volt mb-2">
                  My optimization work may include:
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-charcoal/75 dark:text-white/75 mb-3">
                  {SPEED_OPT_BULLETS.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-charcoal/55 dark:text-white/55">
                  Actual performance improvements depend on your hosting environment, theme,
                  plugins, and third-party services.
                </p>
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 5. SMALL BUSINESS WORDPRESS WEBSITE DEVELOPMENT IN ARIZONA */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 arizona-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ESSENTIALS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Small Business WordPress Website Development in Arizona
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-4">
              A small business website should be professional, easy to navigate, and focused on
              helping potential customers understand your services.
            </p>
            <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-4">
              If you need a small business WordPress website in Arizona, I can help create a website
              that includes the essential elements your business needs.
            </p>
            <p className="text-xs sm:text-sm text-charcoal/60 dark:text-white/60">
              I focus on creating a clear website structure that makes it easier for visitors to
              find information and take the next step.
            </p>
          </div>

          <div className="lg:col-span-7 arizona-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <h3 className="text-xl font-extrabold mb-5">
              A typical small business website may include:
            </h3>
            <ul className="space-y-3">
              {SMALL_BIZ_INCLUDES.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 rounded-xl px-4 py-3.5 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-sm sm:text-[15px]"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold mt-0.5">✓</span>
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
        </div>
      </section>

      {/* 6. CUSTOM WORDPRESS DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              TAILORED ENGINEERING
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Custom WordPress Development
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              Every business has different website requirements. Sometimes, standard themes and
              plugins are not enough to achieve the desired design or functionality. Custom WordPress
              development can help create a website that better matches your brand and business
              needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <CircleBox
              overlayClass="bg-volt/15"
              className="arizona-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-volt-light dark:text-volt mb-4">
                BESPOKE THEME
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">
                Custom WordPress Theme Development
              </h3>
              <div className="space-y-3 text-sm sm:text-[15px] leading-[1.8] text-charcoal/75 dark:text-white/75">
                <p>
                  Custom WordPress theme development is useful when an existing theme cannot support
                  your desired layout, design, or functionality.
                </p>
                <p>
                  I can develop a custom theme based on your design requirements, focusing on
                  responsive layouts, clean structure, and maintainable code. The process includes
                  design planning, theme development, testing across common screen sizes, and final
                  handover.
                </p>
                <p className="text-xs sm:text-sm text-charcoal/60 dark:text-white/60">
                  A fully custom theme may require more development time and budget than
                  customizing an existing theme.
                </p>
              </div>
            </CircleBox>

            <CircleBox
              overlayClass="bg-volt/15"
              className="arizona-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-paper-alt dark:bg-white/5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-volt-light dark:text-volt mb-4">
                CUSTOM FUNCTIONALITY
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">
                Custom WordPress Plugin Development
              </h3>
              <div className="space-y-3 text-sm sm:text-[15px] leading-[1.8] text-charcoal/75 dark:text-white/75">
                <p>
                  Custom WordPress plugin development can help add specific functionality that
                  existing plugins do not provide. For example, a business may need a custom
                  calculator, specialized form, or workflow designed around its operations.
                </p>
                <p>
                  Before developing a custom plugin, I review whether an existing maintained plugin
                  can meet the requirements. Custom plugins also need proper testing and ongoing
                  updates.
                </p>
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 7. WOOCOMMERCE WEBSITE DEVELOPMENT IN ARIZONA */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 arizona-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              E-COMMERCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              WooCommerce Website Development in Arizona
            </h2>
            <div className="space-y-4 text-base leading-[1.8] text-charcoal/75 dark:text-white/75 mb-5">
              <p>
                Planning to sell products online? WooCommerce provides a flexible way to build an
                online store using WordPress.
              </p>
              <p>
                I develop WooCommerce websites with product pages, shopping carts, checkout
                functionality, and payment integration based on your business requirements. Whether
                you are starting a new online store or improving an existing WooCommerce website, I
                can help plan and develop the store around your products and selling process.
              </p>
            </div>
            <p className="text-xs text-charcoal/60 dark:text-white/55">
              Payment providers may charge transaction fees, and some premium WooCommerce extensions
              require paid licenses.
            </p>
          </div>

          <div className="lg:col-span-7 arizona-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <h3 className="text-xl font-extrabold mb-5">
              What Does a WooCommerce Website Include?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WOOCOMMERCE_INCLUDES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs sm:text-sm"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold mt-0.5">✓</span>
                  <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. WEBSITE PERFORMANCE, MOBILE RESPONSIVENESS AND ON-PAGE SEO */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PERFORMANCE &amp; VISIBILITY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Website Performance, Mobile Responsiveness and On-Page SEO
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              A website should provide a smooth experience regardless of the device visitors use. I
              focus on responsive layouts, readable typography, clear navigation, and accessible
              buttons so visitors can use your website comfortably.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {ONPAGE_SEO_ITEMS.map((item, idx) => (
              <CircleBox
                key={item}
                overlayClass="bg-volt/15"
                className="arizona-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  0{idx + 1}
                </div>
                <p className="text-sm sm:text-base font-bold text-charcoal dark:text-white">
                  {item}
                </p>
              </CircleBox>
            ))}
          </div>

          <div className="arizona-anim space-y-2 text-xs sm:text-sm text-charcoal/70 dark:text-white/65">
            <p>
              I can also help configure Google Search Console and analytics tools to monitor website
              performance.
            </p>
            <p className="text-charcoal/55 dark:text-white/50">
              These practices provide a solid technical foundation but do not guarantee search engine
              rankings.
            </p>
          </div>
        </div>
      </section>

      {/* 9. WHY WORK WITH ME? */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              THE DIFFERENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Why Work With Me?
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              Choosing the right WordPress developer is important when investing in your business
              website. My approach focuses on direct communication, practical solutions, and
              understanding your project requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {WHY_WORK_WITH_ME.map((item) => (
              <CircleBox
                key={item.title}
                overlayClass="bg-volt/15"
                className="arizona-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

          <p className="arizona-anim text-xs sm:text-sm text-charcoal/65 dark:text-white/60">
            I aim to make the development process straightforward, from the initial discussion to
            the final website handover.
          </p>
        </div>
      </section>

      {/* 10. SELECTED WORDPRESS PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PROOF &amp; PORTFOLIO
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
                Selected WordPress Projects
              </h2>
              <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
                Here are some examples of projects that demonstrate my website development
                experience.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-5 py-2.5 rounded-full border border-charcoal/20 dark:border-white/20 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              See My WordPress Projects →
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.name}
                overlayClass="bg-volt/15"
                onClick={() => navigate('works')}
                className="arizona-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 11. HOW A WORDPRESS DEVELOPMENT PROJECT WORKS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arizona-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WORKFLOW
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How a WordPress Development Project Works
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              I follow a structured process to keep website development organized and aligned with
              your business requirements.
            </p>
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
                  className="arizona-anim group rounded-2xl p-5 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt transition-colors"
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

      {/* 12. FREQUENTLY ASKED QUESTIONS (1520px Smooth Interactive Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="arizona-anim mb-8">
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
                className={`arizona-anim rounded-2xl border transition-colors ${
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

      {/* 13. READY TO DISCUSS YOUR WORDPRESS WEBSITE? (Full-Width Volt CTA, No Border Radius) */}
      <section className="w-full">
        <div className="arizona-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Discuss Your WordPress Website?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/85 max-w-2xl mx-auto">
            Looking for a WordPress website developer for your Arizona business? Whether you need a
            new business website, a redesign, custom WordPress development, or a WooCommerce store,
            let&apos;s discuss your requirements. Tell me about your business, your current
            website, and what you want to achieve.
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
