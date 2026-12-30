import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Local Pickup & Delivery Setup',
  'Shopify Liquid Development',
  'eCommerce Performance Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create an inviting storefront with consistent branding, engaging product displays and responsive layouts that make browsing enjoyable across devices.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your online business for launch with organized products, collection structures, payment options, shipping configurations and essential store pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with custom navigation, promotional banners, editable homepage sections and flexible product templates.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Build dynamic storefront components, personalized product pages and custom shopping functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing website with improved navigation, modern product layouts and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer your existing online store to Shopify with organized product migration, supported customer records and carefully planned URL redirects.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance through image optimization, theme code improvements and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect scheduling applications, inventory management systems, customer reviews, email marketing and fulfillment tools with your Shopify store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility through product optimization, collection descriptions, metadata, internal linking and technical SEO enhancements.',
  },
];

const PICKUP_FEATURES = [
  {
    num: '01',
    title: 'Store Pickup Configuration',
    desc: 'Allow customers to collect eligible online orders from your physical store or designated pickup locations.',
  },
  {
    num: '02',
    title: 'Pickup Date & Time Selection',
    desc: 'Introduce available collection dates and time slots through suitable scheduling applications.',
  },
  {
    num: '03',
    title: 'Multiple Pickup Locations',
    desc: 'Help customers choose an eligible pickup point based on location and inventory availability.',
  },
  {
    num: '04',
    title: 'Order Cutoff Times',
    desc: 'Configure supported ordering deadlines to give your team sufficient preparation time.',
  },
  {
    num: '05',
    title: 'Local Delivery Zones',
    desc: 'Organize delivery availability around supported postal codes, service areas and order requirements.',
  },
  {
    num: '06',
    title: 'Customer Notifications',
    desc: 'Configure order confirmations, pickup instructions and ready-for-collection notifications.',
  },
];

const FARM_FOOD_FEATURES = [
  {
    num: '01',
    title: 'Seasonal Product Collections',
    desc: 'Organize fresh produce and specialty products around current availability and seasonal releases.',
  },
  {
    num: '02',
    title: 'Weekly Product Boxes',
    desc: 'Offer curated selections of vegetables, baked goods or locally produced items through suitable purchasing options.',
  },
  {
    num: '03',
    title: 'Preorder Functionality',
    desc: 'Accept advance orders for upcoming harvests, limited production batches and seasonal products.',
  },
  {
    num: '04',
    title: 'Package & Quantity Options',
    desc: 'Allow customers to select available weights, package sizes and product combinations.',
  },
  {
    num: '05',
    title: 'Product Availability Updates',
    desc: 'Display current inventory, sold-out products and upcoming availability information.',
  },
  {
    num: '06',
    title: 'Subscription Ordering',
    desc: 'Introduce supported recurring purchases for eligible weekly or monthly product selections.',
  },
];

const PICKUP_JOURNEY_STEPS = [
  {
    step: '01',
    title: "Browse This Week's Products",
    desc: 'Customers explore available produce, seasonal items and prepared product bundles.',
  },
  {
    step: '02',
    title: 'Build an Order',
    desc: 'They select quantities, package sizes and additional products.',
  },
  {
    step: '03',
    title: 'Choose a Pickup Location',
    desc: 'Customers select an available farm shop, market stand or collection point.',
  },
  {
    step: '04',
    title: 'Reserve a Time Slot',
    desc: 'Available pickup windows help customers plan their visit and help the business manage preparation capacity.',
  },
  {
    step: '05',
    title: 'Receive Collection Instructions',
    desc: 'Customers receive their order details, pickup location and collection instructions.',
  },
];

