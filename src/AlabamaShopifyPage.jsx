import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a visually appealing storefront with intuitive navigation, consistent branding and responsive layouts that work across all screen sizes.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Get your products, collections, payment options, shipping settings and essential store pages configured for a smooth launch.',
  },
  {
    num: '03',
    title: 'Custom Shopify Theme Development',
    desc: 'Build custom layouts, reusable sections and unique storefront features using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '04',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing store with improved product presentation, simplified navigation and a more engaging shopping experience.',
  },
  {
    num: '05',
    title: 'Shopify Migration Services',
    desc: 'Move your online store from WooCommerce, Wix or another supported platform to Shopify with careful product mapping and URL redirects.',
  },
  {
    num: '06',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing images, reviewing third-party scripts and removing unnecessary theme resources.',
  },
  {
    num: '07',
    title: 'Shopify App Integration',
    desc: 'Connect your store with product reviews, email marketing, inventory management, subscriptions and other essential business tools.',
  },
  {
    num: '08',
    title: 'Shopify SEO Services',
    desc: 'Improve product titles, collection pages, metadata, internal linking and technical SEO foundations to support organic visibility.',
  },
  {
    num: '09',
    title: 'Shopify Maintenance and Support',
    desc: 'Keep your storefront running smoothly with ongoing troubleshooting, theme improvements, app compatibility checks and content updates.',
  },
];

const BUSINESS_SOLUTIONS = [
  {
    num: '01',
    title: 'Fashion & Apparel',
    desc: 'Showcase new arrivals, color variations, size guides and seasonal collections through an engaging shopping experience.',
  },
  {
    num: '02',
    title: 'Industrial & Equipment Supplies',
    desc: 'Help customers find compatible products using part numbers, technical specifications and organized product filters.',
  },
  {
    num: '03',
    title: 'Beauty & Skincare',
    desc: 'Present ingredients, product benefits, usage instructions and customer reviews in a clear and accessible layout.',
  },
  {
    num: '04',
    title: 'Home & Lifestyle',
    desc: 'Use detailed product photography, dimensions, material options and related products to help customers make informed decisions.',
  },
  {
    num: '05',
    title: 'Food & Specialty Products',
    desc: 'Organize product bundles, delivery information, local pickup options and recurring purchases around your fulfillment process.',
  },
  {
    num: '06',
    title: 'Wholesale & B2B',
    desc: 'Simplify bulk purchasing with quantity options, quote requests and wholesale functionality suited to your Shopify plan.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Apparel',
    desc: 'An elegant fashion storefront featuring editorial layouts, organized collections and intuitive product exploration.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'The Velvet Embrace',
    industry: 'Gifts & Subscriptions',
    desc: 'A premium gifting experience designed around seasonal gift boxes, subscriptions and thoughtful product presentation.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '03',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Editorial',
    desc: 'A contemporary streetwear storefront with bold visuals, collection-focused navigation and product launches.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '04',
    name: 'Alexander Marie Parfums',
    industry: 'Fragrance & Discovery',
    desc: 'A sophisticated fragrance shopping experience featuring individual fragrances and discovery sets.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Product Discovery',
    desc: 'Organized collections, useful filters and intuitive search functionality.',
  },
  {
    num: '02',
    title: 'Product Page Experience',
    desc: 'Clear descriptions, product variations, pricing and prominent purchase buttons.',
  },
  {
    num: '03',
    title: 'Mobile Shopping',
    desc: 'Touch-friendly navigation, responsive images and accessible product information.',
  },
  {
    num: '04',
    title: 'Cart Experience',
    desc: 'Transparent order details, convenient quantity controls and clear delivery information.',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Custom-Built Solutions',
    desc: 'Every store is planned around your specific requirements and brand identity.',
  },
  {
    num: '02',
    title: 'Transparent Pricing',
    desc: 'Receive a clear project scope and cost estimate before development begins.',
  },
  {
    num: '03',
    title: 'Performance-Focused Development',
    desc: 'I prioritize efficient code, optimized assets and responsive storefront functionality.',
  },
  {
    num: '04',
    title: 'SEO-Friendly Approach',
    desc: 'Search visibility is considered throughout the design and development process.',
  },
  {
    num: '05',
    title: 'Direct Communication',
    desc: 'Discuss your requirements and provide feedback directly to the person building your store.',
  },
  {
    num: '06',
    title: 'Post-Launch Support',
    desc: 'Get assistance with store improvements, technical issues and future development needs.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Product and Collection Setup',
  'Mobile-Responsive Layout',
  'Payment and Shipping Configuration',
  'Essential Shopify App Integration',
  'Basic On-Page SEO',
  'Social Media Integration',
  'Store Management Guidance',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We discuss your products, target customers, competitors, design preferences and project requirements.',
  },
  {
    step: '02',
    title: 'Planning',
    desc: 'I organize your website structure, product categories, essential features and customer journey.',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'I create a storefront that reflects your brand and makes shopping convenient across devices.',
  },
  {
    step: '04',
    title: 'Development',
    desc: 'I customize your Shopify theme, configure store functionality and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Testing',
    desc: 'I review responsiveness, product variations, navigation, shopping cart behavior and test orders.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'Your store goes live after approval, followed by a walkthrough and agreed post-launch assistance.',
  },
];

