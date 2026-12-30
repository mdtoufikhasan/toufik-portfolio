import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const CORE_EXPERTISE = [
  'Custom Shopify Store Development',
  'Interactive Product Experiences',
  'Shopify Theme Customization',
  'Conversion-Focused Website Design',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive storefront with engaging visuals, consistent branding and intuitive layouts that make exploring your products enjoyable.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your business with professionally configured products, collections, navigation menus, payment options and shipping settings.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Transform your existing theme with custom banners, interactive sections, personalized product templates and flexible collection layouts.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Develop dynamic storefront features, reusable theme components and custom shopping functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Modernize your existing store with improved navigation, stronger product presentation and a smoother mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your eCommerce website to Shopify with carefully organized product transfers, supported customer records and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve storefront performance by optimizing images, reviewing application scripts and addressing inefficient theme resources.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect customer reviews, email marketing, inventory management, loyalty programs and fulfillment applications with your online store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Build a stronger organic search foundation through optimized product pages, collection descriptions, metadata and technical SEO improvements.',
  },
];

const LOOKBOOK_FEATURES = [
  {
    num: '01',
    title: 'Interactive Product Hotspots',
    desc: 'Add clickable markers to lifestyle images that reveal product details, pricing and shopping options.',
  },
  {
    num: '02',
    title: 'Shop the Room',
    desc: 'Allow customers to explore furniture, lighting, accessories and decorative items featured in a single room.',
  },
  {
    num: '03',
    title: 'Shop the Look',
    desc: 'Connect clothing, jewelry and complementary accessories within coordinated fashion collections.',
  },
  {
    num: '04',
    title: 'Quick Product Preview',
    desc: 'Display essential product information without requiring customers to leave the current collection.',
  },
  {
    num: '05',
    title: 'Multi-Product Shopping',
    desc: 'Enable customers to select multiple featured items and review their choices before adding them to the cart.',
  },
  {
    num: '06',
    title: 'Editable Lookbook Sections',
    desc: 'Give your team the flexibility to update photography, featured products and seasonal collections through Shopify.',
  },
];

const HOME_DECOR_FEATURES = [
  {
    num: '01',
    title: 'Shop by Room',
    desc: 'Organize products around living rooms, bedrooms, dining spaces, home offices and outdoor areas.',
  },
  {
    num: '02',
    title: 'Material & Finish Selectors',
    desc: 'Allow customers to explore available wood finishes, fabrics, colors and product variations.',
  },
  {
    num: '03',
    title: 'Product Dimensions',
    desc: 'Display measurements, size comparisons and practical guidance through organized product information.',
  },
  {
    num: '04',
    title: 'Coordinated Collections',
    desc: 'Recommend matching furniture, lighting and decorative accessories that complement individual products.',
  },
  {
    num: '05',
    title: 'Sample Ordering',
    desc: 'Offer fabric swatches, material samples and finish selections through suitable purchasing workflows.',
  },
  {
    num: '06',
    title: 'Delivery Information',
    desc: 'Communicate processing times, shipping options, assembly requirements and delivery restrictions clearly.',
  },
];

