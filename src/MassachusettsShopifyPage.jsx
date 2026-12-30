import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Digital Product Development',
  'Shopify Liquid Customization',
  'eCommerce Experience Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive storefront with thoughtful typography, engaging product visuals and responsive layouts that communicate your brand identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your online business for launch with organized collections, product listings, payment configuration and appropriate fulfillment settings.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing Shopify theme with custom navigation, promotional sections, interactive elements and flexible product templates.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Build dynamic product pages, reusable storefront components and specialized functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Transform an outdated website with improved product organization, modern visual presentation and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer products, collections, supported customer records and essential website content to Shopify with organized migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront performance by optimizing images, reviewing application scripts and addressing inefficient theme resources.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect digital delivery applications, email marketing platforms, subscription tools, customer reviews and inventory management systems.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility through optimized product pages, collection descriptions, metadata, internal linking and technical SEO enhancements.',
  },
];

const DIGITAL_PRODUCT_FEATURES = [
  {
    num: '01',
    title: 'Automated Digital Downloads',
    desc: 'Deliver purchased files through compatible Shopify applications after successful payment.',
  },
  {
    num: '02',
    title: 'Multiple File Formats',
    desc: 'Organize products available in formats such as PDF, EPUB, ZIP and other supported file types.',
  },
  {
    num: '03',
    title: 'Download Access Management',
    desc: 'Configure available download limits, access settings and expiration options through suitable delivery applications.',
  },
  {
    num: '04',
    title: 'Product Previews',
    desc: 'Display sample pages, screenshots and selected previews to help customers understand what they are purchasing.',
  },
  {
    num: '05',
    title: 'Digital Product Bundles',
    desc: 'Combine related resources, templates and downloadable materials into convenient product packages.',
  },
  {
    num: '06',
    title: 'Customer Delivery Emails',
    desc: 'Customize supported email notifications with download instructions and essential product information.',
  },
];

const FULFILLMENT_TYPES = [
  {
    tag: 'PHYSICAL PRODUCTS',
    title: 'For merchandise requiring shipping or collection.',
    points: [
      'Inventory Management',
      'Product Variations',
      'Shipping Configuration',
      'Local Pickup Options',
      'Order Tracking',
      'Delivery Notifications',
    ],
  },
  {
    tag: 'DIGITAL PRODUCTS',
    title: 'For downloadable files and creative resources.',
    points: [
      'Automated File Delivery',
      'Digital Product Previews',
      'Download Access Controls',
      'Multiple File Formats',
      'Customer Instructions',
      'Digital Fulfillment Notifications',
    ],
  },
  {
    tag: 'COMBINATION PRODUCTS',
    title: 'For purchases containing physical and digital items.',
    points: [
      'Printed Books With Digital Editions',
      'Physical Products With Downloadable Guides',
      'Creative Kits With Digital Resources',
      'Product Bundles',
      'Separate Fulfillment Instructions',
      'Combined Order Summaries',
    ],
  },
];

const BOOKSTORE_FEATURES = [
  {
    num: '01',
    title: 'Explore Books by Category',
    desc: 'Organize collections around subjects, genres, authors and reading interests.',
  },
  {
    num: '02',
    title: 'Preview Before Purchasing',
    desc: 'Allow readers to explore selected sample pages, book descriptions and tables of contents.',
  },
  {
    num: '03',
    title: 'Choose a Preferred Format',
    desc: 'Display available hardcover, paperback and digital editions with clear pricing.',
  },
  {
    num: '04',
    title: 'Purchase Combined Editions',
    desc: 'Offer eligible physical and digital editions together through convenient product bundles.',
  },
  {
    num: '05',
    title: 'Access Digital Files',
    desc: 'Deliver purchased digital editions through compatible download applications.',
  },
  {
    num: '06',
    title: 'Discover Related Publications',
    desc: 'Recommend relevant books, additional resources and other publications by the same author.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An editorial-inspired shopping experience featuring elegant layouts, interactive color variations and organized product collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated storefront designed around fragrance discovery, product education and curated collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '03',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifts & Subscriptions',
    desc: 'A premium eCommerce experience featuring personalized gift selections, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '04',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A visually consistent Shopify store showcasing candles, room sprays and body care products through engaging product presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Publishing & Online Bookstores',
    desc: 'Printed books, digital editions, sample chapters and author collections.',
  },
  {
    num: '02',
    title: 'Educational Resources',
    desc: 'Downloadable worksheets, study materials, teaching resources and digital learning products.',
  },
  {
    num: '03',
    title: 'Creative & Design Businesses',
    desc: 'Digital templates, design assets, printable artwork and creative product bundles.',
  },
  {
    num: '04',
    title: 'Technology & Electronics',
    desc: 'Technical specifications, product comparisons, compatible accessories and downloadable documentation.',
  },
  {
    num: '05',
    title: 'Fashion & Independent Retail',
    desc: 'Interactive lookbooks, size selections, seasonal collections and mobile shopping experiences.',
  },
  {
    num: '06',
    title: 'Beauty & Personal Care',
    desc: 'Ingredient information, product recommendations, skincare bundles and subscription functionality.',
  },
  {
    num: '07',
    title: 'Art & Photography',
    desc: 'Digital downloads, physical prints, product previews and license selection options.',
  },
  {
    num: '08',
    title: 'Home & Lifestyle Brands',
    desc: 'Product galleries, custom variations, coordinated collections and complementary recommendations.',
  },
];

