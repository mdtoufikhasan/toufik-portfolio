import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Delivery Date & Shipping Setup',
  'Shopify Liquid Development',
  'eCommerce Experience Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create an inviting storefront with engaging product imagery, consistent branding and intuitive layouts that make shopping convenient across devices.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your online business for launch with organized product collections, payment methods, shipping configurations and essential website pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with custom navigation menus, promotional banners, interactive product sections and flexible homepage layouts.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Build dynamic product templates, personalized purchasing features and reusable storefront components using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Modernize your existing website with improved visual presentation, simplified product navigation and a smoother mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your products, collections, supported customer records and essential website content to Shopify with organized data transfers and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance through image optimization, efficient theme code and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect delivery scheduling, shipping management, customer reviews, email marketing and inventory applications with your Shopify store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility through optimized product descriptions, collection pages, metadata, internal linking and technical SEO enhancements.',
  },
];

const DELIVERY_SCHEDULING = [
  {
    num: '01',
    title: 'Delivery Date Selection',
    desc: 'Allow customers to choose eligible delivery dates using compatible scheduling applications.',
  },
  {
    num: '02',
    title: 'Order Cutoff Times',
    desc: 'Configure supported ordering deadlines based on your preparation and dispatch schedules.',
  },
  {
    num: '03',
    title: 'Unavailable Date Management',
    desc: 'Restrict holidays, non-operational days and other unavailable fulfillment dates.',
  },
  {
    num: '04',
    title: 'Delivery Capacity Limits',
    desc: 'Manage supported daily order limits to help your team prepare and dispatch products efficiently.',
  },
  {
    num: '05',
    title: 'Location-Based Availability',
    desc: 'Display eligible delivery options according to supported destinations and shipping requirements.',
  },
  {
    num: '06',
    title: 'Delivery Confirmation',
    desc: 'Provide customers with relevant scheduling information and order updates.',
  },
];

const SEAFOOD_FEATURES = [
  {
    num: '01',
    title: 'Product Weight & Quantity Selection',
    desc: 'Display available package weights, serving quantities and purchasing options clearly.',
  },
  {
    num: '02',
    title: 'Fresh & Frozen Collections',
    desc: 'Organize products by preparation type, storage requirements and available shipping methods.',
  },
  {
    num: '03',
    title: 'Seafood Combination Boxes',
    desc: 'Create curated selections, family packages and customizable product bundles.',
  },
  {
    num: '04',
    title: 'Product Preparation Information',
    desc: 'Present supplier-approved preparation instructions, storage guidance and relevant product details.',
  },
  {
    num: '05',
    title: 'Shipping Availability',
    desc: 'Communicate eligible destinations, processing requirements and estimated arrival windows.',
  },
  {
    num: '06',
    title: 'Seasonal Product Updates',
    desc: 'Manage limited availability, upcoming inventory and seasonal product releases.',
  },
];

const DINNER_STEPS = [
  {
    step: '01',
    title: 'Select the Products',
    desc: 'Customers explore available seafood selections, package sizes and serving information.',
  },
  {
    step: '02',
    title: 'Choose a Package',
    desc: 'They select an individual product, family-sized package or curated seafood box.',
  },
  {
    step: '03',
    title: 'Check Delivery Eligibility',
    desc: "The storefront displays supported shipping options for the customer's destination.",
  },
  {
    step: '04',
    title: 'Select an Available Date',
    desc: 'Customers choose an eligible delivery date based on processing schedules and carrier availability.',
  },
  {
    step: '05',
    title: 'Review the Order',
    desc: 'The selected products, shipping method, estimated arrival date and relevant instructions appear in the order summary.',
  },
];

