import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'B2B & Wholesale Development',
  'Shopify Liquid Programming',
  'eCommerce Performance Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a professional storefront with consistent branding, intuitive navigation and responsive layouts that showcase your products effectively.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Get your online business ready for launch with organized product collections, payment configuration, shipping options and essential store settings.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Customize your existing theme with advanced navigation menus, personalized product layouts, promotional banners and flexible content sections.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Extend your storefront functionality with dynamic product templates, custom purchasing features and reusable theme components.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Transform an outdated website into a modern shopping experience with improved product discovery, navigation and mobile usability.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your existing eCommerce business to Shopify with carefully planned product transfers, supported customer data migration and URL redirects.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront loading performance through image optimization, theme code improvements and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect inventory management, accounting, customer reviews, marketing automation and fulfillment applications with your online store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Strengthen your organic search foundation with optimized product pages, collection structures, metadata, internal linking and technical SEO.',
  },
];

const B2B_FEATURES = [
  {
    num: '01',
    title: 'Business Customer Accounts',
    desc: 'Organize approved companies, purchasing contacts and available account information.',
  },
  {
    num: '02',
    title: 'Customer-Specific Catalogs',
    desc: 'Display relevant product collections and purchasing options for eligible business customers.',
  },
  {
    num: '03',
    title: 'Wholesale Pricing',
    desc: 'Configure supported pricing structures based on business relationships, purchasing quantities and customer groups.',
  },
  {
    num: '04',
    title: 'Quick Order Functionality',
    desc: 'Allow customers to search by SKU, enter quantities and select multiple products through a streamlined ordering interface.',
  },
  {
    num: '05',
    title: 'Minimum Order Requirements',
    desc: 'Introduce appropriate quantity rules, case increments and purchasing restrictions.',
  },
  {
    num: '06',
    title: 'Business Payment Options',
    desc: 'Configure eligible payment terms and purchasing workflows based on your Shopify plan and approved business policies.',
  },
];

const QUICK_ORDER_STEPS = [
  {
    step: '01',
    title: 'Access the Business Account',
    desc: 'The customer signs in to view their available products and purchasing options.',
  },
  {
    step: '02',
    title: 'Find Products Quickly',
    desc: 'They search using product names, SKU numbers or familiar reference codes.',
  },
  {
    step: '03',
    title: 'Enter Required Quantities',
    desc: 'Customers select individual units, cases or supported package quantities from one organized list.',
  },
  {
    step: '04',
    title: 'Review the Purchase',
    desc: 'The order summary displays selected products, applicable pricing and total quantities.',
  },
  {
    step: '05',
    title: 'Submit the Order',
    desc: 'The customer continues to checkout or requests a quotation for eligible purchases.',
  },
];

const RETAIL_POINTS = [
  'Visual Product Collections',
  'Standard Retail Pricing',
  'Customer Reviews',
  'Product Recommendations',
  'Promotional Discounts',
  'Mobile-Friendly Checkout',
];

const B2B_POINTS = [
  'Company Account Access',
  'Customized Product Catalogs',
  'Wholesale Pricing Options',
  'Bulk Quantity Selection',
  'Quick Reordering',
  'Quote Request Functionality',
];

