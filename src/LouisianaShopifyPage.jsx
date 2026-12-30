import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Preorder & Scheduled Ordering',
  'Shopify Liquid Development',
  'eCommerce Conversion Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive storefront with engaging visuals, personalized branding and responsive layouts that highlight your products.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your online business for launch with organized product collections, payment settings, shipping options and essential website pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing Shopify theme with promotional banners, custom navigation, interactive sections and flexible product layouts.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Develop custom storefront functionality, dynamic product templates and reusable components using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing website with improved product presentation, simplified navigation and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer your products, collections, supported customer records and essential website content to Shopify with organized data migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing product photography, reviewing theme code and reducing unnecessary application scripts.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect preorder applications, delivery scheduling, inventory management, customer reviews and marketing automation tools.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility through optimized product pages, collection descriptions, metadata, internal linking and technical SEO enhancements.',
  },
];

const PREORDER_FEATURES = [
  {
    num: '01',
    title: 'Product Preorder Buttons',
    desc: 'Introduce dedicated purchasing options for upcoming products, seasonal collections and made-to-order items.',
  },
  {
    num: '02',
    title: 'Preorder Opening & Closing Dates',
    desc: 'Configure supported ordering periods around your production schedule and product availability.',
  },
  {
    num: '03',
    title: 'Order Quantity Limits',
    desc: 'Set appropriate purchasing limits to help manage available inventory and production capacity.',
  },
  {
    num: '04',
    title: 'Expected Availability Dates',
    desc: 'Display estimated preparation, release or shipping dates before customers complete their purchases.',
  },
  {
    num: '05',
    title: 'Flexible Payment Options',
    desc: 'Configure compatible preorder payment functionality based on your Shopify environment and selected applications.',
  },
  {
    num: '06',
    title: 'Customer Order Notifications',
    desc: 'Provide relevant confirmation messages, availability updates and fulfillment instructions.',
  },
];

const FOOD_BAKERY_FEATURES = [
  {
    num: '01',
    title: 'Flavor & Product Variations',
    desc: 'Allow customers to explore different flavors, package sizes and available combinations.',
  },
  {
    num: '02',
    title: 'Custom Bakery Orders',
    desc: 'Introduce personalization options for cakes, desserts, gift messages and special occasions.',
  },
  {
    num: '03',
    title: 'Ingredient Information',
    desc: 'Present business-provided ingredients, allergen information and storage instructions clearly.',
  },
  {
    num: '04',
    title: 'Assorted Product Boxes',
    desc: 'Create curated gift boxes, sampler packages and supported mix-and-match selections.',
  },
  {
    num: '05',
    title: 'Scheduled Pickup',
    desc: 'Allow customers to choose available collection dates and pickup locations.',
  },
  {
    num: '06',
    title: 'Local & Nationwide Fulfillment',
    desc: 'Configure eligible shipping and delivery options according to your product handling requirements.',
  },
];

const SEASONAL_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Choose a Flavor',
    desc: 'Customers explore available flavors, fillings and seasonal selections.',
  },
  {
    step: '02',
    title: 'Select a Size',
    desc: 'Product information displays available sizes, serving estimates and pricing.',
  },
  {
    step: '03',
    title: 'Schedule Collection or Delivery',
    desc: "Customers choose eligible dates based on the bakery's preparation schedule.",
  },
  {
    step: '04',
    title: 'Review Order Details',
    desc: 'Selected flavors, quantities, personalization and fulfillment preferences appear in the order summary.',
  },
  {
    step: '05',
    title: 'Receive Confirmation',
    desc: 'Customers receive their order information and relevant collection or shipping instructions.',
  },
];