const SHIPPING_PROFILES = [
  {
    tag: 'PERISHABLE PRODUCTS',
    title: 'For fresh and time-sensitive orders.',
    points: [
      'Restricted Shipping Destinations',
      'Eligible Express Delivery Options',
      'Dispatch Cutoff Times',
      'Available Delivery Dates',
      'Product Handling Information',
    ],
  },
  {
    tag: 'STANDARD PRODUCTS',
    title: 'For merchandise and non-perishable items.',
    points: [
      'Standard Shipping Rates',
      'Weight-Based Shipping Options',
      'Free Shipping Thresholds',
      'Tracking Notifications',
      'Estimated Delivery Information',
    ],
  },
  {
    tag: 'LOCAL ORDERS',
    title: 'For customers within your service area.',
    points: [
      'Local Pickup Locations',
      'Scheduled Collection Windows',
      'Local Delivery Zones',
      'Order Preparation Notifications',
      'Collection Instructions',
    ],
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifts & Subscriptions',
    desc: 'A premium storefront featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'An inviting shopping experience showcasing candles, room sprays and body care products through cohesive visual branding.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated eCommerce website designed around fragrance discovery, individual scents and curated product collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion storefront featuring editorial photography, interactive color selections and organized clothing collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Seafood & Coastal Products',
    desc: 'Delivery scheduling, product weight selections, combination boxes and destination-based shipping.',
  },
  {
    num: '02',
    title: 'Specialty Food & Gourmet Products',
    desc: 'Flavor variations, gift packages, recurring purchases and seasonal inventory.',
  },
  {
    num: '03',
    title: 'Outdoor & Adventure Equipment',
    desc: 'Product comparisons, technical specifications, equipment categories and compatible accessories.',
  },
  {
    num: '04',
    title: 'Handmade & Artisan Goods',
    desc: 'Craftsmanship stories, personalized products and made-to-order functionality.',
  },
  {
    num: '05',
    title: 'Gift & Souvenir Shops',
    desc: 'Occasion-based collections, gift messages, customized bundles and online reordering.',
  },
  {
    num: '06',
    title: 'Home Décor & Furniture',
    desc: 'Product dimensions, material selections, room-based collections and delivery information.',
  },
  {
    num: '07',
    title: 'Fashion & Coastal Lifestyle',
    desc: 'Interactive lookbooks, seasonal collections, size guides and product variations.',
  },
  {
    num: '08',
    title: 'Coffee & Beverage Brands',
    desc: 'Subscription purchases, flavor profiles, sampler boxes and recurring delivery options.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Product Availability',
    desc: 'Help customers distinguish between available, seasonal and temporarily unavailable products.',
  },
  {
    num: '02',
    title: 'Visible Shipping Information',
    desc: 'Display relevant delivery requirements, shipping restrictions and estimated processing times.',
  },
  {
    num: '03',
    title: 'Convenient Product Selection',
    desc: 'Organize package sizes, quantities and product variations in an easy-to-understand format.',
  },
  {
    num: '04',
    title: 'Transparent Order Summaries',
    desc: 'Help customers review their selected products, delivery preferences and applicable charges.',
  },
  {
    num: '05',
    title: 'Mobile-Friendly Scheduling',
    desc: 'Make calendar controls, product selectors and purchasing buttons convenient across smaller screens.',
  },
  {
    num: '06',
    title: 'Customer Confidence',
    desc: 'Integrate authentic reviews, product information, shipping policies and accessible purchasing guidance.',
  },
];

