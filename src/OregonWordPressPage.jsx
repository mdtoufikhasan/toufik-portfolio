import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'WordPress Website Design',
    desc: 'Custom websites combining expressive typography, authentic photography, and intuitive layouts that communicate your brand personality and values.',
    featured: true,
  },
  {
    num: '02',
    title: 'WooCommerce Website Design',
    desc: 'Customer-friendly online stores featuring curated collections, subscription products, flexible purchasing options, and streamlined checkout experiences.',
  },
  {
    num: '03',
    title: 'WordPress Website Redesign',
    desc: 'Refresh your existing website with a stronger visual identity, improved product storytelling, and a more intuitive customer journey.',
  },
  {
    num: '04',
    title: 'Custom WordPress Theme Development',
    desc: 'Distinctive WordPress themes with flexible product templates, editorial layouts, and reusable components tailored to your brand guidelines.',
  },
  {
    num: '05',
    title: 'Custom WordPress Plugin Development',
    desc: 'Extend your website with subscription features, product customization tools, store locators, and integrations with external business platforms.',
  },
  {
    num: '06',
    title: 'WordPress Speed Optimization',
    desc: 'Improve page loading speed and Core Web Vitals through optimized photography, efficient caching, lightweight resources, and database improvements.',
  },
  {
    num: '07',
    title: 'WordPress Migration Services',
    desc: 'Transfer your website, product collections, customer accounts, and blog content to a new hosting environment with backups and careful verification.',
  },
  {
    num: '08',
    title: 'WordPress Maintenance Services',
    desc: 'Keep your website performing consistently with scheduled updates, security monitoring, regular backups, and ongoing technical assistance.',
  },
  {
    num: '09',
    title: 'Malware Removal & Hacked Site Repair',
    desc: 'Recover compromised WordPress websites, remove malicious code, restore essential functionality, and address security weaknesses to reduce future risks.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Pinnacle Impact',
    industry: 'ESG & Sustainability',
    desc: 'A corporate advisory website communicating sustainability strategies, environmental initiatives, and climate finance expertise through structured content.',
    tags: ['WordPress', 'Sustainability', 'Corporate Design'],
    image: '/assets/pinnacle-impact.jpg',
  },
  {
    num: '02',
    name: 'Evolutionary Catalyst',
    industry: 'Nonprofit & Community',
    desc: 'A community-focused website connecting visitors with educational resources, advocacy initiatives, and opportunities for meaningful participation.',
    tags: ['WordPress', 'Community', 'Content Management'],
    image: '/assets/evolutionary-catalyst.jpg',
  },
  {
    num: '03',
    name: 'Landmark Homecare',
    industry: 'Healthcare & Home Care',
    desc: 'A welcoming healthcare website presenting personalized care services, client testimonials, and convenient consultation scheduling.',
    tags: ['WordPress', 'Healthcare', 'Appointment Booking'],
    image: '/assets/landmark-homecare.jpg',
  },
  {
    num: '04',
    name: 'Car Express Transport',
    industry: 'Transportation & Logistics',
    desc: 'A transportation platform simplifying vehicle shipping inquiries through an interactive cost calculator and organized service information.',
    tags: ['WordPress', 'Custom Functionality', 'Logistics'],
    image: '/assets/car-express-transport.jpg',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Authentic Brand Presentation',
    desc: 'Custom layouts that highlight your production process, sourcing practices, craftsmanship, and the people behind your brand.',
  },
  {
    num: '02',
    title: 'Search-Friendly Development',
    desc: 'Organized content, technical SEO foundations, and strategic internal linking that help customers discover your products and services.',
  },
  {
    num: '03',
    title: 'Product Storytelling',
    desc: 'Engaging product pages that communicate materials, origins, benefits, and the details customers consider before purchasing.',
  },
  {
    num: '04',
    title: 'Lightweight Website Performance',
    desc: 'Efficient code and optimized visual assets that deliver a faster browsing experience across different devices.',
  },
  {
    num: '05',
    title: 'Flexible Content Management',
    desc: 'Publish brand stories, introduce new collections, and manage seasonal promotions through WordPress, Elementor, and ACF Pro.',
  },
  {
    num: '06',
    title: 'Direct Creative Collaboration',
    desc: 'Work directly with me to refine design ideas, review functionality, and develop a website that feels consistent with your brand.',
  },
];

const SMALL_BIZ_SOLUTIONS = [
  'Specialty Coffee & Subscription Stores',
  'Outdoor Adventure & Recreation Websites',
  'Organic Farm & Local Producer Websites',
  'Sustainable Fashion & Lifestyle Stores',
  'Handcrafted Furniture & Artisan Websites',
  'Vacation Rental & Tourism Websites',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand Discovery',
    desc: 'We explore your business story, customer preferences, creative direction, and website objectives.',
  },
  {
    step: '02',
    title: 'Content Strategy',
    desc: 'I organize your product collections, brand information, service pages, and customer purchasing journeys.',
  },
  {
    step: '03',
    title: 'Visual Design',
    desc: 'I create a distinctive interface that highlights your photography, craftsmanship, and unique selling points.',
  },
  {
    step: '04',
    title: 'Development & Integration',
    desc: 'I develop responsive WordPress pages and integrate e-commerce functionality, subscription tools, and essential marketing platforms.',
  },
  {
    step: '05',
    title: 'Testing & Launch',
    desc: 'I review website speed, mobile usability, product navigation, and checkout functionality before launching your website.',
  },
];

