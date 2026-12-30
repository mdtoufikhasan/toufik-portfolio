import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SPECIALIZATIONS = [
  'Creative Shopify Website Design',
  'Custom Theme Development',
  'Mobile Shopping Optimization',
  'SEO-Friendly Store Architecture',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive storefront with engaging product photography, personalized layouts and consistent branding across every screen size.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your online business for launch with organized products, collections, payment options, shipping settings and essential website pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your theme with custom navigation menus, promotional banners, collection layouts and interactive shopping elements.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Build reusable theme sections, dynamic product templates and customized storefront functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing store with improved visual presentation, simplified navigation and a more intuitive customer journey.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your existing eCommerce website to Shopify with organized product transfers, supported customer data migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance through image optimization, efficient theme code and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect your store with customer reviews, email marketing, loyalty programs, inventory management and fulfillment applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve your organic search foundation with optimized product pages, collection descriptions, metadata, internal linking and technical SEO.',
  },
];

const APPAREL_FEATURES = [
  {
    num: '01',
    title: 'Interactive Color Swatches',
    desc: 'Allow customers to explore available colors and patterns with corresponding product images.',
  },
  {
    num: '02',
    title: 'Size Guides & Fit Information',
    desc: 'Display measurement charts, model details and fit recommendations close to the size selector.',
  },
  {
    num: '03',
    title: 'Shop the Complete Outfit',
    desc: 'Connect clothing items with matching accessories and complementary pieces.',
  },
  {
    num: '04',
    title: 'Shoppable Fashion Lookbooks',
    desc: 'Turn editorial photography and campaign images into opportunities for product discovery.',
  },
  {
    num: '05',
    title: 'Mix & Match Collections',
    desc: 'Allow shoppers to explore compatible tops, bottoms and accessories across different sizes and styles.',
  },
  {
    num: '06',
    title: 'Back-in-Stock Notifications',
    desc: 'Help interested customers receive updates when their preferred sizes or colors become available.',
  },
];

const SEASONAL_PILLARS = [
  {
    num: '01',
    title: 'Shop by Destination',
    desc: 'Create curated collections for beach vacations, weekend getaways, cruises and outdoor activities.',
  },
  {
    num: '02',
    title: 'Explore Complete Looks',
    desc: 'Present coordinated outfits that customers can purchase individually or together.',
  },
  {
    num: '03',
    title: 'Check Product Availability',
    desc: 'Display available sizes, colors and relevant inventory information before customers select an item.',
  },
  {
    num: '04',
    title: 'Review Delivery Options',
    desc: 'Communicate processing times, shipping options and estimated delivery windows clearly.',
  },
  {
    num: '05',
    title: 'Discover Travel Essentials',
    desc: 'Recommend complementary products such as sunglasses, hats, bags and footwear.',
  },
];

