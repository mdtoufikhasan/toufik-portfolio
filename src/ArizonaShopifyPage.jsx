import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'Custom Shopify Website Design',
    desc: 'Build a distinctive online presence with personalized layouts, consistent branding and engaging product displays that reflect your business identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Get your store ready for customers with organized collections, product uploads, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with custom banners, navigation menus, product sections, typography and interactive design elements.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Create advanced storefront functionality using Liquid, HTML, CSS and JavaScript, including dynamic product content and reusable theme components.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh an outdated website with modern layouts, improved product presentation and a more convenient shopping journey.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your existing eCommerce website to Shopify with organized product transfers, content migration and carefully planned URL redirects.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing images, reducing unnecessary scripts and addressing inefficient theme components.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect your store with customer reviews, email marketing, loyalty programs, subscriptions and other essential eCommerce applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: "Strengthen your store's organic search foundation through keyword-focused product pages, optimized collections, internal linking and technical SEO.",
  },
];

const BEAUTY_SOLUTIONS = [
  {
    num: '01',
    title: 'Product Discovery',
    desc: 'Let customers browse products by category, ingredients, texture, finish and other relevant preferences.',
  },
  {
    num: '02',
    title: 'Interactive Color Swatches',
    desc: 'Display available shades and variations with visual selectors that update product images and selection details.',
  },
  {
    num: '03',
    title: 'Ingredient & Product Information',
    desc: 'Organize ingredients, product descriptions, application instructions and frequently asked questions into accessible sections.',
  },
  {
    num: '04',
    title: 'Personalized Product Recommendations',
    desc: 'Introduce product discovery quizzes, complementary items and curated collections using suitable Shopify applications.',
  },
  {
    num: '05',
    title: 'Beauty Bundles & Gift Sets',
    desc: 'Create attractive product combinations, skincare routines and customizable gift selections.',
  },
  {
    num: '06',
    title: 'Subscription & Reordering',
    desc: 'Make it easier for returning customers to replenish their favorite products through convenient recurring purchase options.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Fashion & Apparel',
    desc: 'Showcase seasonal collections, size variations, lookbooks and coordinated outfits through visually engaging layouts.',
  },
  {
    num: '02',
    title: 'Beauty & Cosmetics',
    desc: 'Create informative product experiences with shade selectors, detailed descriptions and easy-to-explore collections.',
  },
  {
    num: '03',
    title: 'Home Décor & Furniture',
    desc: 'Help customers visualize products through lifestyle photography, material options, dimensions and room-based collections.',
  },
  {
    num: '04',
    title: 'Jewelry & Accessories',
    desc: 'Highlight craftsmanship with detailed image galleries, personalization options and elegant product presentations.',
  },
  {
    num: '05',
    title: 'Outdoor & Fitness',
    desc: 'Make equipment specifications, product comparisons and compatible accessories easy to explore.',
  },
  {
    num: '06',
    title: 'Food & Specialty Products',
    desc: 'Display flavors, ingredients, package sizes, product bundles and available fulfillment options clearly.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Apparel',
    desc: 'An editorial-inspired fashion storefront featuring modern typography, elegant collections and interactive color selections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'Alexander Marie Parfums',
    industry: 'Fragrance & Luxury',
    desc: 'A premium fragrance shopping experience designed around scent discovery, individual products and curated discovery sets.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home & Lifestyle',
    desc: 'A lifestyle eCommerce website bringing candles, room sprays and body oils together through cohesive product presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Editorial',
    desc: 'A contemporary streetwear storefront featuring bold imagery, product drops and collection-focused navigation.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
];

const PRODUCT_PAGE_PILLARS = [
  {
    num: '01',
    title: 'High-Quality Product Galleries',
    desc: 'Showcase multiple angles, close-up details, lifestyle photography and relevant product videos.',
  },
  {
    num: '02',
    title: 'Dynamic Product Variations',
    desc: 'Allow customers to select colors, sizes and styles while viewing the correct images, pricing and availability.',
  },
  {
    num: '03',
    title: 'Clear Product Information',
    desc: 'Present specifications, materials, usage instructions and care guidelines in organized content sections.',
  },
  {
    num: '04',
    title: 'Customer Reviews & Social Proof',
    desc: 'Integrate authentic customer feedback and ratings to support informed purchasing decisions.',
  },
  {
    num: '05',
    title: 'Related Product Recommendations',
    desc: 'Introduce complementary products and relevant alternatives without interrupting the shopping experience.',
  },
  {
    num: '06',
    title: 'Mobile-Friendly Purchase Buttons',
    desc: 'Keep important purchasing actions accessible as customers explore product information.',
  },
];

const STORE_IMPROVEMENTS = [
  {
    num: '01',
    title: 'Slow Loading Pages',
    desc: 'I evaluate image sizes, installed applications and theme scripts to identify performance bottlenecks.',
  },
  {
    num: '02',
    title: 'Low Product Engagement',
    desc: 'I improve product layouts, descriptions, image presentation and navigation to encourage deeper exploration.',
  },
  {
    num: '03',
    title: 'High Cart Abandonment',
    desc: 'I review cart usability, shipping information, unexpected costs and potential purchasing obstacles.',
  },
  {
    num: '04',
    title: 'Outdated Website Design',
    desc: 'I refresh your storefront with contemporary layouts, consistent branding and responsive design improvements.',
  },
  {
    num: '05',
    title: 'Difficult Store Management',
    desc: 'I simplify content editing through reusable sections, structured product information and manageable theme settings.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Responsive Product Pages',
  'Product and Collection Setup',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Social Media Integration',
  'Basic SEO Optimization',
  'Store Management Guidance',
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Brand-Focused Design',
    desc: 'I create storefronts that reflect your visual identity and communicate what makes your products distinctive.',
  },
  {
    num: '02',
    title: 'Conversion-Focused Development',
    desc: 'I consider customer behavior when designing navigation, product pages and purchasing interactions.',
  },
  {
    num: '03',
    title: 'Flexible Theme Customization',
    desc: 'I develop editable storefront sections that allow you to update content and introduce new campaigns.',
  },
  {
    num: '04',
    title: 'Performance & SEO Awareness',
    desc: 'Website speed, mobile usability and search-friendly structure are considered throughout development.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project expectations, progress updates and opportunities to review the work.',
  },
  {
    num: '06',
    title: 'Ongoing Shopify Maintenance',
    desc: 'I provide technical support, application troubleshooting, seasonal updates and future website enhancements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'I learn about your brand, target audience, product catalog and eCommerce objectives.',
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'I organize your store structure, product categories, customer journey and technical requirements.',
  },
  {
    step: '03',
    title: 'Design',
    desc: 'I create a visual direction that highlights your products and reflects your brand personality.',
  },
  {
    step: '04',
    title: 'Develop',
    desc: 'I customize your Shopify theme, configure store functionality and integrate essential applications.',
  },
  {
    step: '05',
    title: 'Test',
    desc: 'I review product selections, mobile responsiveness, loading performance, cart behavior and test orders.',
  },
  {
    step: '06',
    title: 'Launch',
    desc: 'Your website goes live after approval, followed by essential store management guidance and agreed support.',
  },
];

const ARIZONA_CITIES = [
  'Phoenix',
  'Tucson',
  'Mesa',
  'Chandler',
  'Scottsdale',
  'Gilbert',
  'Glendale',
  'Tempe',
  'Peoria',
  'Flagstaff',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Arizona?',
    a: 'The cost varies depending on your design requirements, number of products, custom features and third-party integrations. I provide a tailored estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Arizona business?',
    a: 'Yes. I work remotely with Arizona businesses and provide personalized Shopify development, redesign and technical maintenance services.',
  },
  {
    q: '03. Do you develop Shopify websites for beauty and skincare brands?',
    a: 'Yes. I create beauty and skincare stores with product filtering, ingredient information, shade selections, product recommendations and subscription options.',
  },
  {
    q: '04. Can you customize Shopify themes using Liquid?',
    a: 'Yes. I use Shopify Liquid, HTML, CSS and JavaScript to develop custom sections, product templates and storefront functionality.',
  },
  {
    q: "05. Can you improve my existing Shopify store's conversion rate?",
    a: "I can review your store's customer journey, identify potential purchasing obstacles and implement improvements. Results depend on factors such as traffic quality, pricing, product demand and customer behavior.",
  },
  {
    q: '06. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I can assist with product migration, supported customer data, collection organization and URL redirects while reviewing important SEO considerations.',
  },
  {
    q: '07. Do you provide Shopify speed optimization services?',
    a: 'Yes. I analyze storefront performance, identify unnecessary resources and implement improvements to images, scripts and theme components.',
  },
  {
    q: '08. Can you help my Shopify products appear in search results?',
    a: 'Yes. I optimize product titles, descriptions, collection pages, metadata and internal links to improve search engine accessibility and relevance.',
  },
  {
    q: '09. Will my Shopify website work on mobile devices?',
    a: 'Yes. I develop responsive storefronts and test essential shopping interactions across different screen sizes.',
  },
  {
    q: '10. Can you maintain my Shopify store after launch?',
    a: 'Yes. I offer ongoing Shopify maintenance services, including bug fixes, application updates, design adjustments and new feature development.',
  },
];