const CATALOG_FEATURES = [
  {
    num: '01',
    title: 'Advanced Product Filtering',
    desc: 'Allow customers to narrow their selections by category, brand, material, dimensions and other relevant attributes.',
  },
  {
    num: '02',
    title: 'SKU & Reference Search',
    desc: 'Make products discoverable through manufacturer codes, item numbers and alternative product references.',
  },
  {
    num: '03',
    title: 'Technical Specification Tables',
    desc: 'Present important product information in a consistent and easily comparable format.',
  },
  {
    num: '04',
    title: 'Unit & Case Information',
    desc: 'Clearly distinguish individual items, multipacks, cartons and wholesale quantities.',
  },
  {
    num: '05',
    title: 'Downloadable Product Documents',
    desc: 'Provide access to manufacturer guides, specification sheets and approved product resources.',
  },
  {
    num: '06',
    title: 'Bulk Product Management',
    desc: 'Organize product imports, variations, metafields and collection rules for easier catalog administration.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant storefront featuring editorial photography, interactive product variations and thoughtfully organized clothing collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting & Subscriptions',
    desc: 'A premium shopping experience featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A visually consistent online store presenting candles, room sprays and body care products through organized collections.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary fashion storefront combining bold visuals, collection launches and intuitive product navigation.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Wholesale & Distribution',
    desc: 'Business customer accounts, commercial pricing, quick ordering and structured product catalogs.',
  },
  {
    num: '02',
    title: 'Restaurant & Kitchen Supplies',
    desc: 'Equipment specifications, case quantities, compatible accessories and recurring product orders.',
  },
  {
    num: '03',
    title: 'Manufacturing & Industrial Products',
    desc: 'Technical documentation, product comparisons, quotation requests and commercial purchasing functionality.',
  },
  {
    num: '04',
    title: 'Fashion & Apparel',
    desc: 'Interactive size guides, color variations, seasonal collections and shoppable lookbooks.',
  },
  {
    num: '05',
    title: 'Furniture & Office Supplies',
    desc: 'Material selections, product measurements, quantity ordering and coordinated product recommendations.',
  },
  {
    num: '06',
    title: 'Food & Specialty Products',
    desc: 'Flavor variations, package sizes, subscription options and fulfillment configurations.',
  },
  {
    num: '07',
    title: 'Beauty & Personal Care',
    desc: 'Product education, beauty bundles, personalized recommendations and wholesale purchasing options.',
  },
  {
    num: '08',
    title: 'Electronics & Accessories',
    desc: 'Technical specifications, compatibility information, product filtering and accessory recommendations.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Simplified Product Discovery',
    desc: 'Improve search functionality, product categories and navigation pathways.',
  },
  {
    num: '02',
    title: 'Clear Pricing Information',
    desc: 'Present available pricing, case quantities, discounts and purchasing conditions.',
  },
  {
    num: '03',
    title: 'Better Product Comparisons',
    desc: 'Help customers evaluate similar products through organized specifications and relevant details.',
  },
  {
    num: '04',
    title: 'Improved Mobile Usability',
    desc: 'Make product searches, quantity controls and purchasing interactions convenient across smaller screens.',
  },
  {
    num: '05',
    title: 'Streamlined Cart Management',
    desc: 'Allow customers to update quantities, review selected variations and confirm order details.',
  },
  {
    num: '06',
    title: 'Customer Retention Features',
    desc: 'Introduce convenient reordering, relevant product suggestions and compatible loyalty applications.',
  },
];

const INTEGRATIONS = [
  {
    num: '01',
    title: 'Inventory Management',
    desc: 'Coordinate supported stock information across sales channels and storage locations.',
  },
  {
    num: '02',
    title: 'Accounting Solutions',
    desc: 'Connect compatible accounting applications to simplify order and financial record management.',
  },
  {
    num: '03',
    title: 'Email Marketing',
    desc: 'Integrate customer communication tools for product announcements, follow-up messages and promotional campaigns.',
  },
  {
    num: '04',
    title: 'Shipping & Fulfillment',
    desc: 'Connect supported delivery services, shipping applications and order fulfillment platforms.',
  },
  {
    num: '05',
    title: 'Customer Relationship Management',
    desc: 'Organize customer information and purchasing activity through compatible CRM integrations.',
  },
  {
    num: '06',
    title: 'Product Reviews & Loyalty',
    desc: 'Introduce verified customer feedback, reward programs and customer engagement features.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Custom Product Templates',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Basic Product Filtering',
  'Customer Review Integration',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Storefront Redesign',
    desc: 'Refresh outdated layouts, inconsistent branding and complicated navigation.',
  },
  {
    num: '02',
    title: 'Product Catalog Maintenance',
    desc: 'Update product attributes, variations, categories and collection structures.',
  },
  {
    num: '03',
    title: 'Business Account Testing',
    desc: 'Review customer access, available pricing and supported purchasing functionality.',
  },
  {
    num: '04',
    title: 'Theme Maintenance',
    desc: 'Manage theme modifications and review compatibility with existing customizations.',
  },
  {
    num: '05',
    title: 'Application Troubleshooting',
    desc: 'Identify integration conflicts and resolve functionality issues.',
  },
  {
    num: '06',
    title: 'Performance Monitoring',
    desc: 'Review loading performance and address technical problems affecting the shopping experience.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Focused Development',
    desc: 'I plan your Shopify website around your product catalog, customer groups and purchasing workflows.',
  },
  {
    num: '02',
    title: 'Technical Shopify Expertise',
    desc: 'I develop custom functionality using Shopify Liquid, structured product data and compatible applications.',
  },
  {
    num: '03',
    title: 'Practical Recommendations',
    desc: 'I evaluate existing Shopify features before recommending additional applications or custom development.',
  },
  {
    num: '04',
    title: 'Manageable Store Architecture',
    desc: 'I organize products, collections and editable sections to simplify everyday website management.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clearly defined project requirements, regular progress updates and opportunities to provide feedback.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I offer continued assistance with maintenance, new features, integrations and future website improvements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Consultation',
    desc: 'We discuss your products, retail customers, commercial buyers and operational requirements.',
  },
  {
    step: '02',
    title: 'Store Architecture',
    desc: 'I plan product categories, customer account structures, navigation and purchasing functionality.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I create storefront layouts that reflect your brand and simplify product discovery.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure store functionality and integrate the necessary business applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test customer access, product visibility, quantity rules, pricing conditions, shipping options and sample transactions.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your website goes live after approval, followed by guidance on managing products, customer accounts and everyday store operations.',
  },
];

