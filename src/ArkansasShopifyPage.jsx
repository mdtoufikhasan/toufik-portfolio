import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a professional storefront with consistent branding, intuitive navigation and responsive layouts that help customers explore your products effortlessly.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Get your online store ready for launch with product organization, collection setup, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Customize your existing theme with personalized headers, promotional banners, advanced menus, product sections and interactive design elements.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Extend your storefront functionality with custom Liquid code, dynamic product information, reusable sections and personalized shopping features.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Transform an outdated store into a modern shopping destination with improved navigation, product presentation and mobile usability.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your eCommerce website to Shopify with carefully organized product transfers, supported customer data migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve website loading performance through image optimization, theme code improvements and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect inventory management, customer reviews, email marketing, accounting and fulfillment applications with your Shopify store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve search visibility through optimized product descriptions, collection pages, metadata, internal linking and technical SEO improvements.',
  },
];

const WHOLESALE_FEATURES = [
  {
    num: '01',
    title: 'Wholesale Customer Accounts',
    desc: 'Organize approved business customers and provide access to appropriate purchasing options.',
  },
  {
    num: '02',
    title: 'Customer-Specific Pricing',
    desc: 'Configure eligible pricing structures for different customer groups based on your Shopify plan and application requirements.',
  },
  {
    num: '03',
    title: 'Bulk Ordering',
    desc: 'Allow buyers to select multiple products, variations and quantities through streamlined ordering interfaces.',
  },
  {
    num: '04',
    title: 'Minimum Order Quantities',
    desc: 'Introduce suitable purchasing requirements, carton sizes and order increments for wholesale products.',
  },
  {
    num: '05',
    title: 'Request a Quote',
    desc: 'Give customers the option to request personalized pricing for large or specialized orders.',
  },
  {
    num: '06',
    title: 'Quick Reordering',
    desc: 'Help returning customers locate familiar products and rebuild previous purchasing selections more efficiently.',
  },
];

const RETAIL_POINTS = [
  'Visually Rich Product Collections',
  'Standard Retail Pricing',
  'Product Reviews and Ratings',
  'Promotional Offers',
  'Personalized Recommendations',
  'Mobile-Friendly Shopping',
];