const CUSTOM_FEATURES = [
  {
    num: '01',
    title: 'Dynamic Product Templates',
    desc: 'Display different information and purchasing options for physical and digital products.',
  },
  {
    num: '02',
    title: 'Interactive Product Previews',
    desc: 'Introduce image galleries, sample documents and supported preview experiences.',
  },
  {
    num: '03',
    title: 'Advanced Product Filtering',
    desc: 'Help customers explore products by category, format, subject, price and availability.',
  },
  {
    num: '04',
    title: 'Custom Collection Pages',
    desc: 'Create dedicated shopping experiences for authors, product series, educational topics and promotional campaigns.',
  },
  {
    num: '05',
    title: 'Product Licensing Options',
    desc: 'Display available personal and commercial usage options according to your own licensing terms.',
  },
  {
    num: '06',
    title: 'Editable Theme Sections',
    desc: 'Give your team the flexibility to update featured products, promotional content and homepage layouts.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Product Descriptions',
    desc: 'Explain what each purchase includes, how it is delivered and who it is suitable for.',
  },
  {
    num: '02',
    title: 'File Format Information',
    desc: 'Display relevant file formats, software requirements and compatibility details.',
  },
  {
    num: '03',
    title: 'Product Demonstrations',
    desc: 'Introduce previews and visual examples that communicate the value of your products.',
  },
  {
    num: '04',
    title: 'Transparent Purchasing Options',
    desc: 'Clearly distinguish individual products, bundles, licensing options and available editions.',
  },
  {
    num: '05',
    title: 'Mobile-Friendly Shopping',
    desc: 'Improve product browsing, variation selection and access instructions across smaller screens.',
  },
  {
    num: '06',
    title: 'Post-Purchase Guidance',
    desc: 'Provide customers with clear next steps for accessing their purchases and requesting assistance.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Website Design',
  'Complicated Product Navigation',
  'Confusing Digital Delivery Instructions',
  'Inconsistent Product Templates',
  'Poor Mobile Shopping Experiences',
  'Slow-Loading Collection Pages',
  'Unorganized Product Categories',
  'Limited Storefront Customization',
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Digital Download Configuration',
  'Custom Product Templates',
  'Payment Gateway Setup',
  'Physical Product Shipping Settings',
  'Customer Review Integration',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Digital Product Updates',
    desc: 'Replace outdated resources and manage supported file versions through your delivery application.',
  },
  {
    num: '02',
    title: 'Download Functionality Testing',
    desc: 'Review customer notifications, download links and supported access settings.',
  },
  {
    num: '03',
    title: 'Product Catalog Management',
    desc: 'Update product descriptions, available editions, collection structures and pricing.',
  },
  {
    num: '04',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and preserve compatibility with existing custom functionality.',
  },
  {
    num: '05',
    title: 'Application Troubleshooting',
    desc: 'Resolve delivery application issues, integration conflicts and storefront errors.',
  },
  {
    num: '06',
    title: 'Performance Monitoring',
    desc: 'Evaluate loading behavior and identify opportunities to improve website efficiency.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Personalized Development',
    desc: 'I plan your storefront around your product types, customer preferences and business objectives.',
  },
  {
    num: '02',
    title: 'Custom Shopify Expertise',
    desc: 'I develop specialized functionality using Shopify Liquid and compatible eCommerce applications.',
  },
  {
    num: '03',
    title: 'Customer-Focused Design',
    desc: 'I make product information, purchase options and delivery instructions easy to understand.',
  },
  {
    num: '04',
    title: 'Flexible Store Management',
    desc: 'I create editable storefront components that simplify routine product updates and promotional changes.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project requirements, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I provide continued assistance with maintenance, digital delivery improvements and additional development.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, target audience, existing sales channels and online business objectives.',
  },
  {
    step: '02',
    title: 'Product & Fulfillment Planning',
    desc: 'I organize your collections, product formats, digital delivery requirements and physical shipping options.',
  },
  {
    step: '03',
    title: 'Website Design',
    desc: 'I create visually engaging layouts that highlight your products and simplify purchasing decisions.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, configure product functionality and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Testing & Verification',
    desc: 'I test digital downloads, file access, physical orders, combined purchases and mobile shopping functionality.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by practical guidance on managing products, updating digital resources and processing orders.',
  },
];

