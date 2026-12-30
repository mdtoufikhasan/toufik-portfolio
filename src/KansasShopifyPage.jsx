import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'B2B & Industrial eCommerce',
  'Shopify Liquid Development',
  'Quote Request Functionality',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a professional storefront with clear navigation, consistent branding and responsive layouts that help customers explore your products.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your online store with organized product collections, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with advanced navigation menus, custom product layouts, promotional banners and editable content sections.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Extend your storefront with dynamic product templates, interactive purchasing options and custom functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Improve your existing website with modern layouts, simplified product discovery and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move products, collections, supported customer records and essential website content to Shopify with organized data transfers and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance through optimized images, efficient theme resources and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect quotation tools, inventory management, accounting platforms, email marketing and customer relationship management applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility with optimized product pages, collection descriptions, metadata, internal linking and technical SEO enhancements.',
  },
];

const QUOTATION_FEATURES = [
  {
    num: '01',
    title: 'Request a Quote Buttons',
    desc: 'Display quotation options on selected products that require personalized pricing.',
  },
  {
    num: '02',
    title: 'Multi-Product Quote Lists',
    desc: 'Allow customers to collect several products in a single quotation request.',
  },
  {
    num: '03',
    title: 'Custom Product Requirements',
    desc: 'Capture necessary specifications, measurements, quantities and configuration preferences.',
  },
  {
    num: '04',
    title: 'File Upload Functionality',
    desc: 'Enable customers to submit relevant drawings, reference documents or project specifications through compatible tools.',
  },
  {
    num: '05',
    title: 'Quantity-Based Inquiries',
    desc: 'Collect purchasing quantities and packaging requirements for commercial orders.',
  },
  {
    num: '06',
    title: 'Quote-to-Order Functionality',
    desc: 'Connect approved quotations with supported ordering workflows to help customers complete their purchases.',
  },
];

const DIRECT_PURCHASE_POINTS = [
  'Visible Product Pricing',
  'Available Stock Information',
  'Product Variation Selection',
  'Add-to-Cart Functionality',
  'Online Payment Options',
  'Shipping Calculations',
];

const QUOTE_REQUEST_POINTS = [
  'Custom Pricing Requests',
  'Bulk Quantity Selection',
  'Technical Specifications',
  'Project Requirement Details',
  'Supporting Documents',
  'Sales Team Follow-Up',
];

const B2B_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Find the Product',
    desc: 'The customer searches by product category, reference number or technical specification.',
  },
  {
    step: '02',
    title: 'Review Technical Details',
    desc: 'They examine dimensions, compatible materials, available configurations and product documentation.',
  },
  {
    step: '03',
    title: 'Specify Requirements',
    desc: 'The customer selects the required quantity and provides any additional customization details.',
  },
  {
    step: '04',
    title: 'Submit a Quote Request',
    desc: 'Selected products and project requirements are grouped into one organized inquiry.',
  },
  {
    step: '05',
    title: 'Receive a Personalized Estimate',
    desc: 'The supplier reviews the request and prepares pricing based on availability, customization and delivery requirements.',
  },
];