const WHOLESALE_POINTS = [
  'Business Account Access',
  'Wholesale Pricing Options',
  'SKU-Based Product Search',
  'Volume Ordering',
  'Quote Request Functionality',
  'Convenient Reordering',
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Retail & General Merchandise',
    desc: 'Organize large product catalogs with clear categories, advanced filtering and convenient product discovery.',
  },
  {
    num: '02',
    title: 'Agriculture & Farm Supplies',
    desc: 'Present equipment specifications, product compatibility, package quantities and purchasing requirements.',
  },
  {
    num: '03',
    title: 'Food & Specialty Products',
    desc: 'Highlight product ingredients, available flavors, gift bundles and delivery options.',
  },
  {
    num: '04',
    title: 'Manufacturing & Distribution',
    desc: 'Create structured product catalogs with technical information, downloadable resources and wholesale ordering functionality.',
  },
  {
    num: '05',
    title: 'Fashion & Accessories',
    desc: 'Showcase seasonal collections, product variations, size guides and coordinated accessories.',
  },
  {
    num: '06',
    title: 'Home & Outdoor Living',
    desc: 'Help customers compare dimensions, materials, product features and available delivery methods.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Apparel',
    desc: 'A contemporary fashion storefront featuring editorial imagery, organized collections and interactive product variations.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'The Velvet Embrace',
    industry: 'Gifts & Subscriptions',
    desc: 'A premium gifting experience with curated gift boxes, subscription options and elegant product layouts.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '03',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Editorial',
    desc: 'A bold streetwear shopping experience built around collection launches, visual storytelling and product exploration.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '04',
    name: 'Grace Street Candle Co.',
    industry: 'Home & Lifestyle',
    desc: 'A lifestyle eCommerce store presenting candles, home fragrances and body care products through consistent visual branding.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Smarter Product Search',
    desc: 'Help customers discover products using relevant keywords, product codes, categories and filtering options.',
  },
  {
    num: '02',
    title: 'Clear Pricing Information',
    desc: 'Present product prices, available discounts, package quantities and purchasing conditions in an understandable format.',
  },
  {
    num: '03',
    title: 'Better Product Comparisons',
    desc: 'Allow shoppers to evaluate important specifications, features and available variations before purchasing.',
  },
  {
    num: '04',
    title: 'Simplified Cart Management',
    desc: 'Make it convenient to adjust quantities, remove products and review order details.',
  },
  {
    num: '05',
    title: 'Repeat Purchase Opportunities',
    desc: 'Introduce relevant product recommendations, replenishment reminders and convenient reordering options.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Shopping Cart Configuration',
  'Payment Gateway Integration',
  'Shipping and Pickup Settings',
  'Essential Shopify Applications',
  'Basic Search Engine Optimization',
  'Store Management Guidance',
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Oriented Development',
    desc: 'I plan your Shopify website around your sales process, product structure and customer requirements.',
  },
  {
    num: '02',
    title: 'Custom Functionality',
    desc: 'I develop features that address specific business needs using Shopify Liquid and compatible applications.',
  },
  {
    num: '03',
    title: 'Cost-Conscious Solutions',
    desc: 'I evaluate existing Shopify functionality before recommending additional paid applications or custom development.',
  },
  {
    num: '04',
    title: 'Easy Store Management',
    desc: 'I create flexible sections and organized product structures that simplify everyday content updates.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project milestones, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I provide Shopify maintenance services, technical troubleshooting and future development assistance.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understanding Your Business',
    desc: 'We discuss your products, customer groups, business operations and online sales objectives.',
  },
  {
    step: '02',
    title: 'Planning Your Store',
    desc: 'I prepare the website structure, collection hierarchy, navigation system and essential functionality.',
  },
  {
    step: '03',
    title: 'Designing the Experience',
    desc: "I create storefront layouts that reflect your brand and support your customers' purchasing decisions.",
  },
  {
    step: '04',
    title: 'Developing the Store',
    desc: 'I customize your Shopify theme, configure business settings and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Testing Real Orders',
    desc: 'I review product variations, customer accounts, quantity rules, shipping options and test transactions.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'After your approval, the website goes live with store management guidance and agreed post-launch support.',
  },
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Store Health Reviews',
    desc: 'Identify broken links, display issues and functionality problems.',
  },
  {
    num: '02',
    title: 'Theme Updates',
    desc: 'Review theme improvements and test compatibility with existing customizations.',
  },
  {
    num: '03',
    title: 'Application Management',
    desc: 'Troubleshoot integration issues and review unnecessary application dependencies.',
  },
  {
    num: '04',
    title: 'Seasonal Store Updates',
    desc: 'Prepare promotional banners, featured collections and campaign-specific landing pages.',
  },
  {
    num: '05',
    title: 'Performance Monitoring',
    desc: 'Review loading performance and address emerging technical issues.',
  },
  {
    num: '06',
    title: 'New Feature Development',
    desc: 'Introduce additional functionality as your business requirements expand.',
  },
];

