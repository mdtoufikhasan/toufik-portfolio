import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const CORE_EXPERTISE = [
  'Custom Shopify Website Design',
  'Advanced Product Filtering',
  'Shopify Theme Development',
  'eCommerce Performance Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a visually engaging storefront with personalized branding, intuitive navigation and responsive layouts that showcase your products effectively.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Get your products, collections, payment methods, shipping preferences and essential website pages configured for a successful store launch.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your Shopify theme with custom menus, promotional banners, collection layouts and interactive product sections.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Build dynamic storefront features, reusable theme components and customized product templates using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Modernize your existing website with improved product discovery, simplified navigation and a more consistent shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer your existing eCommerce store to Shopify with organized product migration, supported customer data transfers and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing product images, reviewing storefront scripts and addressing inefficient theme resources.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect inventory management, product reviews, email marketing, subscriptions and fulfillment applications with your online store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: "Improve your store's search foundation through optimized product pages, collection structures, internal linking, metadata and technical SEO.",
  },
];

const FILTERING_FEATURES = [
  {
    num: '01',
    title: 'Category-Based Filtering',
    desc: 'Allow customers to browse products by activity, product type, intended use and collection.',
  },
  {
    num: '02',
    title: 'Size & Color Selection',
    desc: 'Help shoppers explore available sizes, colors and variations without opening multiple product pages.',
  },
  {
    num: '03',
    title: 'Technical Specification Filters',
    desc: 'Organize products by attributes such as weight, capacity, material, dimensions and compatibility.',
  },
  {
    num: '04',
    title: 'Price Range Filtering',
    desc: 'Allow visitors to discover relevant products within their preferred spending range.',
  },
  {
    num: '05',
    title: 'Availability Filters',
    desc: 'Help shoppers focus on products and variations currently available for purchase.',
  },
  {
    num: '06',
    title: 'Mobile-Friendly Filters',
    desc: 'Create convenient filtering interfaces that work smoothly on smaller screens.',
  },
];