const CATALOG_FEATURES = [
  {
    num: '01',
    title: 'Advanced Product Search',
    desc: 'Help customers find products using model numbers, manufacturer references and familiar industry terminology.',
  },
  {
    num: '02',
    title: 'Specification-Based Filtering',
    desc: 'Organize products by measurements, materials, operating requirements and relevant technical attributes.',
  },
  {
    num: '03',
    title: 'Product Comparison Tables',
    desc: 'Allow buyers to review important differences between similar equipment and tools.',
  },
  {
    num: '04',
    title: 'Downloadable Documents',
    desc: 'Provide access to manufacturer manuals, technical data sheets and product guides.',
  },
  {
    num: '05',
    title: 'Compatible Components',
    desc: 'Display approved accessories, replacement parts and complementary equipment.',
  },
  {
    num: '06',
    title: 'Custom Product Templates',
    desc: 'Present relevant specifications according to individual product categories using structured Shopify data.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary storefront featuring bold photography, organized product collections and intuitive navigation.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '02',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant shopping experience with editorial layouts, interactive color selections and carefully structured product pages.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated fragrance website designed around scent discovery, individual products and curated collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting & Subscriptions',
    desc: 'A premium eCommerce experience featuring seasonal gift boxes, subscription options and personalized shopping features.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Industrial Equipment',
    desc: 'Technical specifications, quotation requests, equipment comparisons and product documentation.',
  },
  {
    num: '02',
    title: 'Agriculture & Farm Supplies',
    desc: 'Equipment compatibility, seasonal collections, replacement parts and bulk purchasing options.',
  },
  {
    num: '03',
    title: 'Manufacturing & Distribution',
    desc: 'Commercial product catalogs, wholesale pricing, customer accounts and specialized order requests.',
  },
  {
    num: '04',
    title: 'Tools & Hardware',
    desc: 'Advanced product filtering, reference number searches and accessory recommendations.',
  },
  {
    num: '05',
    title: 'Automotive & Replacement Parts',
    desc: 'Vehicle compatibility information, component searches and installation resources.',
  },
  {
    num: '06',
    title: 'Construction & Building Materials',
    desc: 'Material selections, quantity requirements, project-based pricing and delivery inquiries.',
  },
  {
    num: '07',
    title: 'Fashion & Retail',
    desc: 'Interactive product variations, curated collections, promotional campaigns and mobile shopping functionality.',
  },
  {
    num: '08',
    title: 'Food & Specialty Products',
    desc: 'Package selections, product bundles, recurring purchases and flexible fulfillment configurations.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Purchasing Options',
    desc: 'Help customers understand whether a product is available for immediate purchase or requires a quotation.',
  },
  {
    num: '02',
    title: 'Complete Product Information',
    desc: 'Present measurements, specifications, materials and purchasing requirements in accessible layouts.',
  },
  {
    num: '03',
    title: 'Strategic Calls to Action',
    desc: 'Position purchasing and inquiry buttons where customers naturally make decisions.',
  },
  {
    num: '04',
    title: 'Customer Confidence',
    desc: 'Display relevant warranties, delivery information, product documentation and authentic customer feedback.',
  },
  {
    num: '05',
    title: 'Simplified Inquiry Process',
    desc: 'Collect essential purchasing details without unnecessary complexity.',
  },
  {
    num: '06',
    title: 'Mobile Accessibility',
    desc: 'Make technical information, product selectors and quotation functionality convenient across different devices.',
  },
];

const INTEGRATIONS = [
  {
    num: '01',
    title: 'Inventory Management',
    desc: 'Coordinate supported product availability and inventory information across sales channels.',
  },
  {
    num: '02',
    title: 'Customer Relationship Management',
    desc: 'Connect customer inquiries and quotation requests with compatible CRM platforms.',
  },
  {
    num: '03',
    title: 'Accounting Applications',
    desc: 'Integrate supported accounting tools to simplify financial record management.',
  },
  {
    num: '04',
    title: 'Shipping & Freight Solutions',
    desc: 'Connect eligible shipping services and freight quotation tools for different product requirements.',
  },
  {
    num: '05',
    title: 'Email Automation',
    desc: 'Configure relevant follow-up communications, order notifications and customer updates.',
  },
  {
    num: '06',
    title: 'Product Data Management',
    desc: 'Organize product information and supported synchronization workflows for growing catalogs.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Management',
  'Customized Product Templates',
  'Product Search and Filtering',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Basic Quotation Functionality',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Website Redesign',
    desc: 'Refresh outdated page layouts, inconsistent branding and complicated navigation.',
  },
  {
    num: '02',
    title: 'Product Catalog Updates',
    desc: 'Manage new products, discontinued items, technical specifications and collection structures.',
  },
  {
    num: '03',
    title: 'Quotation Functionality Testing',
    desc: 'Review pricing requests, product selections and customer inquiry notifications.',
  },
  {
    num: '04',
    title: 'Theme Maintenance',
    desc: 'Manage theme improvements and test compatibility with existing customizations.',
  },
  {
    num: '05',
    title: 'Application Troubleshooting',
    desc: 'Resolve integration conflicts and address application-related functionality problems.',
  },
  {
    num: '06',
    title: 'Performance Monitoring',
    desc: 'Review loading behavior and identify opportunities to improve storefront efficiency.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Specific Development',
    desc: 'I develop your Shopify store around your products, customer groups and sales processes.',
  },
  {
    num: '02',
    title: 'Technical Shopify Expertise',
    desc: 'I create custom functionality using Shopify Liquid, structured product data and compatible applications.',
  },
  {
    num: '03',
    title: 'Practical eCommerce Solutions',
    desc: 'I evaluate existing platform capabilities before recommending additional development or paid applications.',
  },
  {
    num: '04',
    title: 'Organized Store Management',
    desc: 'I develop manageable product structures that simplify everyday updates and future catalog expansion.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project requirements, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I offer continued assistance with website maintenance, new functionality and additional development.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your product catalog, customer requirements, pricing structure and sales objectives.',
  },
  {
    step: '02',
    title: 'Purchasing Strategy',
    desc: 'I identify which products require direct checkout, quotation functionality or wholesale ordering options.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I create professional storefront layouts that simplify navigation and communicate important product information.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop purchasing features and integrate selected business applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test product selections, quotation requests, pricing visibility, mobile interactions and checkout functionality.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by guidance on managing products, reviewing inquiries and processing orders.',
  },
];

