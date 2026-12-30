import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a memorable shopping experience with custom layouts, engaging product displays and navigation that reflects your brand identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your online business with professionally configured products, collections, payment methods, shipping options and essential store settings.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Transform your existing Shopify theme with personalized layouts, custom sections, typography and interactive storefront elements.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: "Extend your store's functionality with reusable Liquid sections, dynamic product information and custom theme features.",
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Give your existing store a refreshed appearance while improving navigation, product discovery and the mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your products, collections, supported customer records and essential website content to Shopify with a carefully planned migration process.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront performance through image compression, theme code improvements, script reviews and efficient resource loading.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect your online store with shipping solutions, email marketing platforms, customer reviews and inventory management applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Optimize product pages, collection structures, metadata, internal links and technical elements to support organic search visibility.',
  },
  {
    num: '10',
    title: 'Shopify Maintenance Services',
    desc: 'Keep your store updated with ongoing technical assistance, theme adjustments, functionality testing and performance monitoring.',
  },
];

const SHIPPING_SOLUTIONS = [
  {
    num: '01',
    title: 'Shipping Zones & Rates',
    desc: 'Organize delivery regions and configure shipping rates based on supported destinations and business requirements.',
  },
  {
    num: '02',
    title: 'Weight-Based Shipping',
    desc: 'Set appropriate shipping conditions for products with different weights, packaging needs and handling requirements.',
  },
  {
    num: '03',
    title: 'Local Pickup Options',
    desc: 'Allow eligible customers to collect their online orders from your physical store or designated pickup location.',
  },
  {
    num: '04',
    title: 'Carrier Integration',
    desc: 'Connect compatible shipping carriers and applications to display available delivery options and calculated rates where supported.',
  },
  {
    num: '05',
    title: 'Product-Specific Shipping',
    desc: 'Create separate shipping profiles for oversized, fragile or temperature-sensitive products.',
  },
  {
    num: '06',
    title: 'Delivery Information',
    desc: 'Display shipping policies, processing times and delivery restrictions where customers can easily find them.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Outdoor & Adventure Equipment',
    desc: 'Help customers compare equipment specifications, explore compatible accessories and choose products for their next adventure.',
  },
  {
    num: '02',
    title: 'Seafood & Specialty Foods',
    desc: 'Present product varieties, packaging options, storage instructions and available delivery methods clearly.',
  },
  {
    num: '03',
    title: 'Handmade & Artisan Products',
    desc: 'Showcase craftsmanship through detailed photography, product stories and personalized ordering options.',
  },
  {
    num: '04',
    title: 'Clothing & Winter Apparel',
    desc: 'Make shopping easier with size guides, color selections, seasonal collections and material information.',
  },
  {
    num: '05',
    title: 'Tourism & Souvenir Shops',
    desc: 'Give visitors an opportunity to purchase their favorite local products online, even after returning home.',
  },
  {
    num: '06',
    title: 'Health & Natural Products',
    desc: 'Build informative product pages featuring ingredients, usage guidance, product variations and subscription options.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Apparel',
    desc: 'A fashion-focused Shopify storefront featuring elegant layouts, editorial photography and easy-to-explore collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'The Velvet Embrace',
    industry: 'Gifts & Subscriptions',
    desc: 'A premium gifting website combining seasonal collections, subscription options and refined product presentation.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home & Lifestyle',
    desc: 'A lifestyle storefront showcasing candles, room sprays and body oils through a consistent visual experience.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'Alexander Marie Parfums',
    industry: 'Fragrance & Luxury',
    desc: 'A sophisticated fragrance store designed around product discovery, luxury branding and fragrance collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Improve Product Discovery',
    desc: 'Help visitors locate suitable products through organized collections, relevant filters and intuitive search features.',
  },
  {
    num: '02',
    title: 'Build Purchasing Confidence',
    desc: 'Present detailed product descriptions, authentic reviews, clear pricing and accessible return policies.',
  },
  {
    num: '03',
    title: 'Simplify Mobile Shopping',
    desc: 'Create responsive layouts with readable content, accessible product options and convenient purchase buttons.',
  },
  {
    num: '04',
    title: 'Reduce Cart Abandonment',
    desc: 'Identify unnecessary shopping steps, unclear delivery conditions and usability issues that may prevent purchases.',
  },
  {
    num: '05',
    title: 'Encourage Repeat Purchases',
    desc: 'Introduce relevant product recommendations, convenient reordering options and customer retention tools.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professionally Designed Homepage',
  'Mobile-Friendly Store Layout',
  'Product and Collection Management',
  'Secure Payment Configuration',
  'Shipping and Local Pickup Setup',
  'Product Reviews Integration',
  'Essential On-Page SEO',
  'Social Media Integration',
  'Store Management Training',
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Focused Development',
    desc: 'I take time to understand your products, target customers and operational requirements before recommending solutions.',
  },
  {
    num: '02',
    title: 'Personalized Store Design',
    desc: 'Your storefront is customized around your brand, product catalog and customer expectations.',
  },
  {
    num: '03',
    title: 'Clean & Maintainable Code',
    desc: 'I develop organized theme components that make future improvements and everyday updates easier.',
  },
  {
    num: '04',
    title: 'Transparent Project Planning',
    desc: 'You receive a clear understanding of project requirements, deliverables, timelines and estimated costs.',
  },
  {
    num: '05',
    title: 'Easy Store Management',
    desc: 'I create editable storefront sections so you can manage routine content changes independently.',
  },
  {
    num: '06',
    title: 'Reliable Technical Support',
    desc: 'Get assistance with website improvements, troubleshooting and additional Shopify functionality as your business evolves.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Consultation',
    desc: 'We discuss your business model, product range, shipping requirements and online selling goals.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I prepare the website structure, collection hierarchy, essential features and customer shopping journey.',
  },
  {
    step: '03',
    title: 'Storefront Design',
    desc: 'I develop a visual direction that complements your brand and highlights your most important products.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure store settings, integrate applications and implement the required functionality.',
  },
  {
    step: '05',
    title: 'Testing & Optimization',
    desc: 'I test product variations, shipping conditions, mobile responsiveness, payment workflows and overall usability.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'After approval, your Shopify store goes live with management guidance and agreed post-launch assistance.',
  },
];

