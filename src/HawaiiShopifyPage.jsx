import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Subscription Store Development',
  'Shopify Liquid Customization',
  'Customer Retention Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive online storefront with engaging photography, thoughtful layouts and consistent branding that reflects your business identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your store for launch with product uploads, collection organization, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Customize your existing theme with promotional banners, interactive menus, personalized product sections and flexible homepage layouts.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Extend your storefront functionality with custom Liquid programming, dynamic product templates and reusable content sections.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your online store with improved product presentation, simplified navigation and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your existing eCommerce website to Shopify with organized product transfers, supported customer data migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront loading performance through image optimization, efficient theme code and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect subscription applications, email marketing platforms, customer reviews, inventory management and fulfillment tools.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility through optimized product pages, collection descriptions, metadata, internal linking and technical SEO.',
  },
];

const SUBSCRIPTION_FEATURES = [
  {
    num: '01',
    title: 'One-Time & Subscription Purchases',
    desc: 'Allow customers to choose between individual purchases and recurring deliveries directly from your product pages.',
  },
  {
    num: '02',
    title: 'Flexible Delivery Frequencies',
    desc: 'Offer weekly, monthly or customized delivery intervals supported by your subscription application.',
  },
  {
    num: '03',
    title: 'Subscribe & Save Options',
    desc: 'Introduce clearly communicated subscription discounts and exclusive purchasing benefits.',
  },
  {
    num: '04',
    title: 'Customer Subscription Management',
    desc: 'Enable supported account features that allow subscribers to pause, skip or modify upcoming orders.',
  },
  {
    num: '05',
    title: 'Recurring Payment Configuration',
    desc: 'Integrate compatible subscription applications and payment methods for automated billing.',
  },
  {
    num: '06',
    title: 'Subscription Notifications',
    desc: 'Configure relevant email communications for upcoming renewals, payment updates and subscription changes.',
  },
];

const COFFEE_FEATURES = [
  {
    num: '01',
    title: 'Shop by Roast',
    desc: 'Organize collections around light, medium and dark roast preferences.',
  },
  {
    num: '02',
    title: 'Choose Your Grind',
    desc: 'Allow customers to select whole beans or available grind options based on their brewing method.',
  },
  {
    num: '03',
    title: 'Explore Tasting Notes',
    desc: 'Present flavor profiles, product origins, processing information and recommended brewing techniques.',
  },
  {
    num: '04',
    title: 'Select Your Bag Size',
    desc: 'Display available quantities, individual pricing and subscription options clearly.',
  },
  {
    num: '05',
    title: 'Create Coffee Bundles',
    desc: 'Introduce tasting collections, sampler boxes and complementary product combinations.',
  },
  {
    num: '06',
    title: 'Schedule Regular Deliveries',
    desc: 'Give returning customers a convenient way to replenish their favorite coffee.',
  },
];