const ORDERING_METHODS = [
  {
    tag: 'READY TO SHIP',
    title: 'For products available in your current inventory.',
    points: [
      'Immediate Purchasing',
      'Stock Availability',
      'Standard Shipping Options',
      'Order Tracking',
      'Related Product Recommendations',
    ],
  },
  {
    tag: 'MADE TO ORDER',
    title: 'For products requiring preparation or personalization.',
    points: [
      'Custom Product Options',
      'Preparation Time Information',
      'Personalization Requests',
      'Scheduled Collection',
      'Order Instructions',
    ],
  },
  {
    tag: 'PREORDER PRODUCTS',
    title: 'For upcoming releases and seasonal collections.',
    points: [
      'Advance Order Placement',
      'Expected Availability Dates',
      'Limited Order Quantities',
      'Preorder Notifications',
      'Scheduled Fulfillment',
    ],
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting & Subscriptions',
    desc: 'A premium gifting experience featuring curated boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A welcoming storefront showcasing candles, room sprays and body oils through consistent product presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated eCommerce experience built around fragrance discovery, individual products and curated collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion website featuring editorial photography, interactive color variations and organized product categories.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Bakeries & Dessert Shops',
    desc: 'Custom cake selections, preorder functionality, preparation deadlines and scheduled pickup.',
  },
  {
    num: '02',
    title: 'Specialty Food Brands',
    desc: 'Flavor variations, ingredient information, product bundles and recurring purchase options.',
  },
  {
    num: '03',
    title: 'Seafood & Fresh Products',
    desc: 'Package selections, delivery availability, shipping restrictions and fulfillment information.',
  },
  {
    num: '04',
    title: 'Gift & Souvenir Stores',
    desc: 'Seasonal collections, personalized messages, gift wrapping and destination-inspired products.',
  },
  {
    num: '05',
    title: 'Fashion & Boutique Retail',
    desc: 'Interactive size guides, color selections, collection launches and mobile shopping experiences.',
  },
  {
    num: '06',
    title: 'Handmade & Artisan Products',
    desc: 'Craftsmanship stories, custom product options and made-to-order purchasing functionality.',
  },
  {
    num: '07',
    title: 'Home & Lifestyle Brands',
    desc: 'Product galleries, fragrance selections, gift bundles and complementary recommendations.',
  },
  {
    num: '08',
    title: 'Wholesale & Distribution',
    desc: 'Commercial product catalogs, bulk ordering and personalized quotation functionality.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Product Availability',
    desc: 'Help customers distinguish between in-stock, made-to-order and preorder products.',
  },
  {
    num: '02',
    title: 'Visible Ordering Deadlines',
    desc: 'Display relevant purchasing deadlines and preparation requirements close to product selections.',
  },
  {
    num: '03',
    title: 'Transparent Pricing',
    desc: 'Communicate customization charges, package prices and applicable additional costs.',
  },
  {
    num: '04',
    title: 'Convenient Date Selection',
    desc: 'Make eligible collection and delivery dates accessible throughout the purchasing journey.',
  },
  {
    num: '05',
    title: 'Mobile-Friendly Shopping',
    desc: 'Improve product galleries, variation selections, scheduling controls and purchase buttons.',
  },
  {
    num: '06',
    title: 'Simplified Order Review',
    desc: 'Help customers confirm their selected products, quantities and fulfillment preferences before checkout.',
  },
];