const ARKANSAS_CITIES = [
  'Little Rock',
  'Fayetteville',
  'Fort Smith',
  'Springdale',
  'Jonesboro',
  'Rogers',
  'Conway',
  'Bentonville',
  'Pine Bluff',
  'Hot Springs',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Arkansas?',
    a: 'Your project cost depends on store design, product volume, custom functionality and required integrations. I provide a personalized estimate after understanding your business requirements.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Arkansas business?',
    a: 'Yes. I work remotely with Arkansas businesses and provide direct communication throughout the design, development and launch process.',
  },
  {
    q: '03. Can you develop a Shopify wholesale store?',
    a: 'Yes. I can develop wholesale purchasing experiences with bulk ordering, customer-specific pricing, account access and quotation functionality using appropriate Shopify features and applications.',
  },
  {
    q: '04. Can I sell retail and wholesale products through the same Shopify website?',
    a: 'Yes. Depending on your Shopify plan and business requirements, a single storefront can support different customer groups using suitable pricing, access and purchasing configurations.',
  },
  {
    q: '05. Can you add minimum order quantities to my Shopify store?',
    a: 'Yes. I can implement supported quantity rules and purchasing restrictions using appropriate Shopify functionality or compatible applications.',
  },
  {
    q: '06. Can you migrate my existing WooCommerce website to Shopify?',
    a: 'Yes. I can transfer products, collections and supported business data while preparing URL redirects and reviewing important SEO elements.',
  },
  {
    q: '07. Can you improve the speed of my existing Shopify store?',
    a: 'Yes. I review theme files, images, installed applications and third-party scripts to identify performance issues and implement suitable optimizations.',
  },
  {
    q: '08. Do you provide Shopify SEO services?',
    a: 'Yes. My Shopify SEO services include product page optimization, collection structure improvements, metadata, internal linking and technical SEO reviews.',
  },
  {
    q: '09. Can my wholesale customers reorder products easily?',
    a: 'Yes. I can introduce quick-order interfaces, product code searches and repeat purchasing features based on your customer account setup.',
  },
  {
    q: '10. Will I need Shopify Plus for wholesale functionality?',
    a: 'That depends on your required features. I will review your Shopify plan, available B2B functionality and third-party application options before recommending a solution.',
  },
  {
    q: '11. Do you provide ongoing Shopify maintenance?',
    a: 'Yes. I offer ongoing website maintenance, application troubleshooting, theme modifications and technical development support.',
  },
];