const ROOM_TO_CART_STEPS = [
  {
    step: '01',
    title: 'Explore the Room',
    desc: 'Customers browse professionally styled room photography.',
  },
  {
    step: '02',
    title: 'Discover Individual Products',
    desc: 'Interactive markers reveal the products featured in the design.',
  },
  {
    step: '03',
    title: 'Customize Their Selections',
    desc: 'Shoppers choose available colors, materials, dimensions and finishes.',
  },
  {
    step: '04',
    title: 'Complete the Collection',
    desc: 'Customers select complementary products and review their combined purchase.',
  },
  {
    step: '05',
    title: 'Continue to Checkout',
    desc: 'Selected products appear in the cart with their correct variations and pricing.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A welcoming Shopify storefront showcasing candles, room sprays and body care products through consistent visual presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '02',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion experience featuring editorial photography, interactive color selections and organized clothing collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '03',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary storefront combining bold imagery, runway collections and product-focused navigation.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '04',
    name: 'Alexander Marie Parfums',
    industry: 'Luxury Fragrance',
    desc: 'A refined shopping experience designed around fragrance discovery, premium product imagery and curated collections.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Home Décor & Furniture',
    desc: 'Shoppable room galleries, material selectors, product measurements and coordinated furniture collections.',
  },
  {
    num: '02',
    title: 'Fashion & Apparel',
    desc: 'Interactive lookbooks, size guides, color variations and seasonal product launches.',
  },
  {
    num: '03',
    title: 'Beauty & Personal Care',
    desc: 'Product ingredient information, skincare collections, subscription options and beauty bundles.',
  },
  {
    num: '04',
    title: 'Art & Handmade Products',
    desc: 'Artist collections, craftsmanship stories, customizable products and limited-edition releases.',
  },
  {
    num: '05',
    title: 'Food & Specialty Products',
    desc: 'Flavor selections, gift packages, local pickup options and recurring purchases.',
  },
  {
    num: '06',
    title: 'Jewelry & Accessories',
    desc: 'Detailed product galleries, personalization options, engraving features and matching accessories.',
  },
  {
    num: '07',
    title: 'Outdoor & Garden',
    desc: 'Product specifications, seasonal collections, equipment comparisons and care instructions.',
  },
  {
    num: '08',
    title: 'Wholesale & Distribution',
    desc: 'Organized product catalogs, bulk purchasing options, quote requests and business customer functionality.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Visual Product Discovery',
    desc: 'Make collections easier to explore through organized navigation, interactive imagery and relevant product filters.',
  },
  {
    num: '02',
    title: 'Detailed Product Information',
    desc: 'Present specifications, materials, benefits, dimensions and care instructions clearly.',
  },
  {
    num: '03',
    title: 'Customer Trust Elements',
    desc: 'Integrate authentic product reviews, transparent delivery information and accessible return policies.',
  },
  {
    num: '04',
    title: 'Relevant Product Recommendations',
    desc: 'Introduce complementary products and coordinated collections that support customer preferences.',
  },
  {
    num: '05',
    title: 'Mobile Shopping Optimization',
    desc: 'Improve image galleries, product selectors and purchasing interactions across smaller screens.',
  },
  {
    num: '06',
    title: 'Simplified Cart Experience',
    desc: 'Make selected variations, quantities, pricing and delivery information easy to review.',
  },
];

const REDESIGN_PROBLEMS = [
  {
    num: '01',
    title: 'Outdated Website Appearance',
    desc: "Your current storefront no longer reflects your brand's personality or product quality.",
  },
  {
    num: '02',
    title: 'Difficult Product Navigation',
    desc: 'Customers struggle to locate specific collections, variations or complementary products.',
  },
  {
    num: '03',
    title: 'Poor Mobile Experience',
    desc: 'Important images, product descriptions and purchasing options are difficult to use on smartphones.',
  },
  {
    num: '04',
    title: 'Slow Website Performance',
    desc: 'Large images, unnecessary scripts and outdated theme components affect loading performance.',
  },
  {
    num: '05',
    title: 'Limited Design Flexibility',
    desc: 'Making routine content updates requires frequent technical assistance.',
  },
  {
    num: '06',
    title: 'Inconsistent Product Pages',
    desc: 'Different layouts and missing product information create an uneven shopping experience.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Personalized Product Templates',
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
    title: 'Product & Collection Updates',
    desc: 'Organize new arrivals, update product information and manage discontinued collections.',
  },
  {
    num: '02',
    title: 'Seasonal Content Management',
    desc: 'Refresh homepage banners, lookbooks, featured categories and promotional landing pages.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review theme updates and test compatibility with existing custom functionality.',
  },
  {
    num: '04',
    title: 'Application Management',
    desc: 'Troubleshoot application conflicts and review unnecessary third-party integrations.',
  },
  {
    num: '05',
    title: 'Website Performance',
    desc: 'Monitor storefront loading behavior and identify opportunities for improvement.',
  },
  {
    num: '06',
    title: 'Technical Troubleshooting',
    desc: 'Resolve layout issues, broken links, navigation errors and product selection problems.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Creative Storefront Design',
    desc: 'I design visually engaging websites that communicate your brand identity and highlight your products.',
  },
  {
    num: '02',
    title: 'Custom Development Expertise',
    desc: 'I use Shopify Liquid and compatible development tools to create functionality suited to your business.',
  },
  {
    num: '03',
    title: 'Customer-Focused Approach',
    desc: 'I structure your website around how visitors discover, evaluate and purchase products.',
  },
  {
    num: '04',
    title: 'Flexible Store Management',
    desc: 'I develop editable sections that make everyday content updates more manageable.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear deliverables, regular progress updates and opportunities to review your project.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I provide continued assistance with store maintenance, design improvements and future development requirements.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand Discovery',
    desc: 'We discuss your business identity, product catalog, customers, competitors and online sales objectives.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I organize your product categories, collection structure, navigation and essential shopping features.',
  },
  {
    step: '03',
    title: 'Creative Direction',
    desc: 'I develop a visual approach that complements your photography, brand colors and product presentation.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop interactive features and integrate the necessary applications.',
  },
  {
    step: '05',
    title: 'Testing & Optimization',
    desc: 'I review product selections, interactive galleries, mobile layouts, cart functionality and test transactions.',
  },
  {
    step: '06',
    title: 'Launch & Handover',
    desc: 'Your website goes live after approval, followed by management guidance and agreed technical support.',
  },
];

