import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Development',
  'Fashion & Lifestyle eCommerce',
  'Shopify Liquid Programming',
  'Conversion-Focused Website Design',
  'Technical SEO & Performance',
];

const SERVICES = [
  {
    num: '01',
    title: 'Custom Shopify Website Design',
    desc: 'Create a distinctive storefront with personalized layouts, carefully selected typography, engaging visuals and consistent brand identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your store with professionally configured products, collections, navigation, payment gateways, shipping options and essential website pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Transform your existing theme with custom sections, interactive menus, personalized product templates and flexible homepage layouts.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: "Extend your store's functionality with custom Liquid programming, dynamic content, reusable components and advanced product features.",
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing website with modern aesthetics, improved usability and a more intuitive customer shopping journey.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your online business from WooCommerce, Wix, Squarespace or another supported platform to Shopify with organized data migration and redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront performance by optimizing product images, reviewing application scripts and reducing unnecessary theme resources.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect your store with email marketing, customer reviews, loyalty programs, subscriptions, inventory management and fulfillment applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Build a strong search foundation with optimized product pages, collection descriptions, metadata, internal linking and technical SEO improvements.',
  },
];

const FASHION_FEATURES = [
  {
    num: '01',
    title: 'Shoppable Lookbooks',
    desc: 'Connect campaign photography with featured products so customers can purchase individual pieces directly from your collections.',
  },
  {
    num: '02',
    title: 'Interactive Color Swatches',
    desc: 'Allow shoppers to explore available colors, patterns and variations with corresponding product images.',
  },
  {
    num: '03',
    title: 'Advanced Size Guides',
    desc: 'Present measurement charts, fit recommendations and sizing information close to purchasing options.',
  },
  {
    num: '04',
    title: 'Shop the Look',
    desc: 'Introduce coordinated outfits and complementary accessories that customers can explore together.',
  },
  {
    num: '05',
    title: 'Seasonal Collection Pages',
    desc: 'Create dedicated landing pages for limited editions, new arrivals, seasonal campaigns and product launches.',
  },
  {
    num: '06',
    title: 'Product Availability Features',
    desc: 'Display available sizes, sold-out variations and compatible back-in-stock notifications.',
  },
];

const SHOPPING_JOURNEY = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Capture attention with engaging homepage visuals, featured collections and clear navigation.',
  },
  {
    num: '02',
    title: 'Explore',
    desc: 'Help shoppers find relevant products using organized categories, intelligent filtering and convenient search functionality.',
  },
  {
    num: '03',
    title: 'Evaluate',
    desc: 'Provide detailed product photography, variation selectors, customer reviews and essential purchasing information.',
  },
  {
    num: '04',
    title: 'Purchase',
    desc: 'Make cart management straightforward with clear pricing, quantity controls and accessible checkout options.',
  },
  {
    num: '05',
    title: 'Return',
    desc: 'Encourage repeat visits through personalized recommendations, loyalty integrations and convenient reordering features.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion storefront featuring editorial lookbooks, interactive color selections and carefully organized clothing collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Fashion',
    desc: 'A contemporary streetwear experience combining bold visual storytelling, runway collections and product-focused layouts.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Luxury Fragrance',
    desc: 'A refined fragrance store designed around scent exploration, discovery sets and premium product presentation.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting',
    desc: 'A sophisticated gifting experience featuring curated gift boxes, seasonal collections and subscription options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const CUSTOM_FEATURES = [
  {
    num: '01',
    title: 'Custom Homepage Sections',
    desc: 'Create editable promotional banners, featured collections and interactive content blocks.',
  },
  {
    num: '02',
    title: 'Advanced Mega Menus',
    desc: 'Organize extensive product catalogs with visual navigation, featured categories and promotional content.',
  },
  {
    num: '03',
    title: 'Dynamic Product Templates',
    desc: 'Display different product information, specifications and content layouts based on individual product requirements.',
  },
  {
    num: '04',
    title: 'Product Personalization',
    desc: 'Introduce custom text fields, engraving options, gift messages and personalization features.',
  },
  {
    num: '05',
    title: 'Interactive Shopping Carts',
    desc: 'Add cart drawers, relevant product suggestions, shipping messages and convenient quantity controls.',
  },
  {
    num: '06',
    title: 'Custom Landing Pages',
    desc: 'Build dedicated pages for advertising campaigns, product launches, influencer collaborations and seasonal promotions.',
  },
];