export default function ArkansasShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ar-shp-anim', {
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
            className="ar-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Arkansas</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ar-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Arkansas
              </div>

              <h1 className="ar-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Sell Online. Serve More Customers.{' '}
                <span className="text-volt-light dark:text-volt">Grow Your Business.</span>
              </h1>

              <div className="ar-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I build modern Shopify websites for Arkansas retailers, wholesalers and growing
                  eCommerce brands looking to simplify online sales and deliver better shopping
                  experiences.
                </p>
                <p>
                  From beautifully designed retail storefronts to customized wholesale ordering
                  solutions, I develop Shopify stores that fit the way your business operates.
                </p>
              </div>

              <div className="ar-shp-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Start Your Shopify Project ↗
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  Explore My Portfolio ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 ar-shp-anim">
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
                        Independent Shopify Developer • Serving Arkansas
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
                      'Retail & Wholesale',
                      'Shopify Liquid',
                      'Bulk Ordering',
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
          <div className="lg:col-span-5 ar-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Independent Shopify Developer for Arkansas Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              What I Specialize In
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Custom Shopify Store Development',
                'Retail & Wholesale eCommerce',
                'Shopify Liquid Customization',
                'Performance & Conversion Optimization',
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

          <div className="lg:col-span-7 ar-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer helping businesses turn
                their products and ideas into professional online stores.
              </p>
              <p>
                Every business has a different way of selling. A local boutique may need visually
                engaging collections, while a wholesale supplier may require customer-specific
                pricing, bulk ordering and organized product catalogs.
              </p>
              <p>
                I take time to understand your business model before designing a Shopify solution
                that makes everyday operations easier for you and shopping more convenient for your
                customers.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              More About My Experience ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Services for Every Stage of Your Business
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Whether you&apos;re starting from scratch or improving an established online store,
                I provide personalized Shopify development services for businesses across Arkansas.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Shopify Requirements ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`ar-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — WHOLESALE & B2B DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                WHOLESALE &amp; B2B DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Wholesale Store Development in Arkansas — Make Large Orders Easier to
                Manage
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Wholesale customers often know exactly what they need. They want to find products
                quickly, confirm pricing, check availability and place orders without unnecessary
                steps.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify wholesale solutions that help Arkansas suppliers, distributors
                and manufacturers create a convenient ordering experience for their business
                customers.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build Your Wholesale Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {WHOLESALE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ar-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I review your Shopify plan, required applications and operational needs before
            recommending a wholesale setup.
          </div>
        </div>
      </section>

      {/* 05 — RETAIL & WHOLESALE SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              RETAIL &amp; WHOLESALE SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              One Business. Two Different Shopping Experiences.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Many businesses serve individual shoppers and commercial buyers. Each audience needs
              a different approach to product discovery, pricing and purchasing.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I can help you structure your Shopify website around both customer journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <CircleBox
              overlayClass="bg-volt/12"
              className="ar-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                D2C / RETAIL
              </div>
              <h3 className="text-2xl font-black mb-2">For Retail Customers</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                An engaging shopping experience designed to encourage product discovery and
                individual purchases.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {RETAIL_POINTS.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs font-semibold"
                  >
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </CircleBox>

            <CircleBox
              overlayClass="bg-volt/12"
              className="ar-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                B2B / WHOLESALE
              </div>
              <h3 className="text-2xl font-black mb-2">For Wholesale Customers</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                An efficient purchasing experience designed around larger quantities and repeat
                orders.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {WHOLESALE_POINTS.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs font-semibold"
                  >
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </CircleBox>
          </div>

          <div className="ar-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Depending on your business requirements, I can recommend a combined storefront or a
            dedicated wholesale experience.
          </div>
        </div>
      </section>

      {/* 06 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Arkansas Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize Shopify websites around the products you sell, the customers you serve
              and the way your business fulfills orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 07 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My eCommerce Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                A closer look at how I combine brand identity, product presentation and shopping
                functionality across different industries.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View All Shopify Projects ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make It Easier for Customers to Complete Their Orders
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Small improvements to product discovery and purchasing functionality can make a
                meaningful difference to the shopping experience.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I evaluate how customers interact with your Shopify website and identify
                opportunities to simplify their journey.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Improve My Shopify Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ar-shp-anim rounded-2xl p-6 sm:p-8 bg-white dark:bg-charcoal-card border border-volt-light/40 dark:border-volt/35 space-y-2.5">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt">
              A Practical Example
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80 dark:text-white/80">
              Imagine an Arkansas supplier selling the same product individually and in cartons of
              twelve. A clearly designed product page can display individual pricing, carton
              quantities and the total number of units being purchased. Customers can review these
              details again in their cart before completing the order. This approach can help
              reduce purchasing confusion and unnecessary customer support requests.
            </p>
          </div>
        </div>
      </section>

      {/* 09 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 ar-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Arkansas Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>
                You don&apos;t need a large product catalog or an extensive development budget to
                establish a professional online presence.
              </p>
              <p>
                I help Arkansas entrepreneurs and independent retailers identify the most important
                features for their first Shopify store and create a practical development plan.
              </p>
              <p className="font-semibold text-charcoal dark:text-white">
                As your business grows, your store can expand with additional collections, advanced
                ordering features, marketing integrations and wholesale functionality.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get Your Project Estimate ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 ar-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-4">
              EVERYTHING YOU NEED TO START SELLING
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

      {/* 10 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Get direct access to a developer who understands both the customer-facing experience
              and the operational side of running an online store.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 11 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How Your Shopify Store Comes Together
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              A collaborative development process keeps your project organized and ensures important
              business requirements are addressed before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <CircleBox
                key={st.step}
                overlayClass="bg-volt/15"
                className="ar-shp-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 12 — SHOPIFY MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Shopify Store Ready for Business
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your online store needs regular attention as products change, applications evolve
                and customer expectations develop.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Arkansas businesses keep their
                websites functional and up to date.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Maintenance Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAINTENANCE_ITEMS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ar-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 13 — SERVICE LOCATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ar-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE LOCATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Arkansas
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development and eCommerce support to businesses
              throughout Arkansas.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
              Whether you&apos;re managing a retail business in Little Rock or expanding a wholesale
              operation in Bentonville, I can work with you through online consultations, shared
              development previews and regular communication.
            </p>
          </div>

          <div className="ar-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {ARKANSAS_CITIES.map((city) => (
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

      {/* 14 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="ar-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Arkansas
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ar-shp-anim rounded-2xl border transition-colors ${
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

      {/* 15 — FINAL CALL TO ACTION (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="ar-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Make Online Selling Easier?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            From individual purchases to large wholesale orders, your Shopify website should make
            doing business with you straightforward. Let&apos;s create an online store that gives
            your customers a better purchasing experience and your business more control over
            everyday operations.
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
              Explore My Previous Work ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