const SEASONAL_MARKETING = [
  {
    num: '01',
    title: 'Holiday Landing Pages',
    desc: 'Showcase seasonal products, curated gift selections and special promotions.',
  },
  {
    num: '02',
    title: 'Limited-Edition Product Launches',
    desc: 'Introduce upcoming releases with clear availability information and preorder functionality.',
  },
  {
    num: '03',
    title: 'Gift Collection Pages',
    desc: 'Organize products around occasions, recipient preferences and purchasing budgets.',
  },
  {
    num: '04',
    title: 'Early Access Campaigns',
    desc: 'Connect compatible marketing applications to offer eligible customers advance purchasing opportunities.',
  },
  {
    num: '05',
    title: 'Promotional Product Bundles',
    desc: 'Present complementary products and package offers with clearly displayed pricing.',
  },
  {
    num: '06',
    title: 'Post-Campaign Updates',
    desc: 'Archive expired promotions, update seasonal collections and preserve useful product links.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Personalized Product Templates',
  'Basic Preorder Configuration',
  'Payment Gateway Setup',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Storefront Redesign',
    desc: 'Refresh outdated layouts, improve visual consistency and simplify product navigation.',
  },
  {
    num: '02',
    title: 'Preorder Management',
    desc: 'Update supported ordering deadlines, availability messages and seasonal purchasing options.',
  },
  {
    num: '03',
    title: 'Product Catalog Maintenance',
    desc: 'Manage product variations, pricing information, new collections and discontinued items.',
  },
  {
    num: '04',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and test compatibility with existing custom features.',
  },
  {
    num: '05',
    title: 'Application Troubleshooting',
    desc: 'Resolve scheduling conflicts, integration problems and application-related errors.',
  },
  {
    num: '06',
    title: 'Performance Optimization',
    desc: 'Review loading performance and address technical issues affecting the shopping experience.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Focused Development',
    desc: 'I plan your Shopify website around how your business receives, prepares and fulfills customer orders.',
  },
  {
    num: '02',
    title: 'Personalized Storefront Design',
    desc: 'I create visually engaging layouts that communicate your brand identity and product value.',
  },
  {
    num: '03',
    title: 'Custom Shopify Expertise',
    desc: 'I develop additional functionality using Shopify Liquid and compatible eCommerce applications.',
  },
  {
    num: '04',
    title: 'Flexible Store Management',
    desc: 'I create editable storefront sections that simplify everyday product and promotional updates.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project expectations, regular progress updates and opportunities to review your website.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I offer continued assistance with maintenance, seasonal improvements and additional development requirements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, customers, production schedules and online selling objectives.',
  },
  {
    step: '02',
    title: 'Ordering Strategy',
    desc: 'I identify which products require standard purchasing, advance ordering, personalization or scheduled fulfillment.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I create attractive storefront layouts that highlight your products and simplify purchasing decisions.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure store functionality and integrate the required applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test product variations, preorder limits, pickup schedules, mobile interactions and sample transactions.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by practical guidance on managing orders, products and seasonal availability.',
  },
];

const LA_CITIES = [
  'New Orleans',
  'Baton Rouge',
  'Shreveport',
  'Lafayette',
  'Lake Charles',
  'Kenner',
  'Bossier City',
  'Monroe',
  'Alexandria',
  'Houma',
  'Metairie',
  'Slidell',
  'Hammond',
  'Covington',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Louisiana?',
    a: 'The cost depends on your product catalog, website design, preorder requirements and custom functionality. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Louisiana business?',
    a: 'Yes. I work remotely with Louisiana businesses and provide personalized development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you set up preorders on my Shopify store?',
    a: 'Yes. I can configure preorder functionality, expected availability dates, purchasing limits and customer notifications through compatible Shopify applications.',
  },
  {
    q: '04. Can I limit the number of orders accepted each day?',
    a: 'Yes. Suitable scheduling and preorder applications can support daily capacity limits, preparation windows and ordering deadlines.',
  },
  {
    q: '05. Can you build a Shopify website for a bakery?',
    a: 'Yes. I develop bakery websites with flavor selections, product personalization, scheduled pickup, custom cake ordering and seasonal preorder functionality.',
  },
  {
    q: '06. Can customers purchase preorder and regular products together?',
    a: 'Depending on your selected applications and fulfillment requirements, I can configure and test mixed-cart purchasing options with clear delivery information.',
  },
  {
    q: '07. Can customers choose a specific pickup or delivery date?',
    a: 'Yes. I can integrate compatible scheduling tools that display available dates and time slots according to your business hours and preparation requirements.',
  },
  {
    q: '08. Can you create landing pages for seasonal product launches?',
    a: 'Yes. I develop customized landing pages for holiday collections, limited-edition products, preorder campaigns and promotional offers.',
  },
  {
    q: '09. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create dynamic product templates, editable storefront sections, custom purchasing features and interactive shopping components.',
  },
  {
    q: '10. Can you redesign my existing Shopify website?',
    a: "Yes. I can improve your website's visual identity, product organization, mobile experience and ordering functionality while retaining essential features.",
  },
  {
    q: '11. Can you migrate my WooCommerce store to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and website content, including URL redirect planning.',
  },
  {
    q: '12. Do you offer Shopify SEO and speed optimization?',
    a: 'Yes. I optimize product pages, collection structures, metadata, storefront resources and technical website elements to support organic visibility and performance.',
  },
  {
    q: '13. Will I be able to manage seasonal products independently?',
    a: 'Yes. I provide guidance on updating products, managing collections, adjusting supported ordering schedules and publishing seasonal promotions.',
  },
  {
    q: '14. Do you provide Shopify maintenance services after launch?',
    a: 'Yes. I offer continued technical support, preorder functionality reviews, application troubleshooting, theme modifications and additional development assistance.',
  },
];