const REDESIGN_SIGNS = [
  {
    num: '01',
    title: 'Outdated Visual Identity',
    desc: 'Refresh typography, color combinations, imagery and layout consistency.',
  },
  {
    num: '02',
    title: 'Complicated Navigation',
    desc: 'Reorganize menus and collections to make product discovery easier.',
  },
  {
    num: '03',
    title: 'Low Mobile Engagement',
    desc: 'Improve touch interactions, responsive layouts and mobile product browsing.',
  },
  {
    num: '04',
    title: 'Weak Product Presentation',
    desc: 'Introduce engaging product galleries, clear variations and organized product information.',
  },
  {
    num: '05',
    title: 'Slow Website Performance',
    desc: 'Review theme code, images and installed applications to address loading issues.',
  },
  {
    num: '06',
    title: 'Limited Customization',
    desc: 'Develop flexible sections that allow your team to manage future website updates.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Product Page Optimization',
    desc: 'Highlight product benefits, pricing, available variations and purchasing information.',
  },
  {
    num: '02',
    title: 'Customer Trust Elements',
    desc: 'Integrate authentic reviews, delivery information, return policies and relevant product details.',
  },
  {
    num: '03',
    title: 'Strategic Product Recommendations',
    desc: 'Introduce complementary products, coordinated collections and relevant alternatives.',
  },
  {
    num: '04',
    title: 'Mobile Shopping Improvements',
    desc: 'Make important product information and purchase buttons accessible across screen sizes.',
  },
  {
    num: '05',
    title: 'Shopping Cart Optimization',
    desc: 'Simplify order reviews, product quantity adjustments and checkout navigation.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Fashion & Streetwear',
    desc: 'Shoppable collections, size selectors, lookbooks and limited-edition product launches.',
  },
  {
    num: '02',
    title: 'Beauty & Skincare',
    desc: 'Ingredient information, shade selections, beauty bundles and subscription functionality.',
  },
  {
    num: '03',
    title: 'Jewelry & Accessories',
    desc: 'Detailed product galleries, personalization options and premium product displays.',
  },
  {
    num: '04',
    title: 'Health & Wellness',
    desc: 'Organized product information, recurring purchase options and curated collections.',
  },
  {
    num: '05',
    title: 'Home Décor & Furniture',
    desc: 'Room-based navigation, material selections, dimensions and product comparisons.',
  },
  {
    num: '06',
    title: 'Electronics & Technology',
    desc: 'Technical specifications, compatibility information and advanced product filtering.',
  },
  {
    num: '07',
    title: 'Food & Beverage',
    desc: 'Flavor selections, product bundles, subscription options and delivery information.',
  },
  {
    num: '08',
    title: 'Art & Creative Products',
    desc: 'Artist collections, customizable products, digital downloads and visual storytelling.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Responsive Website Layout',
  'Product and Collection Setup',
  'Branded Product Page Templates',
  'Payment and Shipping Configuration',
  'Customer Review Integration',
  'Essential Shopify Applications',
  'Social Media Integration',
  'Basic On-Page SEO',
  'Store Management Training',
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Creative Design Approach',
    desc: 'I create visually distinctive storefronts that communicate your brand personality and product value.',
  },
  {
    num: '02',
    title: 'Custom Liquid Expertise',
    desc: 'I develop personalized Shopify features that extend the capabilities of your existing theme.',
  },
  {
    num: '03',
    title: 'Customer-Centered Development',
    desc: 'I consider how visitors discover, compare and purchase products throughout the development process.',
  },
  {
    num: '04',
    title: 'Performance-Conscious Design',
    desc: 'I balance visual presentation with loading performance, mobile usability and technical efficiency.',
  },
  {
    num: '05',
    title: 'Transparent Collaboration',
    desc: 'You receive clear project expectations, development previews and opportunities to provide feedback.',
  },
  {
    num: '06',
    title: 'Ongoing Shopify Maintenance',
    desc: 'I provide technical assistance, theme improvements, application troubleshooting and future website enhancements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand Discovery',
    desc: 'We discuss your brand identity, target customers, product range, competitors and project expectations.',
  },
  {
    step: '02',
    title: 'Strategy & Planning',
    desc: 'I organize your store structure, collection hierarchy, navigation and required functionality.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I develop the visual direction for your homepage, product pages and key shopping interactions.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop Liquid sections and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Quality Assurance',
    desc: 'I test responsiveness, product variations, navigation, shopping cart functionality and test transactions.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'Your Shopify store goes live after approval, followed by management guidance and agreed technical support.',
  },
];