const RETENTION_FEATURES = [
  {
    num: '01',
    title: 'Quick Reordering',
    desc: 'Help returning customers locate previously purchased products and familiar collections.',
  },
  {
    num: '02',
    title: 'Subscription Functionality',
    desc: 'Introduce recurring purchases for eligible specialty foods, beverages and replenishment products.',
  },
  {
    num: '03',
    title: 'Seasonal Notifications',
    desc: 'Connect marketing applications that notify interested customers when seasonal products return.',
  },
  {
    num: '04',
    title: 'Personalized Recommendations',
    desc: 'Introduce complementary products based on relevant collections and customer preferences.',
  },
  {
    num: '05',
    title: 'Customer Loyalty Programs',
    desc: 'Integrate compatible reward systems that recognize repeat purchases and customer engagement.',
  },
  {
    num: '06',
    title: 'Gift Delivery Options',
    desc: 'Allow customers to send selected products to friends and family with supported gift messages and scheduling options.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Website Layouts',
  'Complicated Collection Navigation',
  'Confusing Delivery Options',
  'Inconsistent Product Information',
  'Difficult Mobile Date Selection',
  'Slow-Loading Product Pages',
  'Unclear Product Availability',
  'Complicated Shopping Cart Experiences',
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Personalized Product Templates',
  'Payment Gateway Configuration',
  'Shipping and Delivery Setup',
  'Local Pickup Configuration',
  'Customer Review Integration',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Seasonal Catalog Management',
    desc: 'Update product availability, introduce new collections and organize discontinued products.',
  },
  {
    num: '02',
    title: 'Delivery Calendar Updates',
    desc: 'Adjust supported delivery dates, holiday restrictions and order cutoff times.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review Shopify theme updates and maintain compatibility with custom storefront features.',
  },
  {
    num: '04',
    title: 'Application Troubleshooting',
    desc: 'Resolve scheduling conflicts, shipping application errors and integration issues.',
  },
  {
    num: '05',
    title: 'Performance Monitoring',
    desc: 'Review loading behavior and identify opportunities to improve website efficiency.',
  },
  {
    num: '06',
    title: 'Technical Support',
    desc: 'Address broken layouts, product selection errors, navigation problems and purchasing issues.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Focused Development',
    desc: 'I plan your Shopify website around your products, customer expectations and fulfillment capabilities.',
  },
  {
    num: '02',
    title: 'Custom Shopify Functionality',
    desc: 'I develop personalized storefront features using Shopify Liquid and compatible eCommerce applications.',
  },
  {
    num: '03',
    title: 'Customer-Friendly Design',
    desc: 'I make product information, purchasing options and delivery requirements easy to understand.',
  },
  {
    num: '04',
    title: 'Flexible Store Management',
    desc: 'I create editable storefront sections that simplify routine product and seasonal updates.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clearly defined project requirements, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Assistance',
    desc: 'I offer continued support for store maintenance, functionality improvements and future development.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, customers, seasonal availability and delivery requirements.',
  },
  {
    step: '02',
    title: 'Fulfillment Planning',
    desc: 'I review shipping destinations, preparation schedules, pickup options and delivery restrictions.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I create visually engaging layouts that showcase your products and simplify purchasing decisions.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure shipping functionality and integrate the required applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test product selections, delivery calendars, unavailable dates, shipping conditions and mobile shopping functionality.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your website goes live after approval, followed by guidance on managing products, updating delivery schedules and processing orders.',
  },
];

