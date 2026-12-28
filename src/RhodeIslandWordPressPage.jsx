import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'WordPress Website Design',
    desc: 'Custom websites combining elegant layouts, engaging photography, and responsive navigation to showcase your brand and customer experience.',
    featured: true,
  },
  {
    num: '02',
    title: 'WooCommerce Website Design',
    desc: 'Beautiful online storefronts featuring curated collections, customizable products, flexible shipping options, and convenient checkout experiences.',
  },
  {
    num: '03',
    title: 'WordPress Website Redesign',
    desc: 'Refresh your existing website with contemporary visuals, improved mobile usability, and clearer pathways from browsing to booking or purchasing.',
  },
  {
    num: '04',
    title: 'Custom WordPress Theme Development',
    desc: 'Distinctive WordPress themes with customizable galleries, dynamic product templates, and reusable content sections tailored to your brand.',
  },
  {
    num: '05',
    title: 'Custom WordPress Plugin Development',
    desc: 'Extend your website with venue availability calendars, product personalization tools, booking integrations, and specialized inquiry features.',
  },
  {
    num: '06',
    title: 'WordPress Speed Optimization',
    desc: 'Improve loading performance for photography-rich websites through image compression, efficient caching, script optimization, and Core Web Vitals improvements.',
  },
  {
    num: '07',
    title: 'WordPress Migration Services',
    desc: 'Transfer your website, product collections, reservation information, and media galleries to a new hosting environment with backups and careful verification.',
  },
  {
    num: '08',
    title: 'WordPress Maintenance Services',
    desc: 'Keep your website ready for seasonal campaigns and busy periods with regular updates, performance monitoring, backups, and technical assistance.',
  },
  {
    num: '09',
    title: 'Malware Removal & Hacked Site Repair',
    desc: 'Recover compromised WordPress websites, remove malicious files, restore affected functionality, and address underlying security weaknesses.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Landmark Homecare',
    industry: 'Healthcare & Home Care',
    desc: 'A welcoming healthcare website presenting personalized care options, client testimonials, and convenient consultation scheduling.',
    tags: ['WordPress', 'Healthcare', 'Appointment Booking'],
    image: '/assets/landmark-homecare.jpg',
  },
  {
    num: '02',
    name: 'Car Express Transport',
    industry: 'Transportation & Logistics',
    desc: 'An interactive vehicle shipping platform helping customers explore transportation services and calculate estimated shipping costs.',
    tags: ['WordPress', 'Transportation', 'Custom Calculator'],
    image: '/assets/car-express-transport.jpg',
  },
  {
    num: '03',
    name: 'Evolutionary Catalyst',
    industry: 'Nonprofit & Community',
    desc: 'A community-focused website organizing educational materials, advocacy initiatives, and resources through an accessible digital experience.',
    tags: ['WordPress', 'Community', 'Content Management'],
    image: '/assets/evolutionary-catalyst.jpg',
  },
  {
    num: '04',
    name: 'First Choice Tax Pros',
    industry: 'Finance & Tax Advisory',
    desc: 'A professional service website connecting clients with tax specialists through informative content, customer reviews, and appointment scheduling.',
    tags: ['WordPress', 'Financial Services', 'Booking Integration'],
    image: '/assets/first-choice-tax-pros.jpg',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Distinctive Visual Identity',
    desc: "Custom layouts and carefully selected typography that reflect your brand's personality, craftsmanship, and professional standards.",
  },
  {
    num: '02',
    title: 'Local Search Visibility',
    desc: 'Search-friendly service pages and location-focused content that support discovery by local customers and visiting audiences.',
  },
  {
    num: '03',
    title: 'Immersive Visual Galleries',
    desc: 'Organized photography collections that allow customers to explore your products, properties, venues, and previous work.',
  },
  {
    num: '04',
    title: 'Reservation-Friendly Design',
    desc: 'Clear package information, availability displays, and strategically positioned booking options that simplify customer planning.',
  },
  {
    num: '05',
    title: 'Flexible Content Management',
    desc: 'Update seasonal packages, publish new collections, and manage event announcements through WordPress, Elementor, and ACF Pro.',
  },
  {
    num: '06',
    title: 'Direct Developer Collaboration',
    desc: 'Work directly with me throughout your project and receive continued support with website improvements and technical requirements.',
  },
];

const SMALL_BIZ_SOLUTIONS = [
  'Boutique Hotel & Vacation Rental Websites',
  'Wedding Venue & Event Planning Websites',
  'Marine & Boat Charter Websites',
  'Jewelry & Handcrafted Product Stores',
  'Restaurant & Coastal Dining Websites',
  'Independent Retail & E-commerce Stores',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand Discovery',
    desc: 'We explore your business story, customer preferences, competitive advantages, and website objectives.',
  },
  {
    step: '02',
    title: 'Experience Planning',
    desc: 'I organize your collections, services, photography, reservation options, and customer navigation pathways.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I create a polished visual interface that highlights your distinctive offerings and communicates your brand identity.',
  },
  {
    step: '04',
    title: 'Development & Integration',
    desc: 'I develop responsive WordPress pages and integrate booking platforms, e-commerce features, and essential marketing tools.',
  },
  {
    step: '05',
    title: 'Testing & Launch',
    desc: 'I review image quality, mobile performance, checkout functionality, and reservation processes before publishing your website.',
  },
];

const RHODE_ISLAND_CITIES = [
  'Providence',
  'Warwick',
  'Cranston',
  'Pawtucket',
  'Newport',
  'East Providence',
  'Woonsocket',
  'Bristol',
  'Westerly',
  'North Kingstown',
  'South Kingstown',
  'Narragansett',
];