const CA_CITIES = [
  'Los Angeles',
  'San Francisco',
  'San Diego',
  'San Jose',
  'Sacramento',
  'Fresno',
  'Oakland',
  'Long Beach',
  'Irvine',
  'Anaheim',
  'Santa Monica',
  'Beverly Hills',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in California?',
    a: 'The cost depends on your design requirements, number of products, custom functionality and application integrations. I provide a personalized estimate after reviewing your business needs.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my California business?',
    a: 'Yes. I work remotely with California businesses and provide direct communication throughout the planning, design, development and launch process.',
  },
  {
    q: '03. Do you specialize in Shopify fashion website design?',
    a: 'Yes. I develop fashion and lifestyle stores featuring shoppable lookbooks, color swatches, size guides, collection landing pages and personalized product layouts.',
  },
  {
    q: '04. Can you create custom Shopify themes using Liquid?',
    a: 'Yes. I use Shopify Liquid, HTML, CSS and JavaScript to develop custom storefront sections, product templates and interactive shopping features.',
  },
  {
    q: '05. Can you redesign my Shopify store without affecting my existing products?',
    a: 'Yes. I can work on a separate theme preview while retaining your existing product information. Important integrations, URLs and purchasing functionality are reviewed before publishing.',
  },
  {
    q: '06. Can you convert my Figma design into a Shopify website?',
    a: 'Yes. I can translate your Figma designs into responsive Shopify templates with editable content sections and custom functionality.',
  },
  {
    q: '07. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer records and essential website content, along with URL redirect planning.',
  },
  {
    q: '08. Do you provide Shopify SEO and speed optimization services?',
    a: 'Yes. I optimize product pages, collection structures, metadata, website assets and theme performance to support organic visibility and usability.',
  },
  {
    q: "09. Can you help improve my Shopify store's conversion rate?",
    a: 'I can analyze customer journeys, identify usability problems and implement improvements to product pages, navigation and shopping carts. Conversion results depend on several business and marketing factors.',
  },
  {
    q: '10. Can I manage my Shopify website after development?',
    a: 'Yes. I create editable storefront sections and provide guidance on managing products, collections, promotional banners and everyday store updates.',
  },
  {
    q: '11. How long does it take to develop a Shopify website?',
    a: 'A straightforward Shopify store may take a few weeks, while custom themes, complex migrations and advanced integrations require additional development time.',
  },
  {
    q: '12. Do you offer ongoing Shopify maintenance services?',
    a: 'Yes. I provide ongoing support for theme updates, bug fixes, application compatibility, seasonal campaigns and additional development requirements.',
  },
];