const GA_CITIES = [
  'Atlanta',
  'Savannah',
  'Augusta',
  'Columbus',
  'Athens',
  'Macon',
  'Roswell',
  'Sandy Springs',
  'Alpharetta',
  'Marietta',
  'Johns Creek',
  'Duluth',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Georgia?',
    a: 'The cost depends on your design requirements, product catalog, custom functionality and application integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Georgia business?',
    a: 'Yes. I work remotely with Georgia businesses and provide personalized development, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you create a shoppable lookbook for my Shopify store?',
    a: 'Yes. I can develop interactive lookbooks with product hotspots, quick previews and direct links to featured products using custom development or compatible applications.',
  },
  {
    q: '04. Can you build a Shopify store for furniture and home décor products?',
    a: 'Yes. I develop furniture and home décor stores with room-based collections, material selectors, product dimensions, sample ordering and complementary recommendations.',
  },
  {
    q: '05. Can I update my Shopify lookbook without coding?',
    a: 'Yes. I can develop editable sections that allow you to replace photographs, update featured products and manage collection content through the Shopify theme editor.',
  },
  {
    q: '06. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create custom sections, dynamic product templates, interactive shopping components and personalized storefront functionality using Shopify Liquid.',
  },
  {
    q: '07. Can you redesign my existing Shopify website?',
    a: "Yes. I can improve your store's appearance, navigation, product presentation, loading performance and mobile usability while retaining essential functionality.",
  },
  {
    q: '08. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and website content, including redirect planning for important URLs.',
  },
  {
    q: '09. Will a website with large product images load slowly?',
    a: 'Unoptimized imagery can affect loading performance. I use appropriately sized images, efficient loading techniques and performance testing to balance visual quality with website speed.',
  },
  {
    q: '10. Do you provide Shopify SEO services?',
    a: 'Yes. I optimize product pages, collection structures, metadata, internal links and technical website elements to support organic search visibility.',
  },
  {
    q: "11. Can you help improve my Shopify store's conversion rate?",
    a: 'I review your customer shopping journey, identify usability problems and implement improvements to product pages, navigation and cart functionality. Actual results depend on multiple business and marketing factors.',
  },
  {
    q: '12. Can I manage my Shopify store independently?',
    a: 'Yes. I develop manageable storefront sections and provide guidance on updating products, collections, homepage content and promotional campaigns.',
  },
  {
    q: '13. Do you provide Shopify maintenance services after launch?',
    a: 'Yes. I offer ongoing technical troubleshooting, application management, theme modifications, performance improvements and additional development support.',
  },
];