const RETENTION_STEPS = [
  {
    step: '01',
    title: 'Discover the Brand',
    desc: 'A website address or QR code on the packaging directs customers to the online store.',
  },
  {
    step: '02',
    title: 'Find the Same Product',
    desc: 'Recognizable packaging, detailed photography and accurate product names help customers locate their favorite roast.',
  },
  {
    step: '03',
    title: 'Choose a Purchase Option',
    desc: 'Customers select their preferred bag size, grind type and one-time or subscription purchase.',
  },
  {
    step: '04',
    title: 'Review Delivery Details',
    desc: 'Shipping availability, estimated delivery windows and applicable charges are communicated clearly.',
  },
  {
    step: '05',
    title: 'Reorder With Ease',
    desc: 'Customers can return to purchase again or manage their recurring delivery preferences.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Subscription Boxes & Luxury Gifting',
    desc: 'A premium storefront featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'An inviting shopping experience showcasing candles, room sprays and body oils through consistent product presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated fragrance website designed around product discovery, individual scents and curated discovery sets.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An editorial-inspired storefront featuring elegant photography, interactive color variations and organized collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
];

const SHIPPING_FEATURES = [
  {
    num: '01',
    title: 'Local & Mainland Shipping',
    desc: 'Organize shipping destinations and configure appropriate delivery options for eligible regions.',
  },
  {
    num: '02',
    title: 'Product-Specific Shipping Profiles',
    desc: 'Create separate shipping conditions for products with different packaging, handling or delivery requirements.',
  },
  {
    num: '03',
    title: 'Weight-Based Shipping',
    desc: 'Configure shipping rates around product weights, order quantities and packaging considerations.',
  },
  {
    num: '04',
    title: 'Local Pickup Options',
    desc: 'Allow eligible customers to collect online purchases from designated business locations.',
  },
  {
    num: '05',
    title: 'Carrier Integration',
    desc: 'Connect compatible shipping applications and carrier services where available.',
  },
  {
    num: '06',
    title: 'Delivery Information',
    desc: 'Display processing times, estimated delivery windows and relevant shipping restrictions throughout the shopping experience.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Coffee & Tea Brands',
    desc: 'Roast selections, flavor profiles, tasting bundles and recurring delivery options.',
  },
  {
    num: '02',
    title: 'Specialty Food Products',
    desc: 'Ingredient information, product variations, gift packages and supported shipping destinations.',
  },
  {
    num: '03',
    title: 'Island Fashion & Resort Wear',
    desc: 'Seasonal collections, size guides, interactive color selections and coordinated outfits.',
  },
  {
    num: '04',
    title: 'Beauty & Natural Products',
    desc: 'Product ingredients, skincare collections, subscription functionality and personalized recommendations.',
  },
  {
    num: '05',
    title: 'Handmade & Artisan Goods',
    desc: 'Craftsmanship stories, detailed product galleries and customizable purchasing options.',
  },
  {
    num: '06',
    title: 'Tourism & Souvenir Shops',
    desc: 'Destination-inspired collections, online reordering and gift purchasing experiences.',
  },
  {
    num: '07',
    title: 'Jewelry & Accessories',
    desc: 'Detailed photography, material selections, engraving options and complementary products.',
  },
  {
    num: '08',
    title: 'Home & Lifestyle Brands',
    desc: 'Curated collections, fragrance selections, gift bundles and recurring product purchases.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Better Product Discovery',
    desc: 'Organize collections, navigation and product filters around customer preferences.',
  },
  {
    num: '02',
    title: 'Clear Purchase Options',
    desc: 'Help customers understand the differences between one-time purchases, subscriptions and product bundles.',
  },
  {
    num: '03',
    title: 'Transparent Delivery Information',
    desc: 'Make shipping charges, destination restrictions and estimated delivery windows easier to understand.',
  },
  {
    num: '04',
    title: 'Authentic Customer Reviews',
    desc: 'Integrate genuine customer feedback and product ratings to support informed purchasing decisions.',
  },
  {
    num: '05',
    title: 'Mobile-Friendly Shopping',
    desc: 'Improve product galleries, variation selectors, subscription controls and purchase buttons across smaller screens.',
  },
  {
    num: '06',
    title: 'Convenient Cart Management',
    desc: 'Allow customers to review quantities, selected products and applicable subscription details before checkout.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Website Layouts',
  'Complicated Product Navigation',
  'Inconsistent Brand Presentation',
  'Confusing Subscription Options',
  'Poor Mobile Shopping Experiences',
  'Slow-Loading Product Pages',
  'Unclear Shipping Information',
  'Limited Theme Customization',
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Customized Product Pages',
  'Payment Gateway Configuration',
  'Shipping and Local Pickup Settings',
  'Customer Review Integration',
  'Social Media Integration',
  'Basic SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Subscription Functionality Reviews',
    desc: 'Check recurring purchase options, subscription displays and customer account functionality.',
  },
  {
    num: '02',
    title: 'Product & Collection Updates',
    desc: 'Manage seasonal releases, product variations, collection changes and promotional content.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and maintain compatibility with existing customizations.',
  },
  {
    num: '04',
    title: 'Application Management',
    desc: 'Troubleshoot integration issues and evaluate application performance.',
  },
  {
    num: '05',
    title: 'Website Performance Monitoring',
    desc: 'Review loading behavior and identify opportunities to improve storefront efficiency.',
  },
  {
    num: '06',
    title: 'Technical Troubleshooting',
    desc: 'Resolve product selection errors, broken layouts, navigation problems and other website issues.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Personalized Store Development',
    desc: 'I plan your website around your products, business operations and customer purchasing preferences.',
  },
  {
    num: '02',
    title: 'Creative Brand Presentation',
    desc: 'I combine visual storytelling and thoughtful layouts to communicate what makes your products distinctive.',
  },
  {
    num: '03',
    title: 'Custom Shopify Functionality',
    desc: 'I develop personalized storefront features using Shopify Liquid and compatible applications.',
  },
  {
    num: '04',
    title: 'Subscription-Focused Experience',
    desc: 'I help customers understand recurring purchase options, delivery schedules and available account controls.',
  },
  {
    num: '05',
    title: 'Transparent Project Communication',
    desc: 'You receive clear project expectations, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Continued Technical Assistance',
    desc: 'I provide ongoing support for maintenance, feature development and future store improvements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, brand identity, target customers, shipping capabilities and business objectives.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I organize your collections, product variations, subscription requirements and customer shopping journey.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I develop a visual direction that reflects your brand and highlights your product stories.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure store functionality and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Testing & Optimization',
    desc: 'I review product variations, subscription selections, shipping conditions, mobile responsiveness and test transactions.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your website goes live after approval, followed by store management guidance and agreed post-launch assistance.',
  },
];

const HAWAII_ISLANDS = [
  {
    island: 'Oahu',
    cities: ['Honolulu', 'Kailua', 'Kapolei', 'Pearl City'],
  },
  {
    island: 'Maui',
    cities: ['Kahului', 'Kihei', 'Wailuku'],
  },
  {
    island: 'Hawaii Island',
    cities: ['Hilo', 'Kailua-Kona', 'Waimea'],
  },
  {
    island: 'Kauai',
    cities: ['Lihue', 'Kapaa', 'Princeville'],
  },
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Hawaii?',
    a: 'The cost depends on your product catalog, design requirements, subscription functionality and application integrations. I provide a personalized estimate after reviewing your business needs.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Hawaii business?',
    a: 'Yes. I work remotely with Hawaii businesses and provide direct communication, development previews and personalized technical assistance throughout the project.',
  },
  {
    q: '03. Can you build a Shopify subscription store?',
    a: 'Yes. I can configure subscription applications, recurring purchase options, delivery frequencies and compatible payment methods based on your business requirements.',
  },
  {
    q: '04. Can customers choose between one-time and subscription purchases?',
    a: 'Yes. I can display both purchasing options on eligible product pages with clear pricing, delivery intervals and subscription details.',
  },
  {
    q: '05. Can you develop an online store for a Hawaiian coffee brand?',
    a: 'Yes. I can create coffee stores featuring roast selections, grind preferences, product origins, tasting notes, sample collections and recurring delivery options.',
  },
  {
    q: '06. Can subscribers pause or change their upcoming deliveries?',
    a: 'Yes, depending on your selected subscription application. I can configure and test available customer controls for skipping deliveries, updating preferences and managing subscriptions.',
  },
  {
    q: '07. Can you configure shipping from Hawaii to the mainland United States?',
    a: 'Yes. I can help configure shipping zones, delivery destinations, product-specific shipping profiles and compatible carrier integrations based on your fulfillment capabilities.',
  },
  {
    q: '08. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop reusable theme sections, dynamic product templates, subscription displays and personalized storefront functionality using Shopify Liquid.',
  },
  {
    q: '09. Can you migrate my existing website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and essential website content, along with URL redirect planning. Existing subscriptions require a separate compatibility review.',
  },
  {
    q: "10. Can you improve my Shopify website's speed?",
    a: 'Yes. I review product photography, theme code, application scripts and loading behavior to identify performance issues and implement suitable improvements.',
  },
  {
    q: '11. Do you offer Shopify SEO services?',
    a: 'Yes. I optimize product pages, collection structures, metadata, internal links and technical website elements to support organic search visibility.',
  },
  {
    q: '12. Will I be able to manage subscriptions and products myself?',
    a: 'I provide guidance on managing products, reviewing subscription orders and using the available tools within Shopify and your selected subscription application.',
  },
  {
    q: '13. Do you provide Shopify maintenance after launch?',
    a: 'Yes. I offer ongoing technical assistance, application troubleshooting, subscription functionality reviews, theme modifications and additional development services.',
  },
];