export default function CaliforniaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ca-shp-anim', {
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
            className="ca-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">California</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ca-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in California
              </div>

              <h1 className="ca-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Create a Shopify Store as{' '}
                <span className="text-volt-light dark:text-volt">Distinctive as Your Brand</span>
              </h1>

              <div className="ca-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop modern Shopify websites for California businesses that want
                  to stand out, connect with customers and grow their online sales.
                </p>
                <p>
                  From emerging fashion labels in Los Angeles to established eCommerce brands in
                  San Francisco, I create personalized shopping experiences that combine thoughtful
                  design, reliable functionality and effortless product discovery.
                </p>
              </div>

              <div className="ca-shp-anim flex flex-wrap items-center gap-4">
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
                  Explore My Work ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 ca-shp-anim">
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
                        Independent Shopify Developer • Serving California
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
                      'Fashion & Lifestyle',
                      'Shopify Liquid',
                      'Shoppable Lookbooks',
                      'CRO & Speed',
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
          <div className="lg:col-span-5 ca-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Creative &amp; Technical Shopify Partner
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

          <div className="lg:col-span-7 ca-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                storefront design, Shopify Liquid development and eCommerce optimization.
              </p>
              <p>
                I work directly with entrepreneurs, independent retailers and growing brands to
                transform their ideas into functional online shopping experiences.
              </p>
              <p>
                My development approach brings together visual storytelling, customer behavior and
                technical performance. Every layout, product section and interaction is designed
                around how your customers explore and purchase your products.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Get to Know Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in California
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Everything your business needs to establish, customize and improve its Shopify
                store.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('services')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discover My Shopify Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`ca-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — FASHION & LIFESTYLE ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FASHION &amp; LIFESTYLE ECOMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Fashion Website Design in California — Turn Your Collections Into Shoppable
                Experiences
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Fashion customers often discover products through photography, social media and
                seasonal campaigns. Your online store should make it easy for them to find and
                purchase the pieces that caught their attention.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create Shopify fashion websites that combine editorial-style presentation with
                convenient shopping functionality.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Create Your Fashion Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FASHION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — THE SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              THE SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From First Impression to Final Purchase
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A successful Shopify store guides customers through each stage of their shopping
              journey. I design every stage to help visitors discover products and make informed
              purchasing decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {SHOPPING_JOURNEY.map((stage) => (
              <CircleBox
                key={stage.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {stage.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{stage.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {stage.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Selected Shopify Work
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Explore how I translate different brand personalities into engaging digital shopping
                experiences.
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
                className="ca-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 07 — CUSTOM SHOPIFY DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                CUSTOM SHOPIFY DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Go Beyond Standard Shopify Themes
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Your business may need functionality that a standard Shopify theme doesn&apos;t
                include. I develop custom storefront features that address your specific design and
                operational requirements.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Custom Features ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {CUSTOM_FEATURES.map((feat) => (
              <CircleBox
                key={feat.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ca-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Every custom feature is planned around usability, maintainability and compatibility with
            your existing Shopify environment.
          </div>
        </div>
      </section>

      {/* 08 — SHOPIFY STORE REDESIGN */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY STORE REDESIGN
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Is Your Shopify Store Ready for a Fresh Start?
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your products may have evolved, your audience may have changed or your existing
                website may no longer represent your brand.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help California businesses identify what needs improvement and redesign their
                Shopify stores around current customer expectations.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Redesign My Shopify Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REDESIGN_SIGNS.map((sign) => (
              <CircleBox
                key={sign.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {sign.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{sign.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {sign.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY CONVERSION OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Make More of the Traffic You Already Have
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Attracting visitors is only one part of growing an eCommerce business. Your website
              also needs to help those visitors understand your products and complete their
              purchases.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I provide Shopify conversion optimization services focused on identifying shopping
              obstacles and improving customer interactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <CircleBox
            overlayClass="bg-volt/10"
            className="ca-shp-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
              A BETTER SHOPPING EXPERIENCE IN PRACTICE
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-charcoal/80 dark:text-white/80 max-w-4xl">
              Imagine a Los Angeles fashion brand launching a new summer collection. A customer
              discovers a jacket through a campaign photograph. Instead of searching through dozens
              of products, they can select the jacket directly from the image, explore available
              colors, check their size and add matching accessories. This creates a shorter and more
              convenient path from inspiration to purchase.
            </p>
          </CircleBox>
        </div>
      </section>

      {/* 10 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for California&apos;s Diverse Brands
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize each online store around its industry, target audience and purchasing
              behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((ind) => (
              <CircleBox
                key={ind.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {ind.num}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{ind.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {ind.desc}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 ca-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for California Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Launching a professional online store doesn&apos;t have to involve unnecessary
              development expenses.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help startups, independent creators and small businesses prioritize the features
              they need today while preparing their websites for future expansion.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I can also work with your existing Shopify theme to improve its appearance and
              functionality within an agreed budget.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt-deep text-charcoal-ink"
              className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
            >
              Request a Personalized Quote ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 ca-shp-anim">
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

      {/* 12 — WHY CHOOSE ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY CHOOSE ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the relationship between creative
              design, technical functionality and business performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 13 — DEVELOPMENT PROCESS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ca-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Your Shopify Store, From Concept to Launch
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A structured development process helps turn your business objectives into a functional
              and visually engaging online store.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="ca-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ca-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across California
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website design and development services to entrepreneurs,
              retailers and growing eCommerce businesses throughout California.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching an independent fashion label or expanding an established
              online retail business, I offer personalized development support through online
              consultations, shared previews and direct communication.
            </p>
          </div>

          <div className="ca-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CA_CITIES.map((city) => (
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
        <div className="ca-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in California
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ca-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ca-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Let&apos;s Build Your Next Shopify Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Your brand has a story to tell and products worth discovering. Give your customers an
            online shopping experience that brings both together. Whether you&apos;re launching a
            new California-based eCommerce brand or transforming an existing Shopify store,
            I&apos;m ready to help bring your vision to life.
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