const FULFILLMENT_METHODS = [
  {
    tag: 'LOCAL PICKUP',
    title: 'Order Online. Collect Nearby.',
    points: [
      'Designated Pickup Locations',
      'Available Collection Windows',
      'Pickup Instructions',
      'Order Preparation Notifications',
      'Location-Based Availability',
    ],
  },
  {
    tag: 'LOCAL DELIVERY',
    title: 'Bring Products to Nearby Customers.',
    points: [
      'Postal Code Eligibility',
      'Delivery Area Configuration',
      'Minimum Order Requirements',
      'Scheduled Delivery Options',
      'Delivery Instructions',
    ],
  },
  {
    tag: 'NATIONWIDE SHIPPING',
    title: 'Reach Customers Beyond Your Local Market.',
    points: [
      'Shipping Zone Configuration',
      'Weight-Based Shipping Rates',
      'Product-Specific Shipping Profiles',
      'Compatible Carrier Integration',
      'Order Tracking Notifications',
    ],
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifts & Subscriptions',
    desc: 'A premium shopping experience featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'An inviting storefront presenting candles, room sprays and body care products through consistent visual branding.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '03',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion website featuring editorial photography, interactive product variations and carefully organized collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '04',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated fragrance experience featuring curated discovery sets and detailed product presentation.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Farm Shops & Agricultural Producers',
    desc: 'Seasonal inventory, produce boxes, scheduled pickup and advance ordering.',
  },
  {
    num: '02',
    title: 'Bakeries & Specialty Food Stores',
    desc: 'Flavor selections, custom orders, preparation deadlines and collection scheduling.',
  },
  {
    num: '03',
    title: 'Agricultural Equipment Suppliers',
    desc: 'Technical product catalogs, equipment compatibility and replacement part searches.',
  },
  {
    num: '04',
    title: 'Local Retail & General Merchandise',
    desc: 'Organized product categories, location-based availability and convenient pickup options.',
  },
  {
    num: '05',
    title: 'Handmade & Artisan Products',
    desc: 'Personalized orders, craftsmanship stories and custom product selections.',
  },
  {
    num: '06',
    title: 'Home & Garden',
    desc: 'Seasonal collections, product specifications and local fulfillment configurations.',
  },
  {
    num: '07',
    title: 'Fashion & Boutique Stores',
    desc: 'Size guides, color variations, outfit recommendations and promotional collections.',
  },
  {
    num: '08',
    title: 'Wholesale & Distribution',
    desc: 'Bulk purchasing, commercial pricing, customer accounts and quick reordering tools.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Product Availability',
    desc: 'Help customers identify available products, upcoming releases and sold-out items.',
  },
  {
    num: '02',
    title: 'Visible Fulfillment Information',
    desc: 'Communicate pickup locations, delivery coverage and shipping conditions before checkout.',
  },
  {
    num: '03',
    title: 'Simplified Product Selection',
    desc: 'Organize variations, quantities and package options around familiar purchasing decisions.',
  },
  {
    num: '04',
    title: 'Mobile-Friendly Ordering',
    desc: 'Improve navigation, date selectors, product galleries and purchasing controls across smaller screens.',
  },
  {
    num: '05',
    title: 'Transparent Order Review',
    desc: 'Make it easy to confirm selected products, quantities and available fulfillment details.',
  },
  {
    num: '06',
    title: 'Repeat Purchase Opportunities',
    desc: 'Introduce convenient reordering, relevant product recommendations and subscription options.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Website Layouts',
  'Complicated Product Categories',
  'Confusing Pickup Options',
  'Unclear Delivery Information',
  'Poor Mobile Shopping Experiences',
  'Inconsistent Product Presentation',
  'Slow-Loading Collection Pages',
  'Difficult Store Management',
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Custom Product Page Layouts',
  'Payment Gateway Configuration',
  'Local Pickup Configuration',
  'Shipping and Delivery Settings',
  'Customer Review Integration',
  'Basic SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Seasonal Product Management',
    desc: 'Introduce new collections, update product availability and organize discontinued items.',
  },
  {
    num: '02',
    title: 'Pickup Schedule Updates',
    desc: 'Adjust supported collection windows, holiday schedules and preparation deadlines.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and test compatibility with existing customizations.',
  },
  {
    num: '04',
    title: 'Application Troubleshooting',
    desc: 'Resolve scheduling conflicts, integration issues and application-related problems.',
  },
  {
    num: '05',
    title: 'Website Performance',
    desc: 'Review loading behavior and identify opportunities to improve storefront efficiency.',
  },
  {
    num: '06',
    title: 'Technical Support',
    desc: 'Address product selection errors, broken layouts, navigation problems and ordering issues.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Oriented Development',
    desc: 'I plan your Shopify website around how your business accepts, prepares and fulfills customer orders.',
  },
  {
    num: '02',
    title: 'Personalized Storefront Design',
    desc: 'I create professional layouts that communicate your brand identity and highlight your products.',
  },
  {
    num: '03',
    title: 'Custom Shopify Functionality',
    desc: 'I develop additional features using Shopify Liquid and compatible eCommerce applications.',
  },
  {
    num: '04',
    title: 'Easy Store Management',
    desc: 'I create editable sections and organized product structures that simplify everyday updates.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project expectations, regular progress updates and opportunities to review your website.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I provide continued assistance with store maintenance, functionality improvements and future expansion.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Consultation',
    desc: 'We discuss your products, customers, operating schedule and preferred fulfillment methods.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I organize your product collections, navigation, delivery coverage and pickup requirements.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I develop a visual direction that reflects your brand and makes online shopping convenient.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure store settings and integrate the required applications.',
  },
  {
    step: '05',
    title: 'Order Testing',
    desc: 'I test product selections, collection schedules, delivery eligibility, mobile functionality and sample transactions.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by guidance on managing inventory, customer orders and pickup schedules.',
  },
];

