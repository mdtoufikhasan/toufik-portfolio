import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Development',
  'Advanced Product Search',
  'Shopify Liquid Customization',
  'Product Catalog Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a professional storefront with consistent branding, organized product displays and responsive layouts that work across different devices.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your store for launch with product organization, collection setup, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Customize your existing theme with advanced navigation, personalized product layouts, interactive sections and editable storefront components.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Build custom functionality using Shopify Liquid, HTML, CSS and JavaScript, including dynamic specifications, product selectors and reusable theme sections.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Transform an outdated storefront into a modern shopping experience with improved product discovery, navigation and mobile usability.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move products, collections, supported customer records and essential website content to Shopify with organized data mapping and redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing images, reviewing theme code and reducing unnecessary third-party resources.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect inventory management, advanced search, product reviews, accounting and fulfillment applications with your Shopify store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve your organic search foundation through optimized product descriptions, structured collections, metadata, internal linking and technical SEO.',
  },
];

const COMPATIBILITY_FEATURES = [
  {
    num: '01',
    title: 'Make & Model Selection',
    desc: 'Allow customers to select equipment manufacturers and compatible models before exploring available products.',
  },
  {
    num: '02',
    title: 'Year-Based Filtering',
    desc: 'Organize supported replacement parts according to relevant manufacturing years and equipment series.',
  },
  {
    num: '03',
    title: 'Part Number Search',
    desc: 'Help customers locate products using manufacturer codes, SKU numbers and alternative reference numbers.',
  },
  {
    num: '04',
    title: 'Technical Specification Filters',
    desc: 'Enable filtering by dimensions, material, capacity, connection type and other relevant attributes.',
  },
  {
    num: '05',
    title: 'Compatibility Information',
    desc: 'Display supported equipment models and important fitment details directly on product pages.',
  },
  {
    num: '06',
    title: 'Related Replacement Parts',
    desc: 'Recommend compatible accessories, alternative components and complementary maintenance products.',
  },
];

const EQUIPMENT_FINDER_STEPS = [
  {
    step: '01',
    title: 'Select Equipment',
    desc: 'The customer chooses the equipment type and manufacturer.',
  },
  {
    step: '02',
    title: 'Identify the Model',
    desc: 'They select the appropriate model, series and manufacturing year where applicable.',
  },
  {
    step: '03',
    title: 'Explore Compatible Products',
    desc: "The store displays products matching the supplier's verified compatibility records.",
  },
  {
    step: '04',
    title: 'Confirm Specifications',
    desc: 'Customers review measurements, reference numbers and installation requirements.',
  },
  {
    step: '05',
    title: 'Complete the Order',
    desc: 'The selected replacement part appears in the shopping cart with its correct product details.',
  },
];