const MOBILE_FEATURES = [
  {
    num: '01',
    title: 'Mobile-First Navigation',
    desc: 'Simple menus and accessible categories that help visitors find products quickly.',
  },
  {
    num: '02',
    title: 'Touch-Friendly Product Galleries',
    desc: 'Easy image browsing with convenient product variation selections.',
  },
  {
    num: '03',
    title: 'Quick Add-to-Cart Features',
    desc: 'Allow customers to select eligible products and add them to their carts directly from collections.',
  },
  {
    num: '04',
    title: 'Sticky Purchase Buttons',
    desc: 'Keep important purchasing actions accessible while customers explore product information.',
  },
  {
    num: '05',
    title: 'Responsive Promotional Sections',
    desc: 'Display seasonal offers and campaign content appropriately across different screen sizes.',
  },
  {
    num: '06',
    title: 'Optimized Mobile Performance',
    desc: 'Reduce unnecessary loading delays by reviewing images, scripts and storefront resources.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion storefront featuring editorial imagery, interactive color selections and thoughtfully organized collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary fashion experience combining bold product photography, runway collections and seasonal releases.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Luxury Fragrance',
    desc: 'A sophisticated fragrance store showcasing individual scents, discovery sets and premium product presentation.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifts & Subscriptions',
    desc: 'A curated gifting experience featuring seasonal gift boxes, personalized collections and subscription options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Fashion & Resort Wear',
    desc: 'Seasonal collections, interactive size guides, outfit recommendations and swimwear variations.',
  },
  {
    num: '02',
    title: 'Beach & Outdoor Lifestyle',
    desc: 'Activity-based collections, equipment specifications and complementary accessories.',
  },
  {
    num: '03',
    title: 'Beauty & Skincare',
    desc: 'Ingredient information, product comparisons, personalized recommendations and beauty bundles.',
  },
  {
    num: '04',
    title: 'Jewelry & Accessories',
    desc: 'Detailed product galleries, personalization features and coordinated styling suggestions.',
  },
  {
    num: '05',
    title: 'Tourism & Souvenir Shops',
    desc: 'Destination-inspired collections, gift packages and convenient online reordering.',
  },
  {
    num: '06',
    title: 'Home & Coastal Décor',
    desc: 'Room-based collections, material selections, measurements and lifestyle photography.',
  },
  {
    num: '07',
    title: 'Health & Fitness',
    desc: 'Product specifications, recurring purchase options and curated fitness collections.',
  },
  {
    num: '08',
    title: 'Food & Specialty Products',
    desc: 'Flavor variations, gift boxes, subscription products and flexible fulfillment options.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Product Discovery',
    desc: 'Improve collection organization, search functionality and product filters.',
  },
  {
    num: '02',
    title: 'Product Page Experience',
    desc: 'Present essential product benefits, size information, images and available variations clearly.',
  },
  {
    num: '03',
    title: 'Customer Trust',
    desc: 'Integrate authentic reviews, delivery information, return policies and relevant purchase guidance.',
  },
  {
    num: '04',
    title: 'Product Recommendations',
    desc: 'Introduce complementary products and personalized suggestions that support customer needs.',
  },
  {
    num: '05',
    title: 'Shopping Cart Optimization',
    desc: 'Simplify order reviews, quantity adjustments, discount information and checkout navigation.',
  },
  {
    num: '06',
    title: 'Shopping Behavior Analysis',
    desc: 'Review available analytics to identify where customers leave your store and prioritize improvements.',
  },
];

const MARKETING_LANDING_TYPES = [
  {
    num: '01',
    title: 'New Collection Launches',
    desc: 'Introduce upcoming products through dedicated collection pages and engaging visual content.',
  },
  {
    num: '02',
    title: 'Seasonal Sales',
    desc: 'Create promotional layouts for summer collections, holiday campaigns and clearance events.',
  },
  {
    num: '03',
    title: 'Influencer Campaigns',
    desc: 'Build personalized landing pages showcasing featured products and relevant discount offers.',
  },
  {
    num: '04',
    title: 'Limited-Edition Releases',
    desc: 'Highlight exclusive collections with clear availability and purchasing information.',
  },
  {
    num: '05',
    title: 'Email Marketing Campaigns',
    desc: 'Direct subscribers to relevant products, curated collections and promotional landing pages.',
  },
  {
    num: '06',
    title: 'Product Bundle Promotions',
    desc: 'Present coordinated products and package offers with transparent pricing.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Mobile-Responsive Website',
  'Product and Collection Setup',
  'Product Size and Color Options',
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
    title: 'Seasonal Store Updates',
    desc: 'Refresh homepage banners, featured collections and promotional content for upcoming campaigns.',
  },
  {
    num: '02',
    title: 'Product Catalog Management',
    desc: 'Organize new arrivals, update product variations and manage discontinued collections.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and ensure existing customizations continue to function correctly.',
  },
  {
    num: '04',
    title: 'Application Troubleshooting',
    desc: 'Identify integration problems and resolve compatibility issues between applications.',
  },
  {
    num: '05',
    title: 'Performance Monitoring',
    desc: 'Review website loading behavior and address technical performance concerns.',
  },
  {
    num: '06',
    title: 'Technical Support',
    desc: 'Resolve broken layouts, navigation errors, product selection issues and other storefront problems.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Brand-Focused Design',
    desc: 'I create online stores that reflect your business personality and communicate your product value.',
  },
  {
    num: '02',
    title: 'Custom Shopify Solutions',
    desc: 'I develop functionality around your specific business requirements and customer shopping habits.',
  },
  {
    num: '03',
    title: 'Mobile-First Development',
    desc: 'I prioritize usability across smartphones, tablets and desktop devices.',
  },
  {
    num: '04',
    title: 'Clean & Manageable Code',
    desc: 'I build organized theme components that simplify future improvements and content updates.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clearly defined project requirements, regular progress updates and development previews.',
  },
  {
    num: '06',
    title: 'Long-Term Collaboration',
    desc: 'I offer continued technical support as your product catalog and business requirements evolve.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We discuss your brand identity, target customers, competitors and online sales objectives.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I organize your collections, product categories, navigation structure and required functionality.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I develop a visual direction that complements your products and communicates your brand story.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop necessary features and integrate selected eCommerce applications.',
  },
  {
    step: '05',
    title: 'Testing & Optimization',
    desc: 'I review product variations, mobile interactions, shipping conditions, cart functionality and test transactions.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your website goes live after approval, followed by store management guidance and agreed technical assistance.',
  },
];