const OREGON_CITIES = [
  'Portland',
  'Eugene',
  'Salem',
  'Gresham',
  'Hillsboro',
  'Bend',
  'Beaverton',
  'Medford',
  'Corvallis',
  'Springfield',
  'Albany',
  'Lake Oswego',
];

const FAQS = [
  {
    q: '01. How much does WordPress website development cost in Oregon?',
    a: "Pricing depends on your website's size, creative requirements, e-commerce functionality, and integrations. I provide a personalized estimate based on your business goals and available budget.",
  },
  {
    q: '02. How can I hire a freelance WordPress developer for my Oregon business?',
    a: "Share your project objectives, creative ideas, existing website details, and preferred timeline. I'll review your requirements and prepare a proposal outlining the development scope and estimated costs.",
  },
  {
    q: '03. Can you build a website for a specialty coffee or subscription business?',
    a: 'Yes. I develop WooCommerce websites with recurring subscriptions, customizable product selections, delivery schedules, and customer account management using compatible integrations.',
  },
  {
    q: '04. Do you create websites for outdoor recreation businesses?',
    a: 'Yes. I build websites for adventure guides, equipment rental companies, and tour operators featuring activity packages, availability calendars, galleries, and booking integrations.',
  },
  {
    q: '05. Can you develop an affordable website for an independent brand?',
    a: 'Yes. I can prioritize your essential brand pages, product collections, and customer interactions to develop a professional website within your available budget.',
  },
  {
    q: '06. Can I hire you as a WooCommerce developer for my Oregon business?',
    a: 'Yes. I provide WooCommerce website design and development with custom product options, inventory management, payment integrations, shipping configurations, and checkout optimization.',
  },
  {
    q: '07. Can you redesign my existing website while preserving my brand identity?',
    a: 'Yes. I can retain your established visual identity, photography, product information, and important content while improving navigation, responsiveness, and overall usability.',
  },
  {
    q: '08. Do you offer custom WordPress theme and plugin development?',
    a: 'Yes. I develop custom themes and plugins for specialized layouts, product customization, subscription functionality, store locators, and external software integrations.',
  },
  {
    q: '09. Can you improve website speed and repair a hacked WordPress website?',
    a: "Yes. I provide WordPress speed optimization, malware removal, compromised website recovery, and security improvements based on your website's technical condition.",
  },
  {
    q: '10. Do you provide WordPress migration and ongoing maintenance services?',
    a: 'Yes. I handle hosting transfers, website migrations, scheduled backups, software updates, performance monitoring, and continued technical assistance.',
  },
];

export default function OregonWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.or-anim', {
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
            className="or-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Oregon</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="or-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS DEVELOPMENT • OREGON
              </div>

              <h1 className="or-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                WordPress Website Development for{' '}
                <span className="text-volt-light dark:text-volt">Oregon Businesses</span>
              </h1>

              <p className="or-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                I build fast, SEO-friendly WordPress websites that help Oregon businesses express
                their brand identity, connect with conscious customers, and grow through online
                sales and meaningful interactions.
              </p>

              <div className="or-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 or-anim">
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
          <div className="lg:col-span-5 or-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Your Brand Has a Story Worth Sharing.
            </h2>
          </div>

          <div className="lg:col-span-7 or-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                I&apos;m Md Toufik Hasan, a CMS Developer and Digital Marketing Specialist helping
                independent brands and growing businesses communicate their values through custom
                WordPress websites.
              </p>
              <p>
                From specialty coffee roasters in Portland to outdoor adventure companies in Bend
                and local producers in Eugene, I develop websites that highlight your
                craftsmanship, introduce your products, and connect customers with the people behind
                your business.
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
          <div className="or-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MY EXPERTISE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                WordPress Development Services for Oregon Businesses
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Whether you&apos;re launching an independent brand, selling handcrafted products,
                or promoting outdoor experiences, I provide WordPress solutions tailored to your
                audience and business goals.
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
                className={`or-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
          <div className="or-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WORKS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Thoughtful Websites for Purpose-Driven Businesses
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Explore how I combine custom WordPress development and visual communication to help
                organizations share their expertise, values, and services online.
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
                className="or-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="or-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Thoughtful Design. Practical Functionality.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I combine WordPress development, digital marketing, and user experience design to
              create websites that reflect your business values and support customer relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="or-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="lg:col-span-6 or-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SUPPORTING INDEPENDENT BRANDS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable WordPress Websites for Oregon Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>
                A coffee roaster introducing a subscription service, a local artisan selling
                handmade goods, and an outdoor guide accepting reservations each need a different
                way to connect with customers.
              </p>
              <p>
                I develop affordable WordPress websites that help Oregon small businesses
                communicate their individuality, simplify online transactions, and build lasting
                customer relationships.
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

          <div className="lg:col-span-6 or-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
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
          <div className="or-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              HOW I WORK
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Brand Inspiration to a Complete Website.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              A collaborative development process that brings your visual identity, product
              experience, and business functionality together.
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
                  className="or-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="or-anim flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                AREAS I SERVE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Serving Businesses Across Oregon
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Based in Bangladesh, I provide remote WordPress website design and development
                services throughout Oregon, supporting independent creators, local businesses, and
                growing e-commerce brands.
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

          <div className="or-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {OREGON_CITIES.map((city) => (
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
        <div className="or-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Questions About Your Oregon WordPress Project?
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`or-anim rounded-2xl border transition-colors ${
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
        <div className="or-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Let&apos;s Build a Website That Feels Like Your Brand.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            Whether you&apos;re introducing a new collection, sharing your craftsmanship, or
            expanding your online store, let&apos;s create a WordPress website that brings your
            business closer to its customers.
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