const CATALOG_FEATURES = [
  {
    num: '01',
    title: 'Product Data Organization',
    desc: 'Standardize product titles, descriptions, SKU numbers, specifications and category information.',
  },
  {
    num: '02',
    title: 'Shopify Metafields',
    desc: 'Store additional technical information, compatibility records and product-specific attributes in manageable fields.',
  },
  {
    num: '03',
    title: 'Automated Collections',
    desc: 'Use suitable product attributes and collection rules to organize inventory efficiently.',
  },
  {
    num: '04',
    title: 'Bulk Product Uploads',
    desc: 'Prepare and import structured product information while reviewing variations and existing records.',
  },
  {
    num: '05',
    title: 'Custom Product Templates',
    desc: 'Display relevant information for different product categories without overcrowding individual pages.',
  },
  {
    num: '06',
    title: 'Downloadable Resources',
    desc: 'Provide access to product manuals, technical documents and manufacturer specification sheets.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Agriculture & Farm Supplies',
    desc: 'Equipment compatibility, replacement parts, product specifications and bulk purchasing options.',
  },
  {
    num: '02',
    title: 'Outdoor & Adventure Equipment',
    desc: 'Activity-based collections, equipment comparisons and compatible accessory recommendations.',
  },
  {
    num: '03',
    title: 'Automotive & Replacement Parts',
    desc: 'Part number searches, model-based filtering and detailed fitment information.',
  },
  {
    num: '04',
    title: 'Food & Specialty Products',
    desc: 'Product bundles, package variations, subscription options and convenient delivery configurations.',
  },
  {
    num: '05',
    title: 'Tools & Industrial Supplies',
    desc: 'Technical product catalogs, quantity selectors and wholesale ordering functionality.',
  },
  {
    num: '06',
    title: 'Home & Garden',
    desc: 'Seasonal collections, product measurements, material variations and care instructions.',
  },
  {
    num: '07',
    title: 'Fashion & Workwear',
    desc: 'Size guides, color selections, material information and coordinated product collections.',
  },
  {
    num: '08',
    title: 'Health & Lifestyle',
    desc: 'Product education, personalized recommendations and recurring purchase options.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant shopping experience featuring organized collections, interactive color variations and editorial product photography.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary storefront combining visually engaging collections, product launches and intuitive navigation.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A cohesive online store showcasing candles, room sprays and body care products through consistent product presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting',
    desc: 'A premium gifting experience featuring seasonal collections, curated gift boxes and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const OPTIMIZATION_PILLARS = [
  {
    num: '01',
    title: 'Product Comparison Tables',
    desc: 'Present relevant specifications side by side so customers can understand the differences between similar products.',
  },
  {
    num: '02',
    title: 'Clear Stock Availability',
    desc: 'Display available inventory, supported backorder options and relevant fulfillment information.',
  },
  {
    num: '03',
    title: 'Product Quantity Controls',
    desc: 'Make it convenient to select individual units, multipacks and available purchasing quantities.',
  },
  {
    num: '04',
    title: 'Detailed Product Information',
    desc: 'Organize specifications, materials, dimensions and usage instructions into accessible sections.',
  },
  {
    num: '05',
    title: 'Customer Support Options',
    desc: 'Provide convenient ways to request assistance when customers are uncertain about product compatibility.',
  },
  {
    num: '06',
    title: 'Mobile Shopping Improvements',
    desc: 'Make search tools, technical information and purchase buttons accessible on smaller screens.',
  },
];

const WHOLESALE_FEATURES = [
  {
    num: '01',
    title: 'Individual & Bulk Orders',
    desc: 'Support different purchasing quantities for retail customers and commercial buyers.',
  },
  {
    num: '02',
    title: 'Request a Quote',
    desc: 'Allow customers to request personalized pricing for large orders, specialized products or equipment packages.',
  },
  {
    num: '03',
    title: 'Product-Specific Shipping',
    desc: 'Configure separate shipping profiles for products with different sizes, weights and handling requirements.',
  },
  {
    num: '04',
    title: 'Local Pickup',
    desc: 'Give eligible customers the option to collect orders from designated business locations.',
  },
  {
    num: '05',
    title: 'Wholesale Purchasing',
    desc: 'Introduce supported business account features, quantity-based pricing and wholesale ordering tools.',
  },
  {
    num: '06',
    title: 'Inventory Integration',
    desc: 'Connect compatible inventory management systems to help maintain consistent stock information.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Website',
  'Product and Collection Setup',
  'Product Search and Filtering',
  'Custom Product Specifications',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Basic SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Storefront Redesign',
    desc: 'Refresh outdated layouts, typography, navigation and product presentation.',
  },
  {
    num: '02',
    title: 'Product Search Improvements',
    desc: 'Identify missing search results, inconsistent product attributes and filtering problems.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and maintain compatibility with existing customizations.',
  },
  {
    num: '04',
    title: 'Application Troubleshooting',
    desc: 'Resolve integration issues and evaluate applications affecting store functionality.',
  },
  {
    num: '05',
    title: 'Performance Monitoring',
    desc: 'Review loading behavior and address technical performance concerns.',
  },
  {
    num: '06',
    title: 'Ongoing Development',
    desc: 'Introduce additional features, updated collections and new purchasing functionality.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Focused Development',
    desc: 'I structure your online store around your products, operational requirements and customer purchasing habits.',
  },
  {
    num: '02',
    title: 'Technical Shopify Expertise',
    desc: 'I develop personalized storefront features using Shopify Liquid, structured product data and compatible applications.',
  },
  {
    num: '03',
    title: 'Customer-Friendly Design',
    desc: 'I make complex product information easier to explore, understand and compare.',
  },
  {
    num: '04',
    title: 'Scalable Product Organization',
    desc: 'I develop manageable catalog structures that accommodate new products and categories.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clearly defined deliverables, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I provide continued assistance with website maintenance, technical troubleshooting and future development.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, target customers, inventory structure and online selling objectives.',
  },
  {
    step: '02',
    title: 'Product Data Planning',
    desc: 'I review your catalog, specifications, compatibility information and required filtering options.',
  },
  {
    step: '03',
    title: 'Storefront Design',
    desc: 'I create product-focused layouts that communicate your brand identity and simplify navigation.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop necessary functionality and integrate selected business applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test product searches, compatibility selections, variations, shipping conditions and checkout functionality using sample orders.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by guidance on managing products, specifications, collections and everyday store operations.',
  },
];

const ID_CITIES = [
  'Boise',
  'Meridian',
  'Nampa',
  'Idaho Falls',
  'Pocatello',
  'Caldwell',
  "Coeur d'Alene",
  'Twin Falls',
  'Rexburg',
  'Eagle',
  'Moscow',
  'Lewiston',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Idaho?',
    a: 'The cost depends on your product catalog, design requirements, custom functionality and application integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Idaho business?',
    a: 'Yes. I work remotely with Idaho businesses and provide personalized development, project updates and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify store for agricultural equipment and replacement parts?',
    a: 'Yes. I develop specialized online stores with equipment categories, technical specifications, product compatibility information and advanced search functionality.',
  },
  {
    q: '04. Can customers search for products using part numbers?',
    a: 'Yes. I can configure product searches using SKU numbers, manufacturer references and alternative product codes when supported by your catalog and search tools.',
  },
  {
    q: '05. Can you create a make, model and year product finder?',
    a: 'Yes. I can develop compatible product filtering systems using verified product data, Shopify metafields and suitable applications or custom development.',
  },
  {
    q: '06. Can you import a large product catalog into Shopify?',
    a: 'Yes. I can prepare structured product data, organize variations and perform sample imports before transferring the complete catalog.',
  },
  {
    q: '07. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create custom theme sections, dynamic product templates, specification tables and interactive product selection features.',
  },
  {
    q: '08. Can you migrate my WooCommerce store to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and existing website content, including redirect planning.',
  },
  {
    q: "09. Can you improve my Shopify store's loading speed?",
    a: 'Yes. I review product images, theme resources, application scripts and loading behavior to identify performance issues and implement appropriate improvements.',
  },
  {
    q: '10. Do you offer Shopify SEO services?',
    a: 'Yes. I optimize collection pages, product descriptions, metadata, internal links and technical website elements to support organic search visibility.',
  },
  {
    q: '11. Can I manage product compatibility information myself?',
    a: 'Yes. I can configure editable product attributes and provide guidance on updating compatibility records, technical specifications and product information.',
  },
  {
    q: '12. Can you add wholesale and quotation functionality?',
    a: 'Yes. I can introduce suitable wholesale ordering features, quantity-based purchasing options and quotation functionality based on your Shopify plan and business requirements.',
  },
  {
    q: '13. Do you provide ongoing Shopify maintenance services?',
    a: 'Yes. I offer continued technical support, catalog improvements, application troubleshooting, theme customization and additional development assistance.',
  },
];