const IL_CITIES = [
  'Chicago',
  'Aurora',
  'Naperville',
  'Joliet',
  'Rockford',
  'Springfield',
  'Elgin',
  'Peoria',
  'Champaign',
  'Evanston',
  'Schaumburg',
  'Bloomington',
  'Bolingbrook',
  'Oak Park',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Illinois?',
    a: 'The cost depends on your product catalog, design requirements, business account functionality and third-party integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Illinois business?',
    a: 'Yes. I work remotely with Illinois businesses and provide personalized Shopify development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you develop a Shopify B2B website?',
    a: 'Yes. I develop B2B purchasing experiences with business customer accounts, customized catalogs, commercial pricing and bulk ordering functionality using suitable Shopify features and applications.',
  },
  {
    q: '04. Can different customers see different product prices?',
    a: 'Yes. Customer-specific pricing can be configured through supported Shopify functionality or compatible applications, depending on your plan and business requirements.',
  },
  {
    q: '05. Can you create a quick-order system for wholesale customers?',
    a: 'Yes. I can develop quick-order interfaces that allow customers to search by product code, select multiple items and enter quantities efficiently.',
  },
  {
    q: '06. Can my Shopify store support both retail and wholesale customers?',
    a: 'Yes. I can help you evaluate a combined storefront or separate purchasing experiences based on your customer groups, pricing structure and operational needs.',
  },
  {
    q: '07. Can you integrate Shopify with my existing inventory management software?',
    a: 'I review your current software, available integrations and data requirements before recommending a compatible synchronization solution.',
  },
  {
    q: '08. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop personalized product templates, dynamic content sections, custom storefront components and interactive purchasing features using Shopify Liquid.',
  },
  {
    q: '09. Can you migrate a large WooCommerce store to Shopify?',
    a: 'Yes. I can prepare product data, organize variations, perform sample imports and plan URL redirects before completing the migration.',
  },
  {
    q: "10. Can you improve my existing Shopify store's loading speed?",
    a: 'Yes. I review theme resources, product images, third-party scripts and application performance to identify opportunities for improvement.',
  },
  {
    q: '11. Do you offer Shopify SEO services?',
    a: 'Yes. I optimize product pages, collection descriptions, metadata, internal linking and technical website elements to support organic search visibility.',
  },
  {
    q: '12. Can you add a quotation request system to Shopify?',
    a: 'Yes. I can implement quotation functionality that allows customers to submit selected products, quantities and purchasing requirements for review.',
  },
  {
    q: '13. Will my team be able to manage products and business customers?',
    a: 'Yes. I provide guidance on managing product information, customer accounts, collections and supported business purchasing settings.',
  },
  {
    q: '14. Do you provide ongoing Shopify maintenance services?',
    a: 'Yes. I offer continued technical support, theme modifications, catalog improvements, application troubleshooting and additional development assistance.',
  },
];