const IA_CITIES = [
  'Des Moines',
  'Cedar Rapids',
  'Davenport',
  'Sioux City',
  'Iowa City',
  'West Des Moines',
  'Ankeny',
  'Ames',
  'Waterloo',
  'Council Bluffs',
  'Dubuque',
  'Cedar Falls',
  'Marion',
  'Bettendorf',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Iowa?',
    a: 'The cost depends on your product catalog, website design, pickup requirements and custom functionality. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Iowa business?',
    a: 'Yes. I work remotely with Iowa businesses and provide personalized development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you set up local pickup on my Shopify store?',
    a: 'Yes. I can configure eligible pickup locations, product availability, collection instructions and customer notifications.',
  },
  {
    q: '04. Can customers choose a pickup date and time?',
    a: 'Yes. I can integrate compatible scheduling applications that allow customers to select available collection dates and time slots.',
  },
  {
    q: '05. Can I limit the number of orders accepted per pickup window?',
    a: 'Yes. Suitable scheduling applications can support capacity limits, preparation deadlines and available collection windows.',
  },
  {
    q: '06. Can you build a Shopify website for a farm or bakery?',
    a: 'Yes. I develop Shopify stores with seasonal products, custom ordering options, preorder functionality, scheduled pickup and local delivery configurations.',
  },
  {
    q: '07. Can Shopify support local pickup and nationwide shipping together?',
    a: 'Yes. I can configure eligible products and fulfillment options based on your inventory locations, shipping coverage and business requirements.',
  },
  {
    q: '08. Can you create weekly subscription boxes for my products?',
    a: 'Yes. I can integrate suitable subscription applications and configure recurring product selections, delivery intervals and customer management options.',
  },
  {
    q: '09. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop editable storefront sections, personalized product templates and custom shopping features using Shopify Liquid.',
  },
  {
    q: '10. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your store's visual design, navigation, mobile usability, product presentation and ordering functionality.",
  },
  {
    q: '11. Can you migrate my WooCommerce store to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and existing website content, including URL redirect planning.',
  },
  {
    q: '12. Do you offer Shopify SEO and speed optimization?',
    a: 'Yes. I optimize product pages, collection structures, website assets, metadata and technical elements to support search visibility and storefront performance.',
  },
  {
    q: '13. Will I be able to manage my store independently?',
    a: 'Yes. I provide guidance on updating products, managing inventory, processing orders and maintaining supported pickup and delivery schedules.',
  },
  {
    q: '14. Do you provide ongoing Shopify maintenance?',
    a: 'Yes. I offer continued technical support, seasonal updates, application troubleshooting, theme modifications and additional development services.',
  },
];