const ALASKA_CITIES = [
  'Anchorage',
  'Fairbanks',
  'Juneau',
  'Wasilla',
  'Sitka',
  'Ketchikan',
  'Kenai',
  'Kodiak',
  'Palmer',
  'Homer',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Alaska?',
    a: 'Development costs depend on your product catalog, design preferences, custom functionality and shipping requirements. I provide a personalized estimate based on your project scope.',
  },
  {
    q: '02. Can I hire a freelance Shopify developer for my Alaska business?',
    a: 'Yes. I provide remote Shopify development services to Alaska businesses, helping with new store creation, existing store improvements and ongoing technical support.',
  },
  {
    q: '03. Can you configure Shopify shipping for remote Alaska locations?',
    a: 'Yes. I can help configure shipping zones, delivery restrictions, product-specific shipping profiles and compatible carrier integrations based on your fulfillment capabilities.',
  },
  {
    q: '04. Can you customize my existing Shopify theme?',
    a: 'Yes. I can modify your homepage, product templates, collection pages, navigation and other storefront elements using Shopify Liquid and custom theme development.',
  },
  {
    q: '05. Can you migrate my current website to Shopify?',
    a: 'Yes. I provide migration assistance for WooCommerce, Wix and other supported platforms, including product transfers, content organization and URL redirect planning.',
  },
  {
    q: "06. How can you improve my Shopify store's loading speed?",
    a: 'I review theme code, image sizes, installed applications and third-party scripts to identify performance issues and implement suitable improvements.',
  },
  {
    q: '07. Can you help my Shopify store appear on Google?',
    a: 'Yes. I provide Shopify SEO services covering product optimization, collection pages, internal linking, metadata and technical SEO. Search rankings depend on multiple factors and cannot be guaranteed.',
  },
  {
    q: '08. Can Shopify support both local pickup and nationwide delivery?',
    a: 'Yes. Shopify can support multiple fulfillment methods. I can configure eligible pickup locations and shipping options according to your products and delivery coverage.',
  },
  {
    q: '09. Will I be able to update products and manage orders myself?',
    a: 'Yes. I provide guidance on managing products, updating inventory, processing orders and editing essential storefront content.',
  },
  {
    q: '10. Do you offer Shopify support after launching the website?',
    a: 'Yes. Ongoing maintenance and support are available for technical troubleshooting, seasonal updates, new features and performance improvements.',
  },
];