const BACKPACK_FACTORS = [
  'Trip Duration',
  'Backpack Capacity',
  'Product Weight',
  'Available Sizes',
  'Material',
  'Price Range',
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Outdoor & Adventure Equipment',
    desc: 'Advanced filtering, equipment comparisons, technical specifications and compatible accessories.',
  },
  {
    num: '02',
    title: 'Sportswear & Activewear',
    desc: 'Interactive color selections, size recommendations, seasonal collections and coordinated outfits.',
  },
  {
    num: '03',
    title: 'Health & Wellness',
    desc: 'Informative product pages, subscription options, replenishment reminders and curated product bundles.',
  },
  {
    num: '04',
    title: 'Skiing & Winter Sports',
    desc: 'Equipment compatibility, product specifications, seasonal promotions and organized gear collections.',
  },
  {
    num: '05',
    title: 'Food & Specialty Products',
    desc: 'Flavor selections, gift packages, recurring orders and convenient fulfillment options.',
  },
  {
    num: '06',
    title: 'Home & Lifestyle',
    desc: 'Engaging product photography, material variations, detailed dimensions and complementary recommendations.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant shopping experience featuring editorial photography, interactive color selections and thoughtfully organized collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary storefront built around bold branding, runway collections and seasonal product releases.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home & Lifestyle',
    desc: 'A visually consistent Shopify store showcasing candles, room fragrances and body care collections.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Premium Gifting',
    desc: 'A curated gifting experience featuring seasonal gift boxes, subscription options and personalized product presentation.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const PRODUCT_PAGE_FEATURES = [
  {
    num: '01',
    title: 'Interactive Product Galleries',
    desc: 'Display multiple product angles, lifestyle photography, close-up details and supporting videos.',
  },
  {
    num: '02',
    title: 'Product Specification Tables',
    desc: 'Present dimensions, materials, weight and technical details in an easy-to-read format.',
  },
  {
    num: '03',
    title: 'Side-by-Side Comparisons',
    desc: 'Help customers evaluate important differences between similar products.',
  },
  {
    num: '04',
    title: 'Dynamic Product Variations',
    desc: 'Update relevant images, prices and availability when customers select different options.',
  },
  {
    num: '05',
    title: 'Compatible Accessories',
    desc: 'Recommend accessories and complementary products based on the selected item.',
  },
  {
    num: '06',
    title: 'Product Guides & Downloads',
    desc: 'Provide access to sizing information, instruction manuals and relevant product documentation.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Better Navigation',
    desc: 'Simplify menus, collection structures and internal links to help visitors reach important products faster.',
  },
  {
    num: '02',
    title: 'Stronger Product Presentation',
    desc: 'Highlight key product benefits, specifications, pricing and customer feedback.',
  },
  {
    num: '03',
    title: 'Improved Mobile Experience',
    desc: 'Make browsing, filtering and purchasing convenient across smartphones and tablets.',
  },
  {
    num: '04',
    title: 'Simplified Cart Experience',
    desc: 'Provide clear order summaries, editable quantities and accessible delivery information.',
  },
  {
    num: '05',
    title: 'Relevant Product Recommendations',
    desc: 'Introduce complementary products, accessories and bundles that add value to customer purchases.',
  },
  {
    num: '06',
    title: 'Performance Improvements',
    desc: 'Address slow-loading pages and unnecessary storefront elements that interrupt browsing.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Store Layout',
  'Product and Collection Setup',
  'Essential Product Filtering',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Social Media Integration',
  'Basic SEO Optimization',
  'Store Management Guidance',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Seasonal Collection Updates',
    desc: 'Prepare your store for new product releases, summer collections, winter campaigns and special promotions.',
  },
  {
    num: '02',
    title: 'Inventory Display Improvements',
    desc: 'Keep product availability, variations and purchasing information organized across your storefront.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates, resolve display issues and maintain compatibility with existing customizations.',
  },
  {
    num: '04',
    title: 'Application Management',
    desc: 'Troubleshoot integration problems and evaluate applications that may affect store performance.',
  },
  {
    num: '05',
    title: 'Speed Monitoring',
    desc: 'Review loading performance and identify opportunities to improve resource efficiency.',
  },
  {
    num: '06',
    title: 'Technical Troubleshooting',
    desc: 'Resolve broken layouts, navigation problems, product selection issues and other storefront errors.',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Personalized Development',
    desc: 'I tailor your Shopify website around your products, customers and long-term business objectives.',
  },
  {
    num: '02',
    title: 'Product-Focused Design',
    desc: 'I organize store layouts around the information customers need to make purchasing decisions.',
  },
  {
    num: '03',
    title: 'Custom Shopify Expertise',
    desc: 'I develop flexible storefront functionality using Shopify Liquid and compatible eCommerce tools.',
  },
  {
    num: '04',
    title: 'Performance-First Approach',
    desc: 'I consider website speed, mobile usability and technical efficiency throughout development.',
  },
  {
    num: '05',
    title: 'Transparent Project Management',
    desc: 'You receive clear deliverables, development updates and opportunities to review your website.',
  },
  {
    num: '06',
    title: 'Continued Technical Assistance',
    desc: 'I provide ongoing support for store maintenance, functionality improvements and future expansion.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Your Business',
    desc: 'We discuss your products, target audience, competitors, operational requirements and business goals.',
  },
  {
    step: '02',
    title: 'Organize Your Catalog',
    desc: 'I plan collection structures, product attributes, filtering options and navigation pathways.',
  },
  {
    step: '03',
    title: 'Design Your Storefront',
    desc: 'I create a visual experience that complements your brand and highlights your most important products.',
  },
  {
    step: '04',
    title: 'Develop Custom Features',
    desc: 'I customize your Shopify theme, build necessary functionality and integrate selected applications.',
  },
  {
    step: '05',
    title: 'Test the Shopping Journey',
    desc: 'I review product searches, filtering accuracy, variation selections, cart interactions and test orders.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your store goes live after approval, followed by management guidance and agreed post-launch assistance.',
  },
];