const FL_CITIES = [
  'Miami',
  'Orlando',
  'Tampa',
  'Jacksonville',
  'Fort Lauderdale',
  'St. Petersburg',
  'Tallahassee',
  'Sarasota',
  'Naples',
  'West Palm Beach',
  'Boca Raton',
  'Gainesville',
  'Clearwater',
  'Fort Myers',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Florida?',
    a: 'The cost depends on your design requirements, product catalog, store functionality and third-party integrations. I provide a personalized estimate based on your project scope.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Florida business?',
    a: 'Yes. I work remotely with Florida businesses and provide personalized development, store customization and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify website for a clothing or swimwear brand?',
    a: 'Yes. I develop apparel stores with size guides, color swatches, product variations, fashion lookbooks and mix-and-match shopping features.',
  },
  {
    q: '04. Can customers select different sizes for matching clothing sets?',
    a: 'Yes. I can configure separate product selections or compatible bundle solutions that allow customers to choose different sizes for individual pieces.',
  },
  {
    q: '05. Do you provide Shopify Liquid development services?',
    a: 'Yes. I create custom Shopify sections, dynamic product templates, interactive shopping features and personalized storefront functionality using Liquid.',
  },
  {
    q: '06. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your store's appearance, navigation, product presentation and mobile experience while preserving important existing functionality.",
  },
  {
    q: '07. Can you create landing pages for seasonal promotions?',
    a: 'Yes. I develop custom Shopify landing pages for product launches, seasonal sales, influencer campaigns and special collections.',
  },
  {
    q: '08. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I assist with product transfers, collection organization, supported customer data migration and URL redirect planning.',
  },
  {
    q: '09. How do you improve Shopify website speed?',
    a: 'I review product images, theme code, application scripts and loading behavior to identify performance issues and implement suitable improvements.',
  },
  {
    q: '10. Do you provide Shopify SEO services?',
    a: 'Yes. I optimize product pages, collection structures, metadata, internal links and technical website elements to support organic search visibility.',
  },
  {
    q: "11. Can you help improve my Shopify store's conversion rate?",
    a: 'I review customer behavior, identify usability issues and improve product pages, navigation and shopping cart functionality. Results depend on multiple business and marketing factors.',
  },
  {
    q: '12. Can I manage my Shopify store after development?',
    a: 'Yes. I develop editable storefront sections and provide guidance on managing products, collections, promotional banners and everyday website content.',
  },
  {
    q: '13. Do you offer ongoing Shopify maintenance services?',
    a: 'Yes. I provide technical troubleshooting, seasonal updates, application management, theme modifications and additional development assistance.',
  },
];