export default function IllinoisShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.il-shp-anim', {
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
            className="il-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Illinois</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="il-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Illinois
              </div>

              <h1 className="il-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Build a Smarter Way to{' '}
                <span className="text-volt-light dark:text-volt">Sell Online</span>
              </h1>

              <div className="il-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I develop professional Shopify websites for Illinois businesses that want to
                  simplify online ordering, manage growing product catalogs and deliver better
                  customer experiences.
                </p>
                <p>
                  From established retailers in Chicago to commercial suppliers in Springfield, I
                  create customized eCommerce solutions for both individual shoppers and business
                  buyers.
                </p>
              </div>

              <div className="il-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 il-shp-anim">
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
                        Independent Shopify Developer • Serving Illinois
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
                      'Shopify B2B',
                      'Quick Ordering',
                      'Shopify Liquid',
                      'ERP & Inventory',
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
          <div className="lg:col-span-5 il-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Illinois Businesses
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

          <div className="lg:col-span-7 il-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce development, B2B storefronts and customer-focused website design.
              </p>
              <p>
                I understand that different customers shop in different ways. A first-time visitor
                may want to explore your collections, while a returning business customer may need
                to reorder dozens of products quickly.
              </p>
              <p>
                I design Shopify stores around these purchasing behaviors, helping businesses manage
                everyday operations while providing customers with a convenient shopping
                experience.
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
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Illinois
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Personalized Shopify development services for businesses looking to launch, improve
                or expand their online stores.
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
                className={`il-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SHOPIFY B2B DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY B2B DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify B2B Development for Illinois Businesses — Give Business Buyers a More
                Efficient Way to Order
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Commercial customers often purchase larger quantities, require specific pricing and
                return regularly to replenish inventory.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify B2B solutions that simplify these purchasing requirements for
                manufacturers, distributors and wholesale suppliers.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your B2B Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {B2B_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="il-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I evaluate your existing Shopify environment and application requirements before
            recommending a B2B solution.
          </div>
        </div>
      </section>

      {/* 05 — QUICK ORDERING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              QUICK ORDERING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Make Repeat Purchasing Faster and Easier
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a Chicago-based commercial kitchen supplier serving restaurants, cafés and
              catering businesses. A restaurant manager needs to reorder several products every
              week, including food containers, cleaning supplies and disposable packaging.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Instead of visiting individual product pages repeatedly, a dedicated quick-order
              experience can simplify the entire process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {QUICK_ORDER_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="il-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            This approach helps returning customers spend less time navigating the store and more
            time managing their businesses.
          </div>
        </div>
      </section>

      {/* 06 — RETAIL & COMMERCIAL ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              RETAIL &amp; COMMERCIAL ECOMMERCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Different Customers. Personalized Shopping Experiences.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Your online store can serve individual consumers and commercial buyers through
              purchasing experiences designed around their specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <CircleBox
              overlayClass="bg-volt/12"
              className="il-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                RETAIL ECOMMERCE
              </div>
              <h3 className="text-2xl font-black mb-2">Designed for Individual Shoppers</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                Create an engaging storefront that encourages product discovery and convenient
                purchasing.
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
              className="il-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                B2B ECOMMERCE
              </div>
              <h3 className="text-2xl font-black mb-2">Designed for Business Buyers</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                Simplify larger purchases and recurring orders with business-focused functionality.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {B2B_POINTS.map((pt) => (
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

          <div className="il-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Depending on your business requirements, I can recommend a combined Shopify storefront
            or a dedicated business ordering experience.
          </div>
        </div>
      </section>

      {/* 07 — COMMERCIAL PRODUCT CATALOGS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                COMMERCIAL PRODUCT CATALOGS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Large Product Catalogs Easy to Navigate
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                As your product range expands, customers need reliable ways to locate the items
                relevant to their business.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Illinois suppliers and retailers organize extensive Shopify catalogs with
                structured product information and efficient navigation.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Improve My Product Catalog ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATALOG_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 08 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine professional design, product organization and customer-focused
                functionality across different eCommerce industries.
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
                className="il-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="il-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Illinois Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize Shopify websites around the products you sell, the customers you serve
              and your operational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Remove Friction From the Buying Process
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers can abandon a purchase when pricing is unclear, product information is
                incomplete or ordering takes too many steps.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify conversion optimization services that focus on improving the
                shopping experience from the first visit to the final order.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Optimize My Shopify Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — SHOPIFY INTEGRATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY INTEGRATIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Connect Your Store With the Tools You Already Use
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Managing an online business becomes more convenient when your storefront and
                operational tools communicate effectively.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I integrate Shopify with compatible third-party applications and business systems
                based on your workflow requirements.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Integration Needs ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {INTEGRATIONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="il-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Before implementing an integration, I review compatibility, subscription costs and data
            synchronization requirements.
          </div>
        </div>
      </section>

      {/* 12 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 il-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Illinois Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional online store can help independent retailers and growing businesses
              serve new customers without immediately investing in complex infrastructure.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help small businesses prioritize essential functionality and develop a Shopify store
              that supports future expansion.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced business accounts, wholesale functionality, custom integrations and automated
              purchasing features can be introduced as your requirements grow.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Get Your Project Estimate ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 il-shp-anim">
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
          <div className="il-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY REDESIGN &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Shopify Store Ready for Business
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your online store should remain reliable as you introduce new products, update
                pricing and expand your customer base.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify website redesign and maintenance services to help Illinois
                businesses manage these changes efficiently.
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
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="il-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands both storefront design and the
              operational requirements of running an eCommerce business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="il-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Build Your Shopify Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="il-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="il-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Illinois
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, B2B customization and eCommerce support
              to businesses throughout Illinois.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re expanding a wholesale business in Chicago or launching an
              independent retail store in Naperville, I offer personalized collaboration through
              scheduled meetings, shared project previews and direct communication.
            </p>
          </div>

          <div className="il-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {IL_CITIES.map((city) => (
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
        <div className="il-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Illinois
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`il-shp-anim rounded-2xl border transition-colors ${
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
        <div className="il-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Simplify the Way Your Business Sells?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give individual shoppers an enjoyable buying experience and commercial customers an
            efficient way to place repeat orders. Whether you&apos;re launching a new
            Illinois-based eCommerce business or expanding an established wholesale operation, I can
            help you develop a Shopify store that supports your customers and your team.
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