export default function LouisianaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.la-shp-anim', {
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
            className="la-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Louisiana</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="la-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Louisiana
              </div>

              <h1 className="la-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Bring Your Local Products to a{' '}
                <span className="text-volt-light dark:text-volt">Bigger Online Market</span>
              </h1>

              <div className="la-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Louisiana businesses
                  looking to simplify online ordering, showcase their products and reach customers
                  beyond their local communities.
                </p>
                <p>
                  From specialty food brands in New Orleans to independent retailers in Baton
                  Rouge, I create personalized eCommerce experiences that make browsing, ordering
                  and returning to your store convenient.
                </p>
              </div>

              <div className="la-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 la-shp-anim">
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
                        Independent Shopify Developer • Serving Louisiana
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
                      'Preorder Setup',
                      'Food & Bakeries',
                      'Scheduled Pickup',
                      'Shopify Liquid',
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
          <div className="lg:col-span-5 la-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Louisiana Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              My Core Expertise
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EXPERTISE_AREAS.map((badge) => (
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

          <div className="lg:col-span-7 la-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce design, preorder functionality and online store optimization.
              </p>
              <p>
                I understand that businesses selling seasonal products, specialty foods and
                made-to-order items often require flexible purchasing options.
              </p>
              <p>
                I develop Shopify websites that accommodate your production schedules, product
                availability and fulfillment requirements while creating an enjoyable shopping
                experience for your customers.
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

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Louisiana
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Everything your business needs to launch, customize and maintain a professional
                online store.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('services')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Shopify Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`la-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SHOPIFY PREORDER DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY PREORDER DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Preorder Setup for Louisiana Businesses — Start Accepting Orders Before
                Products Are Ready
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Seasonal releases, limited-edition products and freshly prepared foods often require
                advance ordering to help businesses plan production and manage availability.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify preorder experiences that give customers clear purchasing options
                while helping your team organize upcoming orders.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Set Up My Preorder Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PREORDER_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — FOOD & BAKERY ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FOOD &amp; BAKERY ECOMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Websites for Louisiana Food Brands — Make Your Products Easy to Discover
                and Order
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Food businesses need an online storefront that communicates more than product names
                and prices. Customers also want to understand ingredients, serving sizes, preparation
                times and available delivery options.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create Shopify food stores that organize this information into a convenient
                shopping experience.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build Your Online Food Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOOD_BAKERY_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — SEASONAL ORDERING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SEASONAL ORDERING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Manage Seasonal Demand With Smarter Online Ordering
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a New Orleans bakery preparing for Mardi Gras and accepting advance orders for
              king cakes. The bakery has multiple flavors, different cake sizes and a limited number
              of orders it can prepare each day.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A customized Shopify preorder experience can organize the entire purchasing journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {SEASONAL_JOURNEY_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  STEP {item.step}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <div className="la-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I can also configure supported ordering limits to help prevent customers from selecting
            dates that have reached production capacity.
          </div>
        </div>
      </section>

      {/* 07 — FLEXIBLE ORDERING SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              FLEXIBLE ORDERING SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Different Products Need Different Ordering Options
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Your Shopify store can accommodate multiple purchasing methods depending on when
              products are available and how they are fulfilled.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {ORDERING_METHODS.map((method) => (
              <CircleBox
                key={method.tag}
                overlayClass="bg-volt/12"
                className="la-shp-anim rounded-3xl p-7 sm:p-8 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                  {method.tag}
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-5">{method.title}</h3>
                <div className="space-y-2.5">
                  {method.points.map((pt) => (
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
            ))}
          </div>

          <div className="la-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I configure each purchasing experience around your actual business processes, available
            applications and fulfillment capabilities.
          </div>
        </div>
      </section>

      {/* 08 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine creative website design, organized product presentation and
                practical shopping functionality.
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
                className="la-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-ink">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-charcoal-ink/85 text-volt text-[10px] font-extrabold uppercase tracking-[0.14em] border border-white/15">
                    {proj.num} — {proj.industry}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl sm:text-2xl font-black mb-2">{proj.name}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-5">
                    {proj.desc}
                  </p>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt hover:underline"
                  >
                    View Project ↗
                  </a>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Louisiana Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop personalized eCommerce websites around your product offerings, customer
              expectations and operational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 10 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Give Customers Confidence Before They Order
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing time-sensitive products often have specific questions about
                availability, preparation and delivery.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I improve Shopify shopping experiences by making important purchasing information
                easier to find and understand.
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — SEASONAL MARKETING SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SEASONAL MARKETING SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Prepare Your Shopify Store for Every Special Occasion
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Seasonal campaigns require timely product updates, focused landing pages and
                accurate availability information.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create flexible Shopify sections that help businesses introduce new collections
                and manage promotional campaigns throughout the year.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Seasonal Campaign ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEASONAL_MARKETING.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 12 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 la-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Louisiana Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Starting an online store should complement your existing business operations and fit
              your available budget.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help independent retailers, family-owned businesses and local producers launch
              professional Shopify websites with practical features for everyday selling.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced scheduling, custom product options, subscription functionality and marketing
              automation can be introduced as your business expands.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get a Personalized Estimate ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 la-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Your Shopify Store Can Include
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SMALL_BIZ_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs sm:text-sm font-semibold"
                  >
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 13 — SHOPIFY REDESIGN & MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY REDESIGN &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Online Store Ready for Every Season
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Changing product availability, seasonal promotions and upcoming releases require
                regular storefront updates.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify redesign and maintenance services to help Louisiana businesses
                manage these changes efficiently.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Request a Store Review ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAINTENANCE_ITEMS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 14 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the importance of accurate ordering
              information, attractive product presentation and dependable functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 15 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Bring Your Shopify Store to Life
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="la-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  STEP {step.step}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {step.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 16 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="la-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Louisiana
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Louisiana.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a specialty food store in New Orleans or expanding a
              retail business in Lafayette, I offer personalized development support through
              scheduled meetings, shared previews and direct communication.
            </p>
          </div>

          <div className="la-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {LA_CITIES.map((city) => (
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

      {/* 17 — FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="la-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Louisiana
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`la-shp-anim rounded-2xl border transition-colors ${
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

      {/* 18 — FINAL CALL TO ACTION */}
      <section className="w-full">
        <div className="la-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Make Your Next Product Launch Easier to Manage
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give customers a convenient way to discover your products, place advance orders and
            choose their preferred fulfillment options. Whether you&apos;re launching a
            Louisiana-based online business or preparing for your busiest selling season, I can help
            you create a Shopify store that supports your customers and simplifies everyday
            operations.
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