export default function FloridaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.fl-shp-anim', {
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
            className="fl-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Florida</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="fl-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Florida
              </div>

              <h1 className="fl-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Build an Online Store Customers{' '}
                <span className="text-volt-light dark:text-volt">Love to Explore</span>
              </h1>

              <div className="fl-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I create visually engaging, mobile-friendly Shopify websites for Florida
                  businesses looking to reach new audiences and simplify online selling.
                </p>
                <p>
                  From fashion boutiques in Miami to growing lifestyle brands in Orlando, I develop
                  personalized eCommerce experiences that showcase your products and make
                  purchasing convenient.
                </p>
              </div>

              <div className="fl-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 fl-shp-anim">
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
                        Independent Shopify Developer • Serving Florida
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
                      'Fashion & Apparel',
                      'Shopify Liquid',
                      'Mobile Commerce',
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
          <div className="lg:col-span-5 fl-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Florida Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              What I Bring to Your Store
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SPECIALIZATIONS.map((badge) => (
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

          <div className="lg:col-span-7 fl-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                storefront design, Shopify Liquid development and eCommerce optimization.
              </p>
              <p>
                I help entrepreneurs, independent retailers and established brands create online
                stores that reflect their identity and support their business goals.
              </p>
              <p>
                My approach focuses on how customers discover products, explore collections and
                make purchasing decisions. Every section is designed to serve a practical purpose
                while maintaining a consistent visual identity.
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
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Florida
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Everything you need to launch, customize and improve your online store.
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
                className={`fl-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — FASHION & APPAREL DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FASHION &amp; APPAREL DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Apparel Store Development in Florida — Bring Your Fashion Collections to
                Life
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Fashion customers want to explore styles, understand sizing and visualize how
                different pieces work together before purchasing.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify apparel stores for clothing brands, swimwear retailers, resort
                wear boutiques and independent fashion designers.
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
            {APPAREL_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — SEASONAL SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SEASONAL SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Help Customers Shop for Their Next Destination
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a customer planning a vacation to Florida. They&apos;re searching for
              lightweight clothing, swimwear and accessories that will arrive before their
              departure.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              An organized Shopify store can make that shopping experience much easier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {SEASONAL_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="fl-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I create flexible shopping experiences that help customers organize their purchases
            around real occasions and personal preferences.
          </div>
        </div>
      </section>

      {/* 06 — MOBILE COMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MOBILE COMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Designed for Customers Who Shop on the Go
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers frequently discover products through social media, online advertisements
                and mobile search.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I design Shopify storefronts that make the transition from product discovery to
                purchase smooth across mobile devices.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Improve My Mobile Shopping Experience ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOBILE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine creative design, brand storytelling and customer-focused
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
                className="fl-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="fl-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Florida&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop customized eCommerce experiences around the products you sell and the
              customers you serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 09 — SHOPIFY CONVERSION OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Transform Product Interest Into Purchasing Confidence
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                A successful shopping experience helps customers answer important questions about
                products, pricing, availability and delivery.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I review your Shopify website to identify unnecessary obstacles and improve the
                purchasing journey.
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
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 10 — SHOPIFY MARKETING SUPPORT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MARKETING SUPPORT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Create Dedicated Shopping Experiences for Every Campaign
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Promotional campaigns work best when customers arrive on a page that matches the
                products and offers they expect to see.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop custom Shopify landing pages that support your marketing activities and
                seasonal promotions.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Landing Page ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MARKETING_LANDING_TYPES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 fl-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Florida Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Starting an online store should be an achievable step toward expanding your business.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help independent retailers, boutique owners and startup brands launch professional
              Shopify websites with the features they need to begin selling.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              As your business grows, I can introduce advanced features such as customer loyalty
              programs, personalized recommendations, subscription functionality and marketing
              integrations.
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

          <div className="lg:col-span-6 fl-shp-anim">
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

      {/* 12 — SHOPIFY MAINTENANCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="fl-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Fresh Throughout the Year
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                New products, seasonal promotions and changing customer expectations require regular
                storefront improvements.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Florida businesses manage
                their online stores efficiently.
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
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="fl-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who combines creative design, technical expertise and
              practical eCommerce knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="fl-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Your Business Vision to a Live Shopify Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="fl-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="fl-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Florida
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development and eCommerce support to entrepreneurs,
              retailers and growing brands throughout Florida.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a swimwear collection in Miami or expanding a lifestyle
              business in Tampa, I offer personalized development support through online
              consultations, shared previews and direct communication.
            </p>
          </div>

          <div className="fl-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {FL_CITIES.map((city) => (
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
        <div className="fl-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Florida
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`fl-shp-anim rounded-2xl border transition-colors ${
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
        <div className="fl-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Ready to Give Your Florida Brand a New Online Home?
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Create a shopping experience that captures your brand&apos;s personality and makes
            purchasing convenient from any device. Whether you&apos;re launching your first online
            collection or transforming an established Shopify store, I&apos;m ready to help you
            bring your eCommerce vision to life.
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