const ME_CITIES = [
  'Portland',
  'Bangor',
  'Lewiston',
  'South Portland',
  'Auburn',
  'Biddeford',
  'Augusta',
  'Saco',
  'Westbrook',
  'Brunswick',
  'Bar Harbor',
  'Kennebunk',
  'Rockland',
  'Waterville',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Maine?',
    a: 'The cost depends on your product catalog, design requirements, shipping configurations and custom functionality. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Maine business?',
    a: 'Yes. I work remotely with Maine businesses and provide personalized Shopify development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you add a delivery date selector to Shopify?',
    a: 'Yes. I can integrate compatible delivery scheduling applications that allow customers to select eligible dates based on your fulfillment schedule.',
  },
  {
    q: '04. Can you develop a Shopify website for a seafood business?',
    a: 'Yes. I develop specialty food stores with product weight selections, package variations, delivery scheduling and product-specific shipping configurations.',
  },
  {
    q: '05. Can I block delivery dates during holidays?',
    a: 'Yes. Compatible scheduling applications can support unavailable dates, holiday restrictions, preparation periods and recurring non-delivery days.',
  },
  {
    q: '06. Can customers select different shipping methods for different products?',
    a: 'I can configure appropriate shipping profiles and test mixed-product orders based on your fulfillment requirements and available shipping integrations.',
  },
  {
    q: '07. Can Shopify support both local pickup and nationwide delivery?',
    a: 'Yes. I can configure local pickup, supported delivery zones and nationwide shipping options according to your product eligibility and business requirements.',
  },
  {
    q: '08. Can you configure order cutoff times?',
    a: 'Yes. I can introduce supported ordering deadlines that account for preparation time, dispatch schedules and eligible delivery dates.',
  },
  {
    q: '09. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create dynamic product templates, editable storefront sections, personalized purchasing features and interactive shopping components.',
  },
  {
    q: '10. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your website's appearance, product organization, navigation, mobile usability and delivery selection experience.",
  },
  {
    q: '11. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and existing website content, including URL redirect planning.',
  },
  {
    q: '12. Do you offer Shopify SEO and speed optimization?',
    a: 'Yes. I optimize product pages, collection structures, metadata, images and technical website elements to support organic search visibility and loading performance.',
  },
  {
    q: '13. Will I be able to manage delivery dates myself?',
    a: 'Yes. I provide practical guidance on managing supported delivery calendars, unavailable dates, order schedules and general store settings.',
  },
  {
    q: "14. Can you guarantee delivery on a customer's selected date?",
    a: 'Delivery depends on your fulfillment process and shipping carrier. I configure scheduling rules and customer-facing information to communicate available dates and delivery expectations accurately.',
  },
  {
    q: '15. Do you provide ongoing Shopify maintenance services?',
    a: 'Yes. I offer technical troubleshooting, seasonal updates, delivery functionality reviews, application management and additional development assistance.',
  },
];