const ALABAMA_CITIES = [
  'Birmingham',
  'Montgomery',
  'Huntsville',
  'Mobile',
  'Tuscaloosa',
  'Hoover',
  'Auburn',
  'Madison',
  'Dothan',
  'Decatur',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Alabama?',
    a: 'The cost depends on your store size, design requirements, product catalog, integrations and custom functionality. I provide a personalized estimate after reviewing your requirements.',
  },
  {
    q: '02. How long does it take to build a Shopify store?',
    a: 'A straightforward store may take a few weeks, while larger catalogs and custom development projects require additional time. I provide an estimated timeline before starting.',
  },
  {
    q: '03. Can I hire you as a freelance Shopify developer for my Alabama business?',
    a: 'Yes. I work remotely with Alabama businesses and offer direct communication, project previews and personalized development support.',
  },
  {
    q: '04. Can you redesign my existing Shopify website?',
    a: "Yes. I can improve your current store's appearance, navigation, mobile experience and product pages while retaining useful existing features.",
  },
  {
    q: '05. Can you migrate my WooCommerce store to Shopify?',
    a: 'Yes. I can assist with product migration, customer data, supported order records and URL redirects after reviewing your existing website.',
  },
  {
    q: '06. Do you provide Shopify SEO and speed optimization?',
    a: 'Yes. I offer product and collection page optimization, technical SEO improvements, image optimization and storefront performance reviews.',
  },
  {
    q: '07. Can you build a Shopify store with advanced product filters?',
    a: 'Yes. I can configure product filters based on attributes such as size, material, model, compatibility and product specifications using suitable Shopify features or apps.',
  },
  {
    q: '08. Will I be able to manage my Shopify store myself?',
    a: 'Yes. I build manageable storefronts and provide guidance on updating products, managing collections, processing orders and editing website content.',
  },
  {
    q: '09. Do you offer ongoing Shopify maintenance services?',
    a: 'Yes. I provide ongoing assistance with technical issues, theme customization, app updates and storefront improvements.',
  },
];