const MA_CITIES = [
  'Boston',
  'Worcester',
  'Springfield',
  'Cambridge',
  'Lowell',
  'Brockton',
  'Quincy',
  'Lynn',
  'New Bedford',
  'Fall River',
  'Newton',
  'Somerville',
  'Framingham',
  'Salem',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Massachusetts?',
    a: 'The cost depends on your product catalog, design requirements, digital delivery functionality and third-party integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Massachusetts business?',
    a: 'Yes. I work remotely with Massachusetts businesses and provide personalized development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify store for digital products?',
    a: 'Yes. I develop Shopify stores for eBooks, downloadable templates, educational resources, digital artwork and other supported digital products.',
  },
  {
    q: '04. Can Shopify automatically deliver digital files after payment?',
    a: 'Yes. I can configure compatible digital download applications to deliver purchased files automatically after successful payment.',
  },
  {
    q: '05. Can I sell physical and digital products in the same Shopify store?',
    a: 'Yes. I can configure separate fulfillment workflows for physical merchandise and downloadable products while maintaining a consistent shopping experience.',
  },
  {
    q: '06. Can customers purchase printed books and digital editions together?',
    a: 'Yes. I can configure supported product bundles and test the separate delivery processes for physical books and digital files.',
  },
  {
    q: '07. Can I control how many times customers download a file?',
    a: 'Depending on your selected digital delivery application, I can configure available download limits, expiration periods and supported access restrictions.',
  },
  {
    q: '08. Can you create product previews for downloadable resources?',
    a: 'Yes. I can introduce sample pages, screenshots, preview images and selected demonstrations to help customers evaluate digital products before purchasing.',
  },
  {
    q: '09. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop dynamic product templates, interactive storefront components, editable sections and personalized purchasing features using Shopify Liquid.',
  },
  {
    q: '10. Can you migrate my WooCommerce digital product store to Shopify?',
    a: 'Yes. I can migrate supported product information and organize digital files. Existing download permissions, purchase history and customer access require a separate compatibility review.',
  },
  {
    q: '11. Can you redesign my existing Shopify website?',
    a: "Yes. I can improve your website's visual identity, navigation, product presentation, mobile usability and digital purchasing experience.",
  },
  {
    q: '12. Do you provide Shopify speed optimization services?',
    a: 'Yes. I review product images, theme code, application scripts and loading performance to identify and address potential slowdowns.',
  },
  {
    q: "13. Can you improve my Shopify store's organic search visibility?",
    a: 'Yes. I optimize product pages, collection descriptions, metadata, internal links and technical website elements to support organic search performance.',
  },
  {
    q: '14. Will I be able to update digital products independently?',
    a: 'Yes. I provide practical guidance on uploading files, managing product information, updating delivery settings and organizing collections.',
  },
  {
    q: '15. Do you provide Shopify maintenance after launch?',
    a: 'Yes. I offer continued technical assistance, download functionality reviews, application troubleshooting, theme modifications and additional development support.',
  },
];