export default function AlaskaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ak-shp-anim', {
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
            className="ak-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Alaska</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ak-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Alaska
              </div>

              <h1 className="ak-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Bring Your Alaska Business Online with{' '}
                <span className="text-volt-light dark:text-volt">Shopify</span>
              </h1>

              <div className="ak-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify stores for Alaska businesses looking to
                  reach more customers, simplify online selling and expand beyond their local
                  markets.
                </p>
                <p>
                  From custom storefront design to advanced shipping configurations, I create
                  eCommerce experiences that make shopping convenient for your customers and store
                  management easier for you.
                </p>
              </div>

              <div className="ak-shp-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Build Your Shopify Store ↗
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
            <div className="lg:col-span-5 ak-shp-anim">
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
                        Freelance Shopify Developer • Serving Alaska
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
                      'Shipping Zones',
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
          <div className="lg:col-span-5 ak-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Freelance Shopify Developer for Alaska Businesses
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Custom Storefront Design',
                'Mobile-First Development',
                'Flexible Shipping Solutions',
                'Conversion-Focused Layouts',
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

          <div className="lg:col-span-7 ak-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer passionate about
                creating beautiful, functional and easy-to-manage online stores.
              </p>
              <p>
                Selling online in Alaska can involve unique challenges, including shipping costs,
                delivery availability and seasonal product demand. I consider these factors when
                planning your Shopify website.
              </p>
              <p>
                Whether you&apos;re selling handcrafted products from Juneau, outdoor equipment in
                Anchorage or specialty goods from Fairbanks, I can help you create a storefront
                that supports your business operations.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discover More About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Alaska
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                From launching your first online store to improving an established eCommerce
                business, I provide Shopify solutions tailored to your needs.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Store Requirements ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`ak-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SHIPPING SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHIPPING SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Smarter Shopify Shipping Setup for Alaska Businesses
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Shipping can influence whether a customer completes an online purchase. Unexpected
                delivery charges or unclear shipping restrictions can create unnecessary frustration.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Alaska merchants configure Shopify shipping options that reflect their
                products, delivery capabilities and fulfillment requirements.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Improve My Shipping Setup ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SHIPPING_SOLUTIONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ak-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 05 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Stores Designed for Alaska&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Every product category requires a different shopping experience. I customize your
              storefront around what your customers need to know before making a purchase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ak-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 06 — FEATURED PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                A selection of eCommerce websites demonstrating my approach to visual design,
                product presentation and customer experience.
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
                className="ak-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 07 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY CONVERSION OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Turn Product Interest Into Confident Purchases
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Customers need more than attractive product photography to make a buying decision.
              They also need answers about availability, suitability, delivery and returns.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              My Shopify conversion optimization approach focuses on making those answers easy to
              find.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ak-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-base font-extrabold mb-2">
                  {item.num}. {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-charcoal/70 dark:text-white/70">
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
          <div className="lg:col-span-6 ak-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Alaska Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>
                A local business can reach customers far beyond its physical location with a
                thoughtfully developed online store.
              </p>
              <p>
                I help small businesses, independent retailers and new eCommerce entrepreneurs
                establish a professional Shopify presence within a practical budget.
              </p>
              <div className="rounded-2xl p-4 bg-white dark:bg-charcoal-card border border-charcoal/10 dark:border-white/10">
                <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt mb-1">
                  Already have a Shopify store?
                </div>
                <p className="text-xs sm:text-sm text-charcoal/75 dark:text-white/75">
                  I can also improve individual sections, resolve technical issues or introduce new
                  functionality without requiring a complete rebuild.
                </p>
              </div>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Request a Custom Quote ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 ak-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-4">
              WHAT YOUR ONLINE STORE CAN INCLUDE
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

      {/* 09 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              A Shopify Developer Who Understands Your Business Goals
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              When you hire me, you work directly with the person responsible for designing and
              developing your online store.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ak-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 10 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Build Your Shopify Store
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              A straightforward development process keeps your project organized from the initial
              discussion to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <CircleBox
                key={st.step}
                overlayClass="bg-volt/15"
                className="ak-shp-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-paper-alt dark:bg-charcoal border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-[11px] font-extrabold text-volt-light dark:text-volt mb-3.5 group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                  {st.step}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold mb-2">
                  Step {st.step} — {st.title}
                </h3>
                <p className="text-xs leading-relaxed text-charcoal/65 dark:text-white/65">
                  {st.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — SERVICE LOCATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ak-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE LOCATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Throughout Alaska
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development and eCommerce support to businesses
              across Alaska, including:
            </p>
            <p className="text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
              Through online consultations, shared development previews and regular communication,
              you can collaborate with me from anywhere in Alaska.
            </p>
          </div>

          <div className="ak-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {ALASKA_CITIES.map((city) => (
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

      {/* 12 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="ak-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Common Questions About Shopify Development in Alaska
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ak-shp-anim rounded-2xl border transition-colors ${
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

      {/* 13 — FINAL CALL TO ACTION (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="ak-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Take Your Alaska Business Beyond Local Boundaries
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers a convenient way to discover your products, explore your brand and
            shop online from wherever they are. Whether you need a brand-new Shopify website, a
            complete store redesign or improvements to your existing eCommerce experience, I&apos;m
            here to help. Let&apos;s build a Shopify store that works for your business today and
            supports your plans for tomorrow.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Start Your Shopify Project ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-charcoal-ink text-white"
              className="px-8 py-3.5 rounded-full border border-charcoal-ink/40 text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View My Portfolio ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