export default function MaineShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.me-shp-anim', {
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
            className="me-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Maine</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="me-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Maine
              </div>

              <h1 className="me-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Deliver a Better Shopping Experience{' '}
                <span className="text-volt-light dark:text-volt">From Store to Door</span>
              </h1>

              <div className="me-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Maine businesses looking to
                  showcase their products, simplify online ordering and reach customers across the
                  country.
                </p>
                <p>
                  From specialty seafood retailers in Portland to independent gift shops in Bar
                  Harbor, I create responsive eCommerce stores that make purchasing and delivery
                  planning convenient.
                </p>
              </div>

              <div className="me-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 me-shp-anim">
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
                        Independent Shopify Developer • Serving Maine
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
                      'Delivery Scheduling',
                      'Seafood & Coastal',
                      'Perishable Shipping',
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
          <div className="lg:col-span-5 me-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Maine Businesses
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

          <div className="lg:col-span-7 me-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce websites, delivery scheduling and storefront optimization.
              </p>
              <p>
                I understand that businesses selling fresh products, handmade goods and seasonal
                collections often need greater flexibility in how customers place and receive their
                orders.
              </p>
              <p>
                I combine thoughtful website design with practical shopping functionality to create
                online stores that reflect your brand and support your everyday fulfillment
                requirements.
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
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Maine
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Personalized Shopify development solutions for launching, managing and expanding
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
                className={`me-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — DELIVERY SCHEDULING SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                DELIVERY SCHEDULING SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Delivery Date Setup for Maine Businesses — Give Customers Greater Control
                Over Their Deliveries
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing fresh seafood, specialty foods and time-sensitive gifts often
                need their orders to arrive within a particular delivery window.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Maine businesses configure Shopify delivery scheduling experiences that
                communicate availability and accommodate operational requirements.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Set Up My Delivery Schedule ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DELIVERY_SCHEDULING.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — SEAFOOD ECOMMERCE DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SEAFOOD ECOMMERCE DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Websites for Seafood &amp; Specialty Food Businesses — Bring Maine&apos;s
                Coastal Products to Online Customers
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Selling seafood online requires clear product information, convenient package
                selections and carefully communicated delivery expectations.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify storefronts that help seafood businesses present their products
                professionally and simplify time-sensitive ordering.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build Your Specialty Food Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEAFOOD_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — A PRACTICAL SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              A PRACTICAL SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Help Customers Plan a Special Dinner
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a Portland-based seafood retailer receiving an online order from a customer
              planning a family dinner for Saturday evening. The customer needs to understand which
              products are available, how much to order and when the shipment is expected to arrive.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A customized Shopify purchasing experience can guide them through every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {DINNER_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="me-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            This experience helps customers understand delivery expectations before completing their
            purchases.
          </div>
        </div>
      </section>

      {/* 07 — SHIPPING & FULFILLMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHIPPING &amp; FULFILLMENT
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Flexible Shipping Options for Different Products
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Every product has different packaging, handling and delivery requirements. A
              structured Shopify shipping setup helps customers understand their available options
              before placing an order.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {SHIPPING_PROFILES.map((profile) => (
              <CircleBox
                key={profile.tag}
                overlayClass="bg-volt/12"
                className="me-shp-anim rounded-3xl p-7 sm:p-8 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                  {profile.tag}
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-5">{profile.title}</h3>
                <div className="space-y-2.5">
                  {profile.points.map((pt) => (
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

          <div className="me-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I configure each fulfillment method according to your actual shipping capabilities,
            product requirements and available Shopify integrations.
          </div>
        </div>
      </section>

      {/* 08 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine creative design, organized product presentation and
                customer-friendly functionality across different eCommerce industries.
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
                className="me-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Maine&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop personalized Shopify websites around your products, customer preferences and
              fulfillment requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Delivery Information Part of the Shopping Experience
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing time-sensitive products may hesitate when shipping costs,
                availability or expected arrival dates are unclear.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify conversion optimization services that help address these concerns
                throughout the purchasing journey.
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
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — CUSTOMER RETENTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CUSTOMER RETENTION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Make It Easy to Order Again
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Customers who enjoy your products should have a convenient way to purchase them again
              throughout the year.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop Shopify features that help businesses maintain customer relationships and
              encourage repeat purchases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RETENTION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 12 — SHOPIFY STORE REDESIGN */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 me-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Give Your Existing Store a Better Shopping Experience
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Your website should evolve as your product selection, shipping requirements and
              customer expectations change.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I provide Shopify store redesign services for Maine businesses looking to improve
              their online storefronts.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I review your existing website before recommending changes, helping you preserve
              useful functionality and prioritize the improvements that matter most.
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

          <div className="lg:col-span-6 me-shp-anim">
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

      {/* 13 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 me-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Maine Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional online store can help local producers, independent retailers and
              family-owned businesses continue serving customers beyond their physical locations.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I offer flexible Shopify development solutions tailored to your available budget and
              business priorities.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced scheduling, product subscriptions, custom shipping functionality and
              marketing integrations can be introduced as your business grows.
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

          <div className="lg:col-span-6 me-shp-anim">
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

      {/* 14 — SHOPIFY MAINTENANCE SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Prepared for Changing Seasons
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Seasonal inventory, holiday shipping schedules and changing product availability
                require regular website updates.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Maine businesses manage these
                changes efficiently.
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
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 15 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands how storefront design, product
              presentation and delivery functionality influence the customer experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 16 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Build Your Shopify Website
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="me-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 17 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="me-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Maine
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Maine.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re expanding a seafood business in Portland or launching an
              independent retail store in Bangor, I offer personalized collaboration through
              scheduled meetings, shared development previews and direct communication.
            </p>
          </div>

          <div className="me-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {ME_CITIES.map((city) => (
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

      {/* 18 — FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="me-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Maine
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`me-shp-anim rounded-2xl border transition-colors ${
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

      {/* 19 — FINAL CALL TO ACTION */}
      <section className="w-full">
        <div className="me-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Make Online Ordering Easier From Start to Finish
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers a convenient way to discover your products, select suitable
            delivery options and complete their purchases with confidence. Whether you&apos;re
            launching a Maine-based specialty food business or improving an established Shopify
            store, I can help you create an online shopping experience that supports your customers
            and simplifies fulfillment.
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