export default function GeorgiaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ga-shp-anim', {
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
            className="ga-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Georgia</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ga-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Georgia
              </div>

              <h1 className="ga-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Turn Product Inspiration Into{' '}
                <span className="text-volt-light dark:text-volt">Online Sales</span>
              </h1>

              <div className="ga-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I create beautiful, functional and mobile-friendly Shopify websites for Georgia
                  businesses that want to showcase their products and deliver memorable shopping
                  experiences.
                </p>
                <p>
                  From home décor brands in Atlanta to independent boutiques in Savannah, I develop
                  online stores that help customers discover products, explore collections and
                  purchase with confidence.
                </p>
              </div>

              <div className="ga-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 ga-shp-anim">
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
                        Independent Shopify Developer • Serving Georgia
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
                      'Shoppable Lookbooks',
                      'Home Décor & Living',
                      'Shopify Liquid',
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
          <div className="lg:col-span-5 ga-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Georgia Businesses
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

          <div className="lg:col-span-7 ga-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                website design, Shopify Liquid development and eCommerce optimization.
              </p>
              <p>
                I believe customers should be able to understand how your products fit into their
                everyday lives. That&apos;s why I combine visual storytelling, thoughtful product
                organization and practical shopping functionality.
              </p>
              <p>
                Whether you&apos;re launching a new collection or expanding an established retail
                business, I can help you create an online storefront that reflects your brand and
                supports your business goals.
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
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Georgia
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                From your first online store to advanced eCommerce functionality, I provide
                personalized Shopify development services for businesses across Georgia.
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
                className={`ga-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — INTERACTIVE SHOPPING EXPERIENCES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                INTERACTIVE SHOPPING EXPERIENCES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shoppable Lookbook Development for Shopify — Let Customers Shop What They See
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Beautiful photography can inspire customers, but finding individual products
                featured in an image isn&apos;t always easy.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create interactive Shopify lookbooks that connect lifestyle photography directly
                with the products displayed, helping customers move naturally from inspiration to
                purchase.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Create My Shoppable Lookbook ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOOKBOOK_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — HOME DÉCOR & FURNITURE ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              HOME DÉCOR &amp; FURNITURE ECOMMERCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Help Customers Imagine Your Products in Their Homes
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Purchasing furniture and home accessories online requires careful consideration of
              dimensions, materials, colors and available space.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I develop Shopify websites that make these details accessible and help customers
              evaluate products before ordering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_DECOR_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — A BETTER WAY TO SHOP */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              A BETTER WAY TO SHOP
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From a Beautiful Room to a Complete Shopping Cart
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine an Atlanta-based home décor business launching a new living room collection.
              A customer discovers a photograph featuring a sofa, coffee table, floor lamp and
              decorative accessories.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Instead of searching through separate product categories, they can explore the entire
              arrangement directly from the image.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {ROOM_TO_CART_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ga-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I develop shopping experiences that preserve the visual appeal of your collections
            while making individual products easy to purchase.
          </div>
        </div>
      </section>

      {/* 07 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine visual storytelling, brand identity and customer-friendly
                functionality across different eCommerce industries.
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
                className="ga-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="ga-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Georgia&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize each Shopify website around your industry, product catalog and customer
              purchasing behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Every Product Page Work Harder
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers often leave online stores when they cannot find the information needed to
                make a purchasing decision.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I review your storefront to identify usability issues and develop improvements that
                help customers shop with greater confidence.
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
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 10 — SHOPIFY STORE REDESIGN */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY STORE REDESIGN
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Give Your Existing Store a Fresh Perspective
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your product catalog, brand identity and customer expectations can change
                significantly over time.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Georgia businesses redesign their Shopify websites around their current
                priorities while preserving valuable existing functionality.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Request a Website Review ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {REDESIGN_PROBLEMS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ga-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I review these issues before recommending a redesign strategy tailored to your store.
          </div>
        </div>
      </section>

      {/* 11 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 ga-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Georgia Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              Building a professional online store should be achievable for independent retailers,
              creative entrepreneurs and growing local businesses.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help you prioritize essential features, manage development costs and establish a
              Shopify storefront that can expand alongside your business.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced features such as shoppable lookbooks, product customization and marketing
              automation can be introduced when your business is ready.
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

          <div className="lg:col-span-6 ga-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Your Online Store Can Include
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

      {/* 12 — SHOPIFY MAINTENANCE SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ga-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Current, Functional and Easy to Manage
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Regular maintenance helps your Shopify website adapt to new collections, seasonal
                promotions and changing customer requirements.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing technical support for Georgia businesses that need dependable
                assistance with their online stores.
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
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ga-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands how creative presentation and
              technical functionality contribute to the customer experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ga-shp-anim max-w-3xl mb-10">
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
                className="ga-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ga-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Georgia
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and eCommerce support to
              businesses throughout Georgia.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a home décor collection in Atlanta or expanding an
              independent boutique in Savannah, I offer personalized development support through
              online consultations, shared project previews and direct communication.
            </p>
          </div>

          <div className="ga-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {GA_CITIES.map((city) => (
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
        <div className="ga-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Georgia
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ga-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ga-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Let&apos;s Bring Your Georgia Brand to Life Online
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers an engaging way to explore your collections, discover complementary
            products and shop with confidence. Whether you&apos;re launching a new online business
            or improving an established Shopify store, I can help you create a shopping experience
            that reflects your brand and supports your future growth.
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