const CO_CITIES = [
  'Denver',
  'Colorado Springs',
  'Aurora',
  'Boulder',
  'Fort Collins',
  'Lakewood',
  'Thornton',
  'Arvada',
  'Westminster',
  'Pueblo',
  'Aspen',
  'Grand Junction',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Colorado?',
    a: 'The cost depends on your product catalog, design requirements, custom features and third-party integrations. I provide a personalized quotation after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Colorado business?',
    a: 'Yes. I work remotely with Colorado businesses and provide direct communication throughout the development, testing and launch process.',
  },
  {
    q: '03. Can you develop advanced product filtering for my Shopify store?',
    a: 'Yes. I can configure product filtering based on categories, sizes, colors, availability, materials and technical specifications using suitable Shopify features and applications.',
  },
  {
    q: '04. Can you build an online store for outdoor equipment?',
    a: 'Yes. I can develop outdoor equipment stores with detailed specifications, product comparisons, equipment categories and compatible accessory recommendations.',
  },
  {
    q: '05. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop custom theme sections, dynamic product templates, personalized storefront features and other functionality using Shopify Liquid.',
  },
  {
    q: '06. Can you redesign my existing Shopify website?',
    a: "Yes. I can improve your current store's visual design, navigation, product organization, mobile experience and purchasing functionality.",
  },
  {
    q: '07. Can you migrate my WooCommerce store to Shopify?',
    a: 'Yes. I assist with transferring products, collections, supported customer information and website content while planning redirects for important existing URLs.',
  },
  {
    q: '08. How do you improve Shopify store speed?',
    a: 'I review image sizes, theme resources, application scripts and loading behavior to identify performance issues and implement suitable improvements.',
  },
  {
    q: '09. Do you offer Shopify SEO services?',
    a: 'Yes. I provide product page optimization, collection page improvements, metadata optimization, internal linking and technical SEO reviews.',
  },
  {
    q: '10. Can customers compare products directly on my Shopify website?',
    a: 'Yes. I can implement product comparison functionality that displays selected specifications, pricing and other relevant product differences.',
  },
  {
    q: '11. Can I update product filters and specifications myself?',
    a: 'Yes. I can configure manageable product attributes and provide guidance on updating product information, collections and filtering options.',
  },
  {
    q: '12. Do you offer ongoing Shopify maintenance?',
    a: 'Yes. I provide ongoing technical support, seasonal store updates, application troubleshooting, theme modifications and performance improvements.',
  },
];