const KS_CITIES = [
  'Wichita',
  'Overland Park',
  'Kansas City',
  'Olathe',
  'Topeka',
  'Lawrence',
  'Shawnee',
  'Manhattan',
  'Lenexa',
  'Salina',
  'Hutchinson',
  'Leavenworth',
  'Garden City',
  'Dodge City',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Kansas?',
    a: 'The cost depends on your product catalog, design requirements, quotation functionality and third-party integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Kansas business?',
    a: 'Yes. I work remotely with Kansas businesses and provide personalized development services, regular communication and ongoing technical support.',
  },
  {
    q: '03. Can you add a Request a Quote button to Shopify?',
    a: 'Yes. I can introduce quotation buttons on selected product pages using compatible applications or customized storefront functionality.',
  },
  {
    q: '04. Can customers request pricing for multiple products at once?',
    a: 'Yes. A multi-product quotation system can allow customers to select several products, specify quantities and submit their requirements in a single inquiry.',
  },
  {
    q: '05. Can I hide product prices for selected customers?',
    a: 'Depending on your Shopify plan and business requirements, I can implement supported customer access and pricing controls using suitable platform features or applications.',
  },
  {
    q: '06. Can I sell standard products and quotation-based products in the same store?',
    a: 'Yes. I can configure separate purchasing options for standard retail products and specialized items that require personalized pricing.',
  },
  {
    q: '07. Can you build a Shopify website for industrial equipment?',
    a: 'Yes. I develop technical product catalogs with advanced filtering, specification tables, downloadable documentation and commercial quotation functionality.',
  },
  {
    q: '08. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create reusable theme sections, personalized product templates, dynamic content and custom storefront features using Shopify Liquid.',
  },
  {
    q: '09. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and existing website content, including URL redirect planning.',
  },
  {
    q: '10. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your website's appearance, product organization, navigation and purchasing functionality while preserving essential existing features.",
  },
  {
    q: '11. Do you offer Shopify speed optimization services?',
    a: 'Yes. I review theme resources, product images, application scripts and loading performance to identify and address potential slowdowns.',
  },
  {
    q: "12. Can you help improve my Shopify store's search visibility?",
    a: 'Yes. I optimize product pages, collection structures, metadata, internal links and technical website elements to support organic search performance.',
  },
  {
    q: '13. Can quotation requests integrate with my existing CRM?',
    a: 'I review your CRM platform, available integration options and required customer data before recommending a suitable solution.',
  },
  {
    q: '14. Will I be able to manage my Shopify store independently?',
    a: 'Yes. I provide practical guidance on managing products, updating technical specifications, reviewing quotation requests and processing orders.',
  },
  {
    q: '15. Do you provide ongoing Shopify maintenance services?',
    a: 'Yes. I offer technical troubleshooting, theme modifications, application management, catalog updates and additional development support.',
  },
];