export default function MassachusettsShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ma-shp-anim', {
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
            className="ma-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Massachusetts</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ma-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Massachusetts
              </div>

              <h1 className="ma-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Sell Physical Products, Digital Downloads and{' '}
                <span className="text-volt-light dark:text-volt">Everything in Between</span>
              </h1>

              <div className="ma-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I create professional Shopify websites for Massachusetts businesses, independent
                  publishers and creative entrepreneurs looking to simplify online selling.
                </p>
                <p>
                  From digital product creators in Boston to established retailers in Worcester, I
                  develop customized eCommerce experiences that make discovering, purchasing and
                  accessing products convenient.
                </p>
              </div>

              <div className="ma-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 ma-shp-anim">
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
                        Independent Shopify Developer • Serving Massachusetts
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
                      'Digital Downloads',
                      'Online Bookstores',
                      'Physical + Digital',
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
          <div className="lg:col-span-5 ma-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Massachusetts Businesses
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

          <div className="lg:col-span-7 ma-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                storefront design, digital product delivery and eCommerce optimization.
              </p>
              <p>
                I help businesses build online stores that accommodate different product types,
                purchasing preferences and fulfillment requirements.
              </p>
              <p>
                Whether you&apos;re launching an online bookstore, selling downloadable resources or
                expanding an existing retail business, I develop Shopify solutions around your
                customers and operational needs.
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
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Massachusetts
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Personalized development solutions for launching, managing and expanding your online
                business.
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
                className={`ma-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — DIGITAL PRODUCT DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                DIGITAL PRODUCT DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Digital Product Setup for Massachusetts Businesses — Turn Your Knowledge
                and Creativity Into Downloadable Products
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Selling digital products requires a straightforward purchasing experience and a
                reliable way to deliver purchased files.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I configure Shopify stores that allow creators, publishers and businesses to
                organize digital products and automate supported delivery processes.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build My Digital Product Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIGITAL_PRODUCT_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — PHYSICAL & DIGITAL ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PHYSICAL &amp; DIGITAL ECOMMERCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              One Shopify Store. Multiple Ways to Sell.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Many businesses offer both physical merchandise and downloadable resources. I organize
              these purchasing experiences so customers understand what they will receive and how
              each item will be delivered.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {FULFILLMENT_TYPES.map((type) => (
              <CircleBox
                key={type.tag}
                overlayClass="bg-volt/12"
                className="ma-shp-anim rounded-3xl p-7 sm:p-8 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                  {type.tag}
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-5">{type.title}</h3>
                <div className="space-y-2.5">
                  {type.points.map((pt) => (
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

          <div className="ma-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I configure and test each purchasing workflow to ensure customers receive clear
            instructions for every product type.
          </div>
        </div>
      </section>

      {/* 06 — ONLINE BOOKSTORE DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                ONLINE BOOKSTORE DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Create a Better Shopping Experience for Readers
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Imagine an independent Massachusetts publisher selling printed books, digital
                editions and educational resources through the same Shopify website. Some customers
                prefer a hardcover edition, while others want immediate access to a downloadable
                version.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                A well-organized bookstore can accommodate both preferences.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Online Bookstore ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BOOKSTORE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine professional website design, product storytelling and
                customer-friendly shopping functionality across different industries.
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
                className="ma-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Massachusetts Businesses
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
                className="ma-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 09 — CUSTOM SHOPIFY DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                CUSTOM SHOPIFY DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Extend Your Store With Purpose-Built Features
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your products may require specialized functionality that isn&apos;t included in a
                standard Shopify theme.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop customized features that improve product presentation and simplify
                everyday store management.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore Custom Development ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOM_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Help Customers Understand Exactly What They&apos;re Buying
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing digital products often have questions about file formats,
                access methods, compatibility and included resources.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I optimize product pages around these purchasing decisions to reduce uncertainty and
                improve the shopping experience.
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
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 ma-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Give Your Existing Store a Fresh Direction
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              An established online business may outgrow its original website as new products,
              categories and fulfillment requirements are introduced.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help Massachusetts businesses redesign their Shopify stores around current customer
              expectations and operational priorities.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I evaluate your existing website before recommending improvements, helping you preserve
              valuable functionality and focus on meaningful changes.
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

          <div className="lg:col-span-6 ma-shp-anim">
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
          <div className="lg:col-span-6 ma-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Massachusetts Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              An independent creator or small retailer can launch a professional online store
              without investing in unnecessary functionality.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help startups, publishers and creative entrepreneurs identify essential features and
              establish a practical development plan.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced digital delivery controls, subscription experiences and custom integrations
              can be introduced as your business expands.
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

          <div className="lg:col-span-6 ma-shp-anim">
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

      {/* 13 — SHOPIFY MIGRATION & MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ma-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MIGRATION &amp; MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Products Accessible and Your Store Updated
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Digital product businesses need to manage file updates, customer access and
                changing product information alongside everyday website maintenance.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify support to help businesses maintain a reliable shopping
                experience.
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
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ma-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the different requirements of physical
              and digital eCommerce.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ma-shp-anim max-w-3xl mb-10">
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
                className="ma-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ma-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Massachusetts
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Massachusetts.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching an educational resource store in Cambridge or expanding
              an established retail business in Boston, I offer personalized collaboration through
              scheduled meetings, shared previews and direct communication.
            </p>
          </div>

          <div className="ma-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {MA_CITIES.map((city) => (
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
        <div className="ma-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Massachusetts
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ma-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ma-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Turn Your Products and Expertise Into an Online Business
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give customers a convenient way to discover your products, purchase their preferred
            formats and access the resources they need. Whether you&apos;re launching a digital
            product store or expanding an established Massachusetts eCommerce business, I&apos;m
            ready to help you build a professional Shopify website that supports your future growth.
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