const FAQS = [
  {
    q: '01. How much does WordPress website development cost in Rhode Island?',
    a: "Pricing depends on your website's design, number of pages, booking functionality, e-commerce requirements, and integrations. I provide a personalized estimate based on your project goals and budget.",
  },
  {
    q: '02. How can I hire a freelance WordPress developer for my Rhode Island business?',
    a: "Share your business information, project requirements, and preferred launch date. I'll review your needs and prepare a proposal outlining the development scope, deliverables, and estimated costs.",
  },
  {
    q: '03. Can you build a website for a wedding venue or event planning business?',
    a: 'Yes. I develop venue websites featuring event galleries, package comparisons, availability calendars, downloadable brochures, and reservation inquiry options.',
  },
  {
    q: '04. Do you create websites for marine and boating businesses?',
    a: 'Yes. I build websites for boat charter companies, marinas, and marine service providers with fleet listings, excursion packages, service information, and booking integrations.',
  },
  {
    q: '05. Can you develop an affordable website for an independent business?',
    a: 'Yes. I can prioritize essential pages, visual galleries, and customer inquiry features to create a professional WordPress website within your available budget.',
  },
  {
    q: '06. Can I hire you as a WooCommerce developer for a jewelry store?',
    a: 'Yes. I provide WooCommerce website design and development with product variations, material selections, personalization options, detailed galleries, and payment integrations.',
  },
  {
    q: '07. Can you redesign my website while preserving its existing brand identity?',
    a: 'Yes. I can retain your established photography, typography, brand colors, and important content while improving navigation, usability, and website performance.',
  },
  {
    q: '08. Do you offer custom WordPress theme and plugin development?',
    a: 'Yes. I develop custom themes and plugins for specialized layouts, booking functionality, product customization, interactive galleries, and third-party integrations.',
  },
  {
    q: '09. Can you improve website speed and repair a hacked WordPress website?',
    a: "Yes. I provide WordPress speed optimization, malware removal, compromised website recovery, and security improvements based on your website's technical condition.",
  },
  {
    q: '10. Do you provide WordPress migration and ongoing maintenance services?',
    a: 'Yes. I handle hosting transfers, website migrations, scheduled backups, software updates, performance monitoring, and ongoing technical support.',
  },
];

export default function RhodeIslandWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ri-anim', {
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
            className="ri-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Rhode Island</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ri-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPMENT • RHODE ISLAND
              </div>

              <h1 className="ri-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Website Development for{' '}
                <span className="text-volt-light dark:text-volt">Rhode Island Businesses</span>
              </h1>

              <p className="ri-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                I build visually engaging, SEO-friendly WordPress websites that help Rhode Island
                businesses attract visitors, showcase their craftsmanship, and generate more
                reservations, inquiries, and online sales.
              </p>

              <div className="ri-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 ri-anim">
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
          <div className="lg:col-span-5 ri-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Turn Local Character Into a Lasting Online Impression.
            </h2>
          </div>

          <div className="lg:col-span-7 ri-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                I&apos;m Md Toufik Hasan, a CMS Developer and Digital Marketing Specialist helping
                independent businesses and established brands communicate their identity through
                custom WordPress development.
              </p>
              <p>
                From boutique hotels in Newport to jewelry brands in Providence and marine service
                providers in Warwick, I create websites that highlight your distinctive offerings
                and make it easier for customers to choose your business.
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
          <div className="ri-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MY EXPERTISE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                WordPress Development Services for Rhode Island Businesses
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Whether you&apos;re accepting reservations, showcasing creative collections, or
                promoting specialized services, I provide WordPress solutions tailored to your
                customers and business priorities.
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
                className={`ri-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
          <div className="ri-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WORKS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Creating Memorable Experiences Through WordPress
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Explore how I combine thoughtful design and practical functionality to help
                businesses introduce their services and simplify customer interactions.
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
                className="ri-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="ri-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Designed to Reflect the Details That Make You Different.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I combine creative website design, WordPress development, and digital marketing to
              help businesses communicate their personality while making customer interactions
              effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ri-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="lg:col-span-6 ri-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SUPPORTING INDEPENDENT BUSINESSES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable WordPress Websites for Rhode Island Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>
                A couple searching for a coastal wedding venue, a traveler comparing boutique
                accommodations, and a customer exploring handcrafted jewelry all rely on detailed
                information and engaging visuals.
              </p>
              <p>
                I develop affordable WordPress websites that help Rhode Island small businesses
                showcase their offerings, build customer confidence, and encourage reservations and
                purchases.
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

          <div className="lg:col-span-6 ri-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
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
          <div className="ri-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              HOW I WORK
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Your Brand&apos;s Personality to a Complete Website.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              A collaborative development process that brings together your visual identity,
              customer expectations, and everyday business requirements.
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
                  className="ri-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="ri-anim flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                AREAS I SERVE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Serving Businesses Throughout Rhode Island
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Based in Bangladesh, I provide remote WordPress website design and development
                services across Rhode Island, supporting coastal businesses, creative
                professionals, hospitality brands, and independent retailers.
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

          <div className="ri-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {RHODE_ISLAND_CITIES.map((city) => (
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
        <div className="ri-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Questions About Your Rhode Island Website Project?
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ri-anim rounded-2xl border transition-colors ${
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
        <div className="ri-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Give Customers a Preview of What Makes You Special.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            Whether you&apos;re welcoming guests, showcasing handcrafted collections, or
            promoting unforgettable experiences, let&apos;s build a WordPress website that captures
            the character of your Rhode Island business.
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