export default function AlabamaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.al-shp-anim', {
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
            className="al-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              href="/shopify-developer"
              onClick={(e) => {
                e.preventDefault();
                navigate('shopify-dir');
              }}
              className="hover:text-volt-light dark:hover:text-volt"
            >
              Shopify Developer
            </a>
            <span>/</span>
            <span className="text-volt-light dark:text-volt">Alabama</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="al-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Alabama
              </div>

              <h1 className="al-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Build a Shopify Store That Makes{' '}
                <span className="text-volt-light dark:text-volt">Shopping Simple</span>
              </h1>

              <div className="al-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I’m Md Toufik Hasan, a freelance Shopify developer helping Alabama businesses
                  launch, redesign and optimize their online stores. I create responsive Shopify
                  websites that make products easy to discover, explore and purchase.
                </p>
                <p>
                  From your first product listing to a fully customized eCommerce experience, I help
                  you build a store that supports your business goals.
                </p>
              </div>

              <div className="al-shp-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Start Your Project ↗
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  View My Portfolio ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 al-shp-anim">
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
                        Freelance Shopify Developer • Serving Alabama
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
                    CORE SHOPIFY STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Shopify Liquid',
                      'Custom Themes',
                      'Store Migrations',
                      'Speed Optimization',
                      'Shopify SEO',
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

      {/* 02 — ABOUT ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 al-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Dedicated Shopify Developer for Alabama Businesses
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Mobile-First Design',
                'Custom Shopify Development',
                'SEO-Friendly Store Structure',
                'Direct Developer Communication',
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 bg-white dark:bg-charcoal-card border border-charcoal/10 dark:border-white/10 text-xs font-bold"
                >
                  <span className="text-volt-light dark:text-volt">✓</span>
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 al-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                A successful online store needs thoughtful design, reliable functionality and a
                clear understanding of customer behavior.
              </p>
              <p>
                I work directly with business owners, entrepreneurs and growing brands to create
                Shopify stores that reflect their identity and simplify the buying experience.
              </p>
              <p>
                Whether you run a clothing boutique in Birmingham, an equipment supply business in
                Huntsville or a specialty shop in Mobile, I can develop a Shopify solution around
                your products and customers.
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

      {/* 03 — SHOPIFY SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Development Services in Alabama
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Everything you need to launch, improve and maintain your online store.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('skills')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`al-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions Built Around Your Business
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Every business sells differently. I organize your Shopify store around how customers
              search, compare and purchase your products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BUSINESS_SOLUTIONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="al-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — FEATURED PORTFOLIO */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED PORTFOLIO
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Projects
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I bring different brand identities to life through custom Shopify
                design and development.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View All Projects ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.num}
                overlayClass="bg-volt/15"
                className="al-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
                    {proj.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/70 dark:text-white/70 leading-relaxed mb-5">
                    {proj.desc}
                  </p>
                  <div className="pt-4 border-t border-charcoal/10 dark:border-white/10">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt hover:underline"
                    >
                      View Project ↗
                    </a>
                  </div>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CONVERSION OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Make Every Shopping Decision Easier
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Getting visitors to your Shopify store is only the beginning. Customers also need
              clear information and a convenient path to purchase.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I review your storefront from a customer&apos;s perspective to identify unnecessary
              steps and improve the shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="al-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <div className="al-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-volt-light/40 dark:border-volt/35 text-sm sm:text-base leading-relaxed text-charcoal/80 dark:text-white/80">
            For example, an Alabama equipment supplier may carry hundreds of similar replacement
            parts. A searchable catalog with compatibility details can help customers identify the
            correct item without browsing multiple collections.
          </div>
        </div>
      </section>

      {/* 07 — WHY CHOOSE ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY CHOOSE ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who takes the time to understand your products,
              customers and business priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="al-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 al-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Alabama Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>Starting an online business doesn&apos;t require every advanced feature on day one.</p>
              <p>
                I help small businesses in Alabama identify the essential features they need to
                begin selling online while keeping future expansion in mind.
              </p>
              <p className="font-semibold text-charcoal dark:text-white">
                Start with a practical storefront and introduce additional functionality as your
                business grows.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get a Project Estimate ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 al-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-4">
              YOUR SHOPIFY STORE CAN INCLUDE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SMALL_BIZ_ITEMS.map((item) => (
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

      {/* 09 — WORKING PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WORKING PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              From Your Business Idea to a Live Shopify Store
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <CircleBox
                key={st.step}
                overlayClass="bg-volt/15"
                className="al-shp-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
      </section>

      {/* 10 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="al-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Alabama
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website design and development services to businesses
              throughout Alabama.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
              Wherever your business operates in Alabama, you can work with me through scheduled
              meetings, shared project previews and regular progress updates.
            </p>
          </div>

          <div className="al-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {ALABAMA_CITIES.map((city) => (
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

      {/* 11 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="al-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Alabama
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`al-shp-anim rounded-2xl border transition-colors ${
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

      {/* 12 — FINAL CALL TO ACTION (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="al-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Build Your Shopify Store in Alabama?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Whether you&apos;re launching a new eCommerce business or improving an existing Shopify
            store, I can help you create a shopping experience that reflects your brand and serves
            your customers. Let&apos;s discuss your business, your products and the features your
            online store needs.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Hire Me as Your Shopify Developer ↗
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
