import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'WordPress Website Design',
    desc: 'Custom websites with professional visuals, responsive layouts, and intuitive navigation that highlight your services, products, and customer experiences.',
    featured: true,
  },
  {
    num: '02',
    title: 'WooCommerce Website Design',
    desc: 'Online storefronts with seasonal product collections, inventory management, flexible shipping options, and convenient checkout functionality.',
  },
  {
    num: '03',
    title: 'WordPress Website Redesign',
    desc: 'Refresh your existing website with contemporary layouts, improved mobile navigation, updated content presentation, and clearer conversion opportunities.',
  },
  {
    num: '04',
    title: 'Custom WordPress Theme Development',
    desc: 'Flexible WordPress themes featuring reusable page templates, customizable promotional sections, and consistent branding across your website.',
  },
  {
    num: '05',
    title: 'Custom WordPress Plugin Development',
    desc: 'Add specialized features such as equipment rental systems, seasonal pricing tools, availability calendars, and custom booking integrations.',
  },
  {
    num: '06',
    title: 'WordPress Speed Optimization',
    desc: 'Improve loading times and Core Web Vitals through optimized photography, efficient caching, script management, and database improvements.',
  },
  {
    num: '07',
    title: 'WordPress Migration Services',
    desc: 'Transfer your website, product information, media galleries, and booking configurations to a new hosting environment with careful backups and testing.',
  },
  {
    num: '08',
    title: 'WordPress Maintenance Services',
    desc: 'Prepare your website for busy seasons with routine software updates, security monitoring, scheduled backups, and ongoing performance checks.',
  },
  {
    num: '09',
    title: 'Malware Removal & Hacked Site Repair',
    desc: 'Recover compromised WordPress websites, remove malicious files, repair affected functionality, and address security weaknesses to reduce future risks.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Car Express Transport',
    industry: 'Transportation & Logistics',
    desc: 'A nationwide transportation website helping customers plan vehicle shipments and calculate estimated costs through an interactive quotation tool.',
    tags: ['WordPress', 'Transportation', 'Custom Calculator'],
    image: '/assets/car-express-transport.jpg',
  },
  {
    num: '02',
    name: 'Landmark Homecare',
    industry: 'Healthcare & Home Care',
    desc: 'A professional home care website providing families with clear service descriptions, customer testimonials, and convenient consultation scheduling.',
    tags: ['WordPress', 'Healthcare', 'Appointment Booking'],
    image: '/assets/landmark-homecare.jpg',
  },
  {
    num: '03',
    name: 'First Choice Tax Pros',
    industry: 'Finance & Tax Advisory',
    desc: 'A financial advisory website simplifying how clients explore tax preparation services and schedule appointments during busy tax periods.',
    tags: ['WordPress', 'Finance', 'Booking Integration'],
    image: '/assets/first-choice-tax-pros.jpg',
  },
  {
    num: '04',
    name: 'Evolutionary Catalyst',
    industry: 'Nonprofit & Community',
    desc: 'A community-driven resource platform organizing educational materials, public initiatives, and advocacy content for easy access.',
    tags: ['WordPress', 'Community', 'Content Management'],
    image: '/assets/evolutionary-catalyst.jpg',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Seasonal Website Flexibility',
    desc: 'Update promotional banners, seasonal services, operating schedules, and special packages without rebuilding your website.',
  },
  {
    num: '02',
    title: 'Local SEO Foundation',
    desc: 'Location-focused landing pages and search-friendly website structures that support discovery by residents and visiting customers.',
  },
  {
    num: '03',
    title: 'Mobile-First Development',
    desc: 'Responsive experiences that make browsing services, checking availability, and completing reservations convenient on mobile devices.',
  },
  {
    num: '04',
    title: 'Performance-Focused Design',
    desc: 'Optimized images, lightweight components, and efficient resource management for websites featuring extensive visual content.',
  },
  {
    num: '05',
    title: 'Simplified Content Control',
    desc: 'Manage service information, publish seasonal announcements, and update product collections using WordPress, Elementor, and ACF Pro.',
  },
  {
    num: '06',
    title: 'Ongoing Developer Support',
    desc: 'Work directly with me for technical assistance, feature improvements, and website preparation ahead of important business periods.',
  },
];