export default function KansasShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ks-shp-anim', {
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
            className="ks-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Kansas</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ks-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Kansas
              </div>

              <h1 className="ks-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Turn Product Searches Into{' '}
                <span className="text-volt-light dark:text-volt">Orders and Business Inquiries</span>
              </h1>

              <div className="ks-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I develop professional Shopify websites for Kansas businesses that want to
                  showcase their products, simplify purchasing and generate qualified sales
                  inquiries.
                </p>
                <p>
                  From industrial equipment suppliers in Wichita to independent retailers in Kansas
                  City, I create customized eCommerce experiences that support both direct purchases
                  and quotation-based sales.
                </p>
              </div>

              <div className="ks-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 ks-shp-anim">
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
                        Independent Shopify Developer • Serving Kansas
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
                      'Quote Requests',
                      'Industrial & B2B',
                      'Shopify Liquid',
                      'Technical Catalogs',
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
          <div className="lg:col-span-5 ks-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Kansas Businesses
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

          <div className="lg:col-span-7 ks-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                eCommerce websites, technical product catalogs and B2B purchasing functionality.
              </p>
              <p>
                I understand that some products can be purchased immediately, while others require
                technical specifications, volume pricing or a conversation with your sales team.
              </p>
              <p>
                I develop Shopify stores that accommodate both purchasing journeys, helping
                businesses present complex products clearly and manage customer inquiries
                efficiently.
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
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Kansas
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Flexible Shopify development services designed around your products, customers and
                business operations.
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
                className={`ks-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SHOPIFY QUOTATION SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY QUOTATION SOLUTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Quote Request Setup for Kansas Businesses — Make It Easier for Customers to
                Request Custom Pricing
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Industrial equipment, specialized tools and bulk product orders often require
                individual pricing based on specifications, quantities and delivery requirements.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify quotation functionality that helps customers communicate their
                requirements and gives your sales team the information needed to prepare accurate
                estimates.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Quotation Requirements ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUOTATION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — FLEXIBLE PURCHASING EXPERIENCES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ks-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              FLEXIBLE PURCHASING EXPERIENCES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Let Customers Buy Directly or Request a Quote
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              A versatile Shopify store can accommodate standard retail products and specialized
              commercial orders within the same website.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I organize purchasing options according to how individual products are priced and
              fulfilled.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <CircleBox
              overlayClass="bg-volt/12"
              className="ks-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                DIRECT PURCHASE
              </div>
              <h3 className="text-2xl font-black mb-2">For Products With Standard Pricing</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                Give customers a convenient way to browse available products and complete their
                purchases online.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DIRECT_PURCHASE_POINTS.map((pt) => (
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
              className="ks-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                REQUEST A QUOTE
              </div>
              <h3 className="text-2xl font-black mb-2">For Customized and Commercial Orders</h3>
              <p className="text-sm text-charcoal/75 dark:text-white/75 mb-5">
                Help customers communicate their specific purchasing requirements before receiving a
                personalized estimate.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUOTE_REQUEST_POINTS.map((pt) => (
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

          <div className="ks-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Your store can display the appropriate purchasing option based on product type, customer
            eligibility and business requirements.
          </div>
        </div>
      </section>

      {/* 06 — PRACTICAL B2B SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ks-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PRACTICAL B2B SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Technical Research to a Qualified Sales Inquiry
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a Wichita-based supplier selling specialized cutting tools and industrial
              equipment. A manufacturing customer needs a particular tool in a custom size and
              wants pricing for 100 units.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A well-organized Shopify quotation experience can simplify the entire inquiry process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {B2B_JOURNEY_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="ks-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ks-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            This approach can reduce unnecessary email exchanges and help sales teams respond with
            more relevant information.
          </div>
        </div>
      </section>

      {/* 07 — TECHNICAL PRODUCT CATALOGS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                TECHNICAL PRODUCT CATALOGS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Present Complex Products With Clarity
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing specialized equipment need reliable product information before
                making a decision.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify product catalogs that make technical details easier to locate,
                understand and compare.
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
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine professional website design, structured product information
                and customer-friendly functionality across different eCommerce industries.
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
                className="ks-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="ks-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Kansas Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize each online store around its industry, purchasing requirements and
              customer expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ks-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Every Product Page Support Your Sales Process
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Depending on your business model, a valuable website conversion could be a
                completed purchase, a wholesale inquiry or a request for custom pricing.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I optimize Shopify storefronts around the actions that matter to your business.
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
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 11 — SHOPIFY BUSINESS INTEGRATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY BUSINESS INTEGRATIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Connect Your Store With Your Business Operations
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your online store can work alongside the software your team already uses to manage
                customers, products and orders.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I evaluate compatible integrations and configure them around your operational
                requirements.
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTEGRATIONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 ks-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Kansas Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional Shopify website can help local businesses introduce their products to
              new customers and simplify everyday sales activities.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help independent retailers, equipment suppliers and growing companies prioritize
              essential features within a practical development budget.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced pricing systems, wholesale accounts and business software integrations can be
              introduced as your requirements expand.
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

          <div className="lg:col-span-6 ks-shp-anim">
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
          <div className="ks-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY REDESIGN &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Aligned With Your Business
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                As your product range changes, your website may need updated specifications,
                improved navigation and additional purchasing functionality.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify website redesign and maintenance services to help Kansas
                businesses keep their storefronts accurate and convenient to use.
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
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ks-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Collaborate directly with a developer who understands both customer-facing website
              design and commercial purchasing requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ks-shp-anim max-w-3xl mb-10">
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
                className="ks-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ks-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Kansas
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, B2B customization and technical support
              to businesses throughout Kansas.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re expanding an industrial supply business in Wichita or launching an
              independent online store in Overland Park, I offer personalized collaboration through
              scheduled meetings, shared previews and direct communication.
            </p>
          </div>

          <div className="ks-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {KS_CITIES.map((city) => (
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
        <div className="ks-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Kansas
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ks-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ks-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Make It Easier for Customers to Do Business With You
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers a convenient way to explore products, request personalized pricing
            and complete their purchases. Whether you&apos;re launching a new Kansas-based
            eCommerce business or improving an established commercial storefront, I can help you
            build a Shopify website that supports your sales process and future growth.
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