export default function HawaiiShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hi-shp-anim', {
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
            className="hi-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Hawaii</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="hi-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Hawaii
              </div>

              <h1 className="hi-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Bring Your Island Brand to a{' '}
                <span className="text-volt-light dark:text-volt">Wider Audience</span>
              </h1>

              <div className="hi-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Hawaii businesses looking
                  to reach customers beyond their local communities and create lasting shopping
                  relationships.
                </p>
                <p>
                  From independent coffee roasters in Kona to lifestyle boutiques in Honolulu, I
                  build engaging online stores that make discovering, purchasing and reordering
                  products simple.
                </p>
              </div>

              <div className="hi-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 hi-shp-anim">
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
                        Independent Shopify Developer • Serving Hawaii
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
                      'Subscriptions',
                      'Specialty Coffee',
                      'Shopify Liquid',
                      'Mainland Shipping',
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
          <div className="lg:col-span-5 hi-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Hawaii Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              My Areas of Expertise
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

          <div className="lg:col-span-7 hi-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce websites, subscription functionality and customer-focused storefront
                design.
              </p>
              <p>
                Hawaii businesses have an opportunity to stay connected with customers long after
                they return home from visiting the islands.
              </p>
              <p>
                I help local retailers, specialty food brands and independent entrepreneurs create
                online shopping experiences that communicate their product stories and make repeat
                purchases convenient.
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
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Hawaii
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Personalized Shopify development solutions for launching, improving and maintaining
                your online business.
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
                className={`hi-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SUBSCRIPTION ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SUBSCRIPTION ECOMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Subscription Setup for Hawaii Businesses — Make Your Customers&apos;
                Favorite Products Easy to Reorder
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Products such as coffee, tea, specialty foods, skincare and wellness essentials are
                natural candidates for recurring purchases.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Hawaii businesses introduce subscription functionality that gives customers
                convenient purchasing options while simplifying recurring order management.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build My Subscription Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUBSCRIPTION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — SPECIALTY COFFEE STORE DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SPECIALTY COFFEE STORE DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                From Hawaiian Coffee Farms to Customers&apos; Doorsteps
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                A coffee brand&apos;s online store should help customers understand what makes each
                roast distinctive and choose the right coffee for their preferences.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify coffee stores that combine product education, visual storytelling
                and convenient purchasing functionality.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Coffee Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COFFEE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — CUSTOMER RETENTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CUSTOMER RETENTION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Keep Customers Connected After Their Visit
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a visitor discovering a locally roasted coffee during a vacation in Hawaii.
              They enjoy the product and want to continue purchasing it after returning home.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A well-designed Shopify store can make that possible through a convenient online
              ordering experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {RETENTION_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="hi-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I create storefront experiences that help local businesses maintain meaningful
            connections with customers wherever they live.
          </div>
        </div>
      </section>

      {/* 07 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine creative design, product storytelling and eCommerce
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
                className="hi-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — SHIPPING & FULFILLMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHIPPING &amp; FULFILLMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Simplify Shipping for Your Hawaii Online Store
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Shipping costs, delivery destinations and product restrictions can influence
                purchasing decisions.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Hawaii merchants configure Shopify shipping solutions that reflect their
                actual fulfillment capabilities and communicate important delivery information to
                customers.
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
            {SHIPPING_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 09 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Hawaii&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop customized eCommerce websites around the products you sell, the customers
              you serve and your fulfillment requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Every Shopping Decision Easier
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing from an unfamiliar online store often have questions about
                product quality, delivery, purchase options and returns.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I review your customer journey to identify unnecessary obstacles and improve the
                information available at important purchasing stages.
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
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — SHOPIFY STORE REDESIGN */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 hi-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Give Your Existing Online Store a Fresh Direction
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              As your product range grows, your existing website may become difficult to navigate,
              update or manage.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I provide Shopify store redesign services for Hawaii businesses looking to improve
              their visual identity and everyday eCommerce functionality.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I evaluate your existing website before recommending improvements, helping you
              preserve valuable functionality and prioritize the changes that matter most.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Redesign My Shopify Store ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 hi-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                What I Can Improve
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {REDESIGN_IMPROVEMENTS.map((item) => (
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

      {/* 12 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 hi-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Hawaii Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional online store can help independent retailers, local producers and
              creative entrepreneurs reach customers beyond their physical locations.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I offer flexible Shopify development solutions tailored to your product catalog,
              business priorities and available budget.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              As your customer base expands, you can introduce subscription functionality, loyalty
              programs, advanced product bundles and marketing automation.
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

          <div className="lg:col-span-6 hi-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Essential Features for Your Online Business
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

      {/* 13 — SHOPIFY MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Online Business Running Smoothly
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                An active eCommerce business requires regular attention to product information,
                subscription settings, application compatibility and storefront functionality.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to support your business after launch.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore Maintenance Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAINTENANCE_ITEMS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="hi-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the importance of product storytelling,
              customer convenience and reliable eCommerce functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="hi-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Your Local Business to a Complete Online Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="hi-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 16 — SERVICE LOCATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="hi-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE LOCATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Hawaii
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and eCommerce support to
              businesses throughout the Hawaiian Islands.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re expanding a coffee business in Kona or launching a lifestyle brand
              in Honolulu, I offer personalized development support through scheduled meetings,
              shared project previews and direct communication.
            </p>
          </div>

          <div className="hi-shp-anim grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HAWAII_ISLANDS.map((group) => (
              <CircleBox
                key={group.island}
                overlayClass="bg-volt/12"
                className="rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-volt-light dark:text-volt mb-3">
                  {group.island}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.cities.map((city) => (
                    <span
                      key={city}
                      className="px-3 py-1.5 rounded-lg bg-paper dark:bg-charcoal/60 border border-charcoal/10 dark:border-white/10 text-xs font-bold"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 17 — FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="hi-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Hawaii
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`hi-shp-anim rounded-2xl border transition-colors ${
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
        <div className="hi-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Bring Your Hawaii Business Closer to Customers Everywhere
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give customers a convenient way to discover your products, reconnect with your brand
            and enjoy their favorite purchases wherever they live. Whether you&apos;re launching a
            new Shopify website or introducing subscription functionality to an existing store,
            I&apos;m ready to help you create a shopping experience that supports your long-term
            business goals.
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