const SMALL_BIZ_SOLUTIONS = [
  'Ski Resort & Equipment Rental Websites',
  'Mountain Lodge & Vacation Rental Websites',
  'Landscaping & Home Improvement Websites',
  'Specialty Manufacturing Websites',
  'Outdoor Recreation & Adventure Websites',
  'Independent Retail & E-commerce Stores',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We identify your target customers, seasonal opportunities, service requirements, and preferred launch timeline.',
  },
  {
    step: '02',
    title: 'Strategic Planning',
    desc: 'I organize your website navigation, service categories, promotional content, and booking requirements.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I develop a visual direction that highlights your business identity, photography, and customer experiences.',
  },
  {
    step: '04',
    title: 'WordPress Development',
    desc: 'I build responsive pages, configure seasonal functionality, and integrate reservation, marketing, and payment platforms.',
  },
  {
    step: '05',
    title: 'Testing & Launch',
    desc: 'I review website performance, mobile usability, booking processes, and essential functionality before launching your website.',
  },
];

const NEW_HAMPSHIRE_CITIES = [
  'Manchester',
  'Nashua',
  'Concord',
  'Portsmouth',
  'Dover',
  'Rochester',
  'Keene',
  'Lebanon',
  'Laconia',
  'Salem',
  'Hanover',
  'North Conway',
];

const FAQS = [
  {
    q: '01. How much does WordPress website development cost in New Hampshire?',
    a: "The cost depends on your website's design complexity, number of pages, seasonal functionality, and custom integrations. I provide a personalized estimate based on your business requirements.",
  },
  {
    q: '02. How can I hire a freelance WordPress developer for my New Hampshire business?',
    a: "Share your project goals, existing website details, and preferred launch date. I'll review your requirements and prepare a proposal outlining the development scope, deliverables, and estimated costs.",
  },
  {
    q: '03. Can you build a website for a ski resort or equipment rental business?',
    a: 'Yes. I develop websites featuring rental catalogs, seasonal pricing, equipment availability, reservation integrations, and activity information.',
  },
  {
    q: '04. Do you create websites for home improvement and landscaping companies?',
    a: 'Yes. I build contractor websites with project galleries, service area pages, customer testimonials, seasonal promotions, and estimate request functionality.',
  },
  {
    q: '05. Can you develop an affordable website for a small seasonal business?',
    a: 'Yes. I can prioritize essential website features and create flexible layouts that allow you to promote different services throughout the year without additional redesigns.',
  },
  {
    q: '06. Can I hire you as a WooCommerce developer for my New Hampshire business?',
    a: 'Yes. I provide WooCommerce website design and development, including product variations, seasonal collections, payment integrations, shipping options, and checkout customization.',
  },
  {
    q: '07. Can you redesign my website before my busiest season?',
    a: 'I can plan your website redesign around your preferred launch date, allowing time for content preparation, development, testing, and final adjustments before peak demand.',
  },
  {
    q: '08. Do you provide custom WordPress theme and plugin development?',
    a: 'Yes. I develop custom themes and plugins for specialized layouts, rental management, seasonal availability, pricing tools, and third-party integrations.',
  },
  {
    q: '09. Can you improve website speed and repair a hacked WordPress site?',
    a: "Yes. I offer WordPress speed optimization, malware removal, compromised website recovery, and security improvements based on your website's technical condition.",
  },
  {
    q: '10. Do you provide WordPress migration and ongoing maintenance services?',
    a: 'Yes. I handle hosting migrations, domain transfers, regular software updates, scheduled backups, performance monitoring, and ongoing technical support.',
  },
];