export default function ArizonaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.az-shp-anim', {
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
            className="az-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Arizona</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="az-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Arizona
              </div>

              <h1 className="az-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Your Brand Deserves a Better{' '}
                <span className="text-volt-light dark:text-volt">Shopping Experience</span>
              </h1>

              <div className="az-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I help Arizona businesses create visually engaging, fast and easy-to-navigate
                  Shopify websites that connect products with the right customers.
                </p>
                <p>
                  Whether you&apos;re launching a beauty brand in Scottsdale, growing a fashion
                  business in Phoenix or redesigning an established online store in Tucson, I can
                  develop a Shopify experience around your business goals.
                </p>
              </div>

              <div className="az-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 az-shp-anim">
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
                        Freelance Shopify Developer • Serving Arizona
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
                      'Beauty & Fashion',
                      'Store Redesign',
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
          <div className="lg:col-span-5 az-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Meet Your Shopify Developer
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              What I Bring to Your Project
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Custom Shopify Development',
                'Customer-Focused Design',
                'Mobile-First Functionality',
                'SEO-Friendly Architecture',
                'Personalized Technical Support',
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

          <div className="lg:col-span-7 az-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce website design, theme development and storefront optimization.
              </p>
              <p>
                I believe a successful Shopify website should communicate your brand identity,
                answer customer questions and make purchasing straightforward.
              </p>
              <p>
                My approach combines thoughtful design with practical development, helping Arizona
                business owners create online stores that are attractive to customers and
                manageable for their teams.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Learn More About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SHOPIFY SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Complete Shopify Development Services in Arizona
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Launch a new online store, improve your existing website or introduce custom
                functionality with professional Shopify development services.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('skills')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Development Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`az-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SPECIALIZED ECOMMERCE SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SPECIALIZED ECOMMERCE SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Beauty Store Design for Arizona Brands
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Help Customers Discover Products That Match Their Preferences. Shopping for beauty
                and skincare products online requires clear information, detailed visuals and
                convenient product comparisons.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I design Shopify beauty stores that help customers understand product differences
                and confidently explore your collections.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Beauty Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BEAUTY_SOLUTIONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 05 — INDUSTRIES I WORK WITH */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I WORK WITH
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Different Arizona Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Your industry influences how customers discover, evaluate and purchase your products.
              I tailor your storefront accordingly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 06 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Recent eCommerce Work
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I approach different industries, visual identities and online shopping
                experiences.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discover More Projects ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 07 — PRODUCT PAGE OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PRODUCT PAGE OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Give Customers a Reason to Add to Cart
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              A product page is where customers decide whether your product meets their
              expectations. Every image, description and interaction contributes to that decision.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I design Shopify product pages that make essential information easy to understand and
              purchasing options easy to use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_PAGE_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 08 — SHOPIFY STORE IMPROVEMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY STORE IMPROVEMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Already Have a Shopify Store? Let&apos;s Find What&apos;s Holding It Back
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                An existing Shopify website may have valuable products and consistent traffic while
                still making shopping unnecessarily difficult.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I review your storefront to identify usability issues, technical limitations and
                opportunities for improvement.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Request a Shopify Store Review ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {STORE_IMPROVEMENTS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 az-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Arizona Small Businesses
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
              <p>Starting an online store should fit your business priorities and available budget.</p>
              <p>
                I help independent retailers, startups and growing Arizona brands launch
                professional Shopify websites with the essential features needed to start selling.
              </p>
              <p className="font-semibold text-charcoal dark:text-white">
                As your business expands, additional features such as advanced filtering, loyalty
                programs, subscriptions and marketing integrations can be introduced.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get a Personalized Estimate ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 az-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-4">
              ESSENTIAL STORE FEATURES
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

      {/* 10 — WHY CHOOSE ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY CHOOSE ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Enjoy a personalized development experience with direct communication and solutions
              tailored to your online business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="az-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 11 — MY DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MY DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              A Clear Process from Concept to Checkout
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <CircleBox
                key={st.step}
                overlayClass="bg-volt/15"
                className="az-shp-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 12 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="az-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Arizona
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website design and development services to entrepreneurs,
              retailers and eCommerce brands throughout Arizona.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/65 dark:text-white/65">
              From new online businesses to established retail brands, I offer flexible development
              support through online consultations, shared project previews and direct communication.
            </p>
          </div>

          <div className="az-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {ARIZONA_CITIES.map((city) => (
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

      {/* 13 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="az-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Questions About Shopify Development in Arizona
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`az-shp-anim rounded-2xl border transition-colors ${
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

      {/* 14 — FINAL CALL TO ACTION (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="az-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Create Your Next Shopify Store?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Your products deserve a storefront that communicates their value and makes shopping
            effortless. Let&apos;s create a Shopify website that reflects your Arizona business,
            supports your customers and gives you the flexibility to grow.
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
              Explore My Portfolio ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