export default function IowaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ia-shp-anim', {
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
            className="ia-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Iowa</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ia-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Iowa
              </div>

              <h1 className="ia-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Connect Your Local Business With{' '}
                <span className="text-volt-light dark:text-volt">Online Customers</span>
              </h1>

              <div className="ia-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Iowa businesses that want
                  to simplify online ordering, reach new customers and bring their local shopping
                  experience online.
                </p>
                <p>
                  From independent retailers in Des Moines to farm shops in Cedar Rapids, I create
                  responsive eCommerce stores that make ordering, scheduling and collecting
                  purchases convenient.
                </p>
              </div>

              <div className="ia-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 ia-shp-anim">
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
                        Independent Shopify Developer • Serving Iowa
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
                      'Local Pickup',
                      'Local Delivery',
                      'Farm & Food Stores',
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
          <div className="lg:col-span-5 ia-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Iowa Businesses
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

          <div className="lg:col-span-7 ia-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce design, local shopping solutions and Shopify store optimization.
              </p>
              <p>
                I understand that many Iowa businesses serve customers through physical stores,
                local pickup locations and online delivery channels.
              </p>
              <p>
                I help bring these purchasing options together through thoughtfully designed Shopify
                websites that make shopping easier for customers and order management more
                efficient for business owners.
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
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Iowa
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Personalized Shopify solutions for businesses launching their first online store or
                improving an established eCommerce website.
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
                className={`ia-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — LOCAL PICKUP & DELIVERY */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                LOCAL PICKUP &amp; DELIVERY
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Local Pickup Setup for Iowa Businesses — Let Customers Order Online and
                Collect Locally
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Local pickup gives customers the flexibility to shop online while collecting their
                purchases from a convenient location.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Iowa businesses configure Shopify pickup and delivery experiences around
                their operating hours, inventory availability and fulfillment capabilities.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Set Up Local Pickup ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PICKUP_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — FARM & SPECIALTY FOOD ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FARM &amp; SPECIALTY FOOD ECOMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Bring Your Farm Products to the Online Market
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing fresh produce, baked goods and locally made products need
                clear information about availability, preparation and collection times.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify food stores that help producers communicate these details
                throughout the shopping experience.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build Your Online Farm Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FARM_FOOD_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — A PRACTICAL ORDERING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              A PRACTICAL ORDERING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Weekly Availability to Scheduled Pickup
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine an Iowa farm shop offering fresh vegetables, homemade preserves and weekly
              produce boxes. The business accepts online orders throughout the week and prepares
              them for Saturday collection.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A customized Shopify store can organize this purchasing process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {PICKUP_JOURNEY_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="ia-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ia-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            This approach can help reduce manual scheduling, clarify customer expectations and
            organize weekly fulfillment.
          </div>
        </div>
      </section>

      {/* 07 — FLEXIBLE SHOPPING OPTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              FLEXIBLE SHOPPING OPTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Give Customers More Ways to Shop
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I help businesses organize different purchasing and fulfillment methods within a
              convenient Shopify shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {FULFILLMENT_METHODS.map((method) => (
              <CircleBox
                key={method.tag}
                overlayClass="bg-volt/12"
                className="ia-shp-anim rounded-3xl p-7 sm:p-8 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ia-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Each fulfillment method is configured according to your products, Shopify environment
            and available delivery services.
          </div>
        </div>
      </section>

      {/* 08 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine creative website design, organized product presentation and
                customer-friendly shopping functionality.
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
                className="ia-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="ia-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Iowa&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize online stores around your products, customers and everyday business
              operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ia-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Online Ordering More Convenient
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                A customer may find the perfect product but leave your website because delivery
                availability, collection times or ordering requirements are unclear.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I review your Shopify storefront to identify these purchasing obstacles and improve
                the customer experience.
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
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 ia-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Make Your Existing Store Work Better
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              As your business expands, your website may need additional functionality, better
              product organization or a more convenient ordering experience.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I provide Shopify store redesign services for Iowa businesses looking to improve
              their existing online presence.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I evaluate your existing website and recommend improvements based on customer needs,
              technical requirements and your available budget.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Request a Website Review ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 ia-shp-anim">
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
          <div className="lg:col-span-6 ia-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Iowa Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Your first online store should provide the features you need to begin selling without
              unnecessary development expenses.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help independent retailers, family-owned businesses and local entrepreneurs
              establish a professional Shopify presence with room for future expansion.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced scheduling, recurring orders, marketing automation and additional
              integrations can be introduced as your business grows.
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

          <div className="lg:col-span-6 ia-shp-anim">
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

      {/* 13 — SHOPIFY MAINTENANCE SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ia-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Ready for the Next Order
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Businesses that manage seasonal products, collection schedules and changing
                inventory need a storefront that remains accurate throughout the year.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Iowa businesses manage these
                updates.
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
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ia-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands how website design, purchasing
              functionality and fulfillment requirements work together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ia-shp-anim max-w-3xl mb-10">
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
                className="ia-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ia-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Iowa
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and eCommerce support to
              businesses throughout Iowa.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a local food store in Cedar Rapids or expanding a
              retail business in Des Moines, I offer personalized collaboration through online
              consultations, shared development previews and direct communication.
            </p>
          </div>

          <div className="ia-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {IA_CITIES.map((city) => (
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
        <div className="ia-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Iowa
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ia-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ia-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Bring the Convenience of Online Shopping to Your Local Business
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers an easier way to discover products, place orders and choose how
            they receive their purchases. Whether you&apos;re launching an Iowa-based online store
            or improving your existing retail operations, I can help you build a Shopify website
            that works for your customers and your team.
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