export default function NewHampshireWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.nh-anim', {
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
            className="nh-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">New Hampshire</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="nh-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPMENT • NEW HAMPSHIRE
              </div>

              <h1 className="nh-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Website Development for{' '}
                <span className="text-volt-light dark:text-volt">New Hampshire Businesses</span>
              </h1>

              <p className="nh-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                I build responsive, SEO-friendly WordPress websites that help New Hampshire
                businesses attract local customers, capture seasonal demand, and generate more
                inquiries, reservations, and online sales.
              </p>

              <div className="nh-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 nh-anim">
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
                        CMS Developer &amp; Digital Marketing Specialist
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                    <span className="w-1.5 h-1.5 rounded-full bg-volt-light dark:bg-volt" />
                    Worldwide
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
                      Available Worldwide
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/50 dark:text-white/50 mb-3">
                    CORE CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'WordPress',
                      'WooCommerce',
                      'Custom Themes',
                      'Speed Optimization',
                      'Technical SEO',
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
          <div className="lg:col-span-5 nh-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Helping Your Business Stay Visible All Year Round.
            </h2>
          </div>

          <div className="lg:col-span-7 nh-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                I&apos;m Md Toufik Hasan, a CMS Developer and Digital Marketing Specialist helping
                businesses create a consistent online presence through custom WordPress
                development.
              </p>
              <p>
                From home improvement companies in Manchester to independent retailers in Portsmouth
                and mountain accommodations in North Conway, I develop websites that reflect your
                expertise and respond to changing customer needs throughout the year.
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
          <div className="nh-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MY EXPERTISE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                WordPress Development Services for New Hampshire Businesses
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Whether you&apos;re promoting seasonal experiences, managing service appointments,
                or selling specialty products, I provide WordPress solutions designed around your
                business operations.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Project ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`nh-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
                    {srv.num}. {srv.title}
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

      {/* 04 — FEATURED PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="nh-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WORKS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Websites That Support Everyday Business Needs
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Explore how I develop WordPress websites that simplify service discovery, organize
                important information, and make customer interactions more convenient.
              </p>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.num}
                overlayClass="bg-volt/15"
                onClick={() => navigate('works')}
                className="nh-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-paper-alt dark:bg-charcoal-ink">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                    {proj.industry}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold mb-2 group-hover:text-volt-light dark:group-hover:text-volt transition-colors">
                    {proj.num}. {proj.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/70 dark:text-white/70 leading-relaxed mb-4">
                    {proj.desc}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-charcoal/10 dark:border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-paper-alt dark:bg-white/5 text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal/75 dark:text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                      View Project ↗
                    </span>
                  </div>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — WHY CHOOSE ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="nh-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Built for Changing Seasons and Growing Businesses.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I combine technical development and digital marketing expertise to create WordPress
              websites that remain relevant as customer interests and business priorities change.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="nh-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">
                  {item.num}. {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 nh-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SUPPORTING LOCAL BUSINESSES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable WordPress Websites for New Hampshire Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>
                A ski equipment rental company preparing for winter and a landscaping business
                attracting spring customers have different priorities depending on the season.
              </p>
              <p>
                I develop affordable WordPress websites that help New Hampshire small businesses
                promote timely services, manage changing customer demand, and create opportunities
                throughout the year.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get a Custom Quote ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 nh-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-4">
              SOLUTIONS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SMALL_BIZ_SOLUTIONS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl px-4 py-3.5 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs sm:text-sm font-semibold"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="nh-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              HOW I WORK
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              A Website Plan That Fits Your Business Calendar.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              I organize each development project around your business priorities, important launch
              dates, and the features your customers need most.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-10 right-10 h-px bg-charcoal/15 dark:bg-white/15"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {PROCESS_STEPS.map((st) => (
                <CircleBox
                  key={st.step}
                  overlayClass="bg-volt/15"
                  className="nh-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-paper-alt dark:bg-charcoal border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-[11px] font-extrabold text-volt-light dark:text-volt mb-3.5 group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                    {st.step}
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold mb-2">
                    {st.step} — {st.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-charcoal/65 dark:text-white/65">
                    {st.desc}
                  </p>
                </CircleBox>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 08 — SERVICE LOCATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="nh-anim flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                AREAS I SERVE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Serving Businesses Across New Hampshire
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Based in Bangladesh, I provide remote WordPress website design and development
                services throughout New Hampshire, supporting independent professionals, seasonal
                businesses, and established companies.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Let&apos;s Connect ↗
            </CircleButton>
          </div>

          <div className="nh-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {NEW_HAMPSHIRE_CITIES.map((city) => (
              <div
                key={city}
                className="rounded-xl px-4 py-3 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 text-xs sm:text-sm font-bold text-center hover:border-volt-light dark:hover:border-volt transition-colors"
              >
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="nh-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Questions About Your New Hampshire Website Project?
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`nh-anim rounded-2xl border transition-colors ${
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

      {/* 10 — FINAL CTA (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="nh-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Get Your Website Ready for Your Next Busy Season.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            Whether you&apos;re preparing for seasonal visitors, launching new services, or
            expanding your online store, let&apos;s build a WordPress website that keeps your
            business ready for new opportunities.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Start a Project ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-charcoal-ink text-white"
              className="px-8 py-3.5 rounded-full border border-charcoal-ink/40 text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Work ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