export default function IdahoShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.id-shp-anim', {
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
            className="id-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Idaho</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="id-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Idaho
              </div>

              <h1 className="id-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Help Customers Find the Right Product,{' '}
                <span className="text-volt-light dark:text-volt">Faster</span>
              </h1>

              <div className="id-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Idaho businesses that want
                  to simplify product discovery, improve online purchasing and manage their stores
                  more efficiently.
                </p>
                <p>
                  From agricultural equipment suppliers in Twin Falls to outdoor retailers in
                  Boise, I create customer-friendly eCommerce experiences built around real
                  purchasing needs.
                </p>
              </div>

              <div className="id-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 id-shp-anim">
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
                        Independent Shopify Developer • Serving Idaho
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
                      'Fitment & Compatibility',
                      'Part Number Search',
                      'Shopify Metafields',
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
          <div className="lg:col-span-5 id-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Idaho Businesses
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

          <div className="lg:col-span-7 id-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                storefront design, product catalog development and eCommerce optimization.
              </p>
              <p>
                I understand that selling equipment, replacement parts and specialized products
                online requires more than attractive product photography. Customers need accurate
                specifications, convenient search options and reliable compatibility information
                before making a purchase.
              </p>
              <p>
                I bring these elements together to create Shopify stores that are easy to navigate,
                professionally designed and practical to manage.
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
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Idaho
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Flexible eCommerce development services for launching, improving and expanding your
                online business.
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
                className={`id-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — PRODUCT COMPATIBILITY SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRODUCT COMPATIBILITY SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Product Compatibility Development — Make Sure Customers Find the Right Fit
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Two replacement parts may look almost identical while serving completely different
                equipment models.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify product compatibility features that help customers narrow their
                options using verified product attributes and manufacturer specifications.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Product Compatibility Features ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPATIBILITY_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — PRACTICAL SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PRACTICAL SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From an Equipment Model to the Correct Replacement Part
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine an Idaho agricultural supplier selling replacement filters, belts and
              maintenance components for different farming equipment. A customer needs a
              replacement filter but only knows the equipment manufacturer and model.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A structured Shopify product finder can guide them through the selection process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {EQUIPMENT_FINDER_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="id-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            This shopping experience can help reduce incorrect selections, purchasing uncertainty and
            unnecessary customer support requests.
          </div>
        </div>
      </section>

      {/* 06 — PRODUCT CATALOG MANAGEMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRODUCT CATALOG MANAGEMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Organize Large Product Catalogs With Confidence
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Managing hundreds or thousands of products becomes easier when consistent product
                information and collection structures are established from the beginning.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Idaho retailers and equipment suppliers create organized Shopify catalogs that
                are convenient for customers and store administrators.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Organize My Product Catalog ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATALOG_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 07 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Idaho Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop customized online stores around your industry, product requirements and
              customer purchasing behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine thoughtful design, product organization and customer-friendly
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
                className="id-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 09 — SHOPIFY STORE OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY STORE OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Complex Products Easier to Purchase
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers buying specialized products often need detailed information before
                placing an order.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify conversion optimization services that help customers evaluate their
                options and complete purchases with greater confidence.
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
            {OPTIMIZATION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 10 — SHIPPING & WHOLESALE SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHIPPING &amp; WHOLESALE SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Flexible Ordering for Different Business Needs
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              An online store selling small replacement parts and large equipment accessories may
              require different purchasing and fulfillment options.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I help Idaho businesses configure Shopify functionality around the products they sell
              and the customers they serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHOLESALE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 id-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Idaho Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A practical online store can help independent retailers, local suppliers and growing
              businesses reach customers beyond their physical locations.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I offer personalized Shopify development solutions that prioritize essential
              functionality and leave room for future expansion.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced product finders, wholesale features and inventory integrations can be
              introduced as your business requirements develop.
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

          <div className="lg:col-span-6 id-shp-anim">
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

      {/* 12 — SHOPIFY REDESIGN & MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY REDESIGN &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Improve Your Existing Shopify Store
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your website should remain convenient to use as your product catalog expands and
                your business requirements change.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify store redesign and maintenance services to help Idaho businesses
                manage technical challenges and improve their existing storefronts.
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
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 13 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the importance of accurate product
              information, intuitive design and reliable eCommerce functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 14 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-10">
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
                className="id-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 15 — SERVICE AREAS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="id-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Idaho
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Idaho.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re expanding an equipment supply business in Twin Falls or launching
              an outdoor retail store in Boise, I offer personalized collaboration through online
              consultations, shared previews and direct communication.
            </p>
          </div>

          <div className="id-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {ID_CITIES.map((city) => (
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

      {/* 16 — FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="id-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Idaho
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`id-shp-anim rounded-2xl border transition-colors ${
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

      {/* 17 — FINAL CALL TO ACTION */}
      <section className="w-full">
        <div className="id-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Make Online Shopping Simpler?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Help your customers find compatible products, understand technical specifications and
            complete their orders with confidence. Whether you&apos;re launching a new Idaho-based
            online business or improving an existing Shopify store, I can help you create a
            reliable shopping experience that supports your business operations.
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