export default function ColoradoShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.co-shp-anim', {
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
            className="co-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Colorado</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="co-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Colorado
              </div>

              <h1 className="co-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Make Finding the Right Product{' '}
                <span className="text-volt-light dark:text-volt">Feel Effortless</span>
              </h1>

              <div className="co-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I build modern Shopify websites for Colorado businesses that want to simplify
                  product discovery, deliver better shopping experiences and expand their online
                  reach.
                </p>
                <p>
                  From outdoor equipment retailers in Denver to independent lifestyle brands in
                  Boulder, I develop fast, responsive and easy-to-manage Shopify stores built
                  around your customers.
                </p>
              </div>

              <div className="co-shp-anim flex flex-wrap items-center gap-4">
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
                  Explore My Work ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 co-shp-anim">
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
                        Independent Shopify Developer • Serving Colorado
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
                      'Product Filtering',
                      'Shopify Liquid',
                      'Outdoor & Gear',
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
          <div className="lg:col-span-5 co-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Dedicated Shopify Developer for Colorado Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              My Core Expertise
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CORE_EXPERTISE.map((badge) => (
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

          <div className="lg:col-span-7 co-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce design, Shopify Liquid development and storefront optimization.
              </p>
              <p>
                I help businesses organize complex product catalogs, improve mobile shopping
                experiences and create professional online stores that customers can navigate with
                confidence.
              </p>
              <p>
                Whether you&apos;re launching your first online business or managing hundreds of
                products, I work directly with you to develop a solution that fits your brand,
                customers and business operations.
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

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Complete Shopify Development Services in Colorado
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Professional eCommerce solutions for launching, improving and maintaining your
                online store.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('services')}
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
                className={`co-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — ADVANCED PRODUCT DISCOVERY */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                ADVANCED PRODUCT DISCOVERY
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Advanced Shopify Product Filtering for Colorado Stores — Help Customers Find
                Exactly What They Need
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                A large product catalog can quickly become difficult to explore when customers have
                limited filtering options.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop organized Shopify collection pages and product filtering systems that help
                shoppers narrow their choices based on the features that matter to them.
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
            {FILTERING_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — PRACTICAL ECOMMERCE SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 co-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PRACTICAL ECOMMERCE SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              From Hundreds of Products to the Right Choice
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Imagine a Colorado outdoor equipment retailer selling hiking backpacks for different
              activities, weather conditions and trip lengths. A customer planning a weekend hiking
              trip may need to consider several factors before purchasing.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Instead of browsing every available backpack, customers can narrow their selection,
              compare specifications and explore suitable accessories. I build Shopify shopping
              experiences that make these decisions easier while keeping product information
              organized for store owners.
            </p>
          </div>

          <div className="lg:col-span-5 co-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Key Buying Filters
              </div>
              <div className="grid grid-cols-2 gap-3">
                {BACKPACK_FACTORS.map((factor, idx) => (
                  <div
                    key={factor}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-xs sm:text-sm font-semibold"
                  >
                    <span className="text-volt-light dark:text-volt font-extrabold">
                      0{idx + 1}
                    </span>
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 06 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Colorado&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Every industry has different customer expectations. I customize your storefront around
              how people discover, evaluate and purchase your products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="co-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Development Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine visual design, product organization and custom functionality
                across different eCommerce industries.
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
                className="co-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — SHOPIFY PRODUCT PAGE DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY PRODUCT PAGE DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Give Customers the Information They Need to Buy
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers often compare several products before making a decision. A well-organized
                product page can answer important questions and reduce uncertainty.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create Shopify product pages that balance engaging visuals with useful purchasing
                information.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Upgrade My Product Pages ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_PAGE_FEATURES.map((feat) => (
              <CircleBox
                key={feat.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {feat.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{feat.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {feat.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY CONVERSION OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Make Every Visit More Valuable
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              An attractive website is only part of a successful eCommerce strategy. Customers also
              need a convenient path from product discovery to checkout.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I provide Shopify conversion optimization services that focus on identifying
              obstacles and improving the overall shopping journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 10 — SMALL BUSINESS DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 co-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS DEVELOPMENT
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Colorado Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Starting an online business should be manageable, even when you&apos;re working with a
              limited budget.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help independent retailers, local manufacturers and growing Colorado brands
              prioritize essential store features and plan future improvements.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              You can introduce advanced search features, product comparisons, subscriptions and
              marketing automation as your business grows.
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

          <div className="lg:col-span-6 co-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                What&apos;s Included in a Starter Shopify Store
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

      {/* 11 — STORE OPTIMIZATION & MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                STORE OPTIMIZATION &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Shopify Store Ready for Every Season
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Seasonal collections, changing inventory and promotional campaigns require regular
                storefront updates.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Colorado businesses manage
                these changes without unnecessary technical complications.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Ongoing Support ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAINTENANCE_ITEMS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 12 — WHY CHOOSE ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY CHOOSE ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands both the visual and technical
              requirements of a professional online store.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 13 — MY WORKING PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MY WORKING PROCESS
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
                className="co-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 14 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="co-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Throughout Colorado
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I offer remote Shopify website development and eCommerce support to businesses across
              Colorado.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re managing an outdoor equipment store in Denver or launching an
              independent brand in Boulder, you can collaborate with me through scheduled meetings,
              shared previews and regular project updates.
            </p>
          </div>

          <div className="co-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CO_CITIES.map((city) => (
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

      {/* 15 — FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="co-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Colorado
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`co-shp-anim rounded-2xl border transition-colors ${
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

      {/* 16 — FINAL CALL TO ACTION */}
      <section className="w-full">
        <div className="co-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Build a Better Shopify Store?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Make it easier for customers to discover your products, compare their options and
            complete their purchases. Whether you&apos;re launching a new Colorado-based eCommerce
            business or improving an established Shopify store, I can help you create an experience
            that supports both your customers and your business.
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
