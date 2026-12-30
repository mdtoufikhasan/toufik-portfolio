import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const EXPERTISE_AREAS = [
  'Custom Shopify Website Design',
  'Clothing & Apparel Store Development',
  'Shopify Liquid Customization',
  'Conversion-Focused eCommerce',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive online storefront with engaging product photography, consistent branding and responsive layouts that complement your business identity.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your online store with organized product collections, payment configuration, shipping settings, navigation menus and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with interactive sections, promotional banners, advanced menus and customized product layouts.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Develop dynamic product templates, interactive shopping features and reusable storefront components using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing website with modern design, simplified navigation and improved product discovery across desktop and mobile devices.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer products, collections, supported customer records and essential website content to Shopify with organized data migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance through image compression, efficient theme resources and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect product reviews, size recommendation tools, inventory management, loyalty programs and email marketing applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve organic search accessibility with optimized product descriptions, collection pages, metadata, internal linking and technical SEO enhancements.',
  },
];

const CLOTHING_FEATURES = [
  {
    num: '01',
    title: 'Interactive Color Swatches',
    desc: 'Allow customers to explore available colors and patterns through visual selectors and corresponding product images.',
  },
  {
    num: '02',
    title: 'Personalized Size Guides',
    desc: 'Display accurate measurement charts, fit recommendations and product-specific sizing information.',
  },
  {
    num: '03',
    title: 'Fabric & Material Details',
    desc: 'Present fabric composition, care instructions and manufacturer-provided product characteristics.',
  },
  {
    num: '04',
    title: 'Shop the Complete Outfit',
    desc: 'Connect individual clothing items with complementary products and accessories.',
  },
  {
    num: '05',
    title: 'Seasonal Collection Pages',
    desc: 'Create dedicated shopping experiences for winter apparel, summer essentials and transitional collections.',
  },
  {
    num: '06',
    title: 'Back-in-Stock Notifications',
    desc: 'Help customers receive updates when their preferred sizes and colors become available.',
  },
];

const OUTFIT_STEPS = [
  {
    step: '01',
    title: 'Choose an Activity',
    desc: 'Customers explore collections for hiking, skiing, everyday winter wear or outdoor work.',
  },
  {
    step: '02',
    title: 'Discover Base Layers',
    desc: 'Product information explains materials, available sizes and intended uses.',
  },
  {
    step: '03',
    title: 'Explore Mid Layers',
    desc: 'Customers compare fleece jackets, insulated clothing and complementary garments.',
  },
  {
    step: '04',
    title: 'Select Outerwear',
    desc: 'Detailed product pages present manufacturer-provided features, fit information and available variations.',
  },
  {
    step: '05',
    title: 'Complete the Outfit',
    desc: 'Matching gloves, hats and accessories are displayed alongside the selected clothing.',
  },
];

const SEASONS = [
  {
    num: '01',
    season: 'SPRING COLLECTIONS',
    subtitle: 'Introduce transitional favorites.',
    items: [
      'Lightweight Outerwear',
      'Spring Product Launches',
      'New Arrival Collections',
      'Outdoor Activity Essentials',
    ],
  },
  {
    num: '02',
    season: 'SUMMER COLLECTIONS',
    subtitle: 'Showcase warm-weather products.',
    items: [
      'Summer Clothing',
      'Outdoor Recreation Products',
      'Travel Accessories',
      'Seasonal Promotions',
    ],
  },
  {
    num: '03',
    season: 'FALL COLLECTIONS',
    subtitle: 'Help customers explore layering options.',
    items: [
      'Coordinated Outfits',
      'Seasonal Color Collections',
      'Transitional Footwear',
      'New Product Previews',
    ],
  },
  {
    num: '04',
    season: 'WINTER COLLECTIONS',
    subtitle: 'Organize cold-weather essentials.',
    items: [
      'Winter Jackets',
      'Thermal Clothing',
      'Insulated Accessories',
      'Holiday Gift Collections',
    ],
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An elegant fashion storefront featuring editorial imagery, interactive color selections and carefully organized clothing collections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '02',
    name: 'BILLYUNAYR',
    industry: 'Streetwear & Apparel',
    desc: 'A contemporary shopping experience combining bold branding, runway collections and seasonal product launches.',
    image: '/assets/billyunayr.jpg',
    url: 'https://billyunayr.com/',
  },
  {
    num: '03',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'A welcoming storefront showcasing candles, room sprays and body care products through consistent visual presentation.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '04',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting & Subscriptions',
    desc: 'A premium gifting experience featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Clothing & Winter Apparel',
    desc: 'Interactive size guides, layered clothing collections, color variations and seasonal product releases.',
  },
  {
    num: '02',
    title: 'Outdoor & Recreation',
    desc: 'Equipment comparisons, activity-based collections, technical specifications and compatible accessories.',
  },
  {
    num: '03',
    title: 'Sports & Fitness',
    desc: 'Performance apparel, equipment selections, product bundles and training accessories.',
  },
  {
    num: '04',
    title: 'Home Décor & Furniture',
    desc: 'Material selections, product measurements, room-based collections and coordinated recommendations.',
  },
  {
    num: '05',
    title: 'Food & Specialty Products',
    desc: 'Flavor variations, gift packages, recurring orders and scheduled delivery functionality.',
  },
  {
    num: '06',
    title: 'Beauty & Personal Care',
    desc: 'Ingredient information, product recommendations, skincare collections and subscription options.',
  },
  {
    num: '07',
    title: 'Handmade & Artisan Goods',
    desc: 'Personalized products, craftsmanship stories and made-to-order purchasing experiences.',
  },
  {
    num: '08',
    title: 'Wholesale & Commercial Retail',
    desc: 'Business customer accounts, bulk ordering, quotation requests and commercial pricing functionality.',
  },
];

const PRODUCT_PAGE_FEATURES = [
  {
    num: '01',
    title: 'Detailed Product Galleries',
    desc: 'Present multiple viewing angles, lifestyle photography, fabric close-ups and product videos.',
  },
  {
    num: '02',
    title: 'Model & Fit Information',
    desc: 'Display available model measurements, selected sizes and relevant fit descriptions.',
  },
  {
    num: '03',
    title: 'Dynamic Product Variations',
    desc: 'Update product images, pricing and stock availability according to customer selections.',
  },
  {
    num: '04',
    title: 'Product Comparison',
    desc: 'Help customers evaluate different styles, materials and manufacturer-provided product features.',
  },
  {
    num: '05',
    title: 'Care & Maintenance Information',
    desc: 'Present washing instructions, storage recommendations and relevant garment care details.',
  },
  {
    num: '06',
    title: 'Customer Reviews',
    desc: 'Integrate authentic customer feedback, photographs and sizing experiences.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Advanced Product Filtering',
    desc: 'Allow shoppers to narrow collections by size, color, material, price and availability.',
  },
  {
    num: '02',
    title: 'Improved Mobile Shopping',
    desc: 'Optimize product galleries, navigation menus, variation selectors and purchasing controls.',
  },
  {
    num: '03',
    title: 'Quick Product Preview',
    desc: 'Help customers explore essential product details without leaving their current collection.',
  },
  {
    num: '04',
    title: 'Personalized Product Recommendations',
    desc: 'Introduce complementary clothing, matching accessories and relevant alternatives.',
  },
  {
    num: '05',
    title: 'Simplified Cart Management',
    desc: 'Allow shoppers to review selected sizes, update quantities and confirm product variations.',
  },
  {
    num: '06',
    title: 'Clear Return Information',
    desc: 'Make exchange policies, delivery details and purchasing conditions easily accessible.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Homepage Layouts',
  'Complicated Product Navigation',
  'Inconsistent Collection Pages',
  'Confusing Size and Color Selection',
  'Poor Mobile Shopping Experiences',
  'Slow-Loading Product Galleries',
  'Limited Seasonal Customization',
  'Difficult Shopping Cart Management',
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Storefront',
  'Product and Collection Setup',
  'Customized Product Templates',
  'Size and Color Variation Setup',
  'Basic Size Guide Integration',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Essential SEO Optimization',
  'Store Management Training',
];

const MAINTENANCE_ITEMS = [
  {
    num: '01',
    title: 'Seasonal Collection Management',
    desc: 'Introduce new arrivals, update promotional content and archive previous collections.',
  },
  {
    num: '02',
    title: 'Inventory Display Updates',
    desc: 'Maintain accurate size selections, product variations and availability information.',
  },
  {
    num: '03',
    title: 'Theme Maintenance',
    desc: 'Review Shopify theme updates and maintain compatibility with existing customizations.',
  },
  {
    num: '04',
    title: 'Application Troubleshooting',
    desc: 'Resolve integration conflicts, product filtering problems and application-related errors.',
  },
  {
    num: '05',
    title: 'Performance Monitoring',
    desc: 'Review website loading behavior and identify opportunities to improve storefront performance.',
  },
  {
    num: '06',
    title: 'Technical Support',
    desc: 'Address broken layouts, variation selection issues, navigation errors and purchasing problems.',
  },
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Brand-Focused Development',
    desc: 'I design personalized storefronts that communicate your brand identity and complement your products.',
  },
  {
    num: '02',
    title: 'Custom Shopify Expertise',
    desc: 'I develop specialized shopping functionality using Shopify Liquid and compatible eCommerce applications.',
  },
  {
    num: '03',
    title: 'Flexible Seasonal Design',
    desc: 'I create editable sections that make launching new collections and promotional campaigns easier.',
  },
  {
    num: '04',
    title: 'Customer-Friendly Shopping',
    desc: 'I simplify product discovery, size selection and purchasing interactions across different devices.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clearly defined project requirements, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Long-Term Technical Support',
    desc: 'I offer continued assistance with maintenance, seasonal improvements and additional website functionality.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand Discovery',
    desc: 'We discuss your products, target customers, seasonal collections and online business objectives.',
  },
  {
    step: '02',
    title: 'Store Architecture',
    desc: 'I organize product categories, variations, collection structures and essential purchasing features.',
  },
  {
    step: '03',
    title: 'Creative Design',
    desc: 'I develop a visual direction that complements your brand identity and highlights your product photography.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, implement interactive shopping features and integrate selected applications.',
  },
  {
    step: '05',
    title: 'Testing & Optimization',
    desc: 'I test size selections, color variations, product filters, mobile layouts and shopping cart functionality.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by practical guidance on managing products, launching collections and processing orders.',
  },
];

const MN_CITIES = [
  'Minneapolis',
  'Saint Paul',
  'Rochester',
  'Duluth',
  'Bloomington',
  'Brooklyn Park',
  'Plymouth',
  'Woodbury',
  'Maple Grove',
  'Lakeville',
  'Eagan',
  'St. Cloud',
  'Eden Prairie',
  'Burnsville',
  'Minnetonka',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Minnesota?',
    a: 'The cost depends on your product catalog, design requirements, custom functionality and application integrations. I provide a personalized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Minnesota business?',
    a: 'Yes. I work remotely with Minnesota businesses and provide personalized development services, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify clothing store?',
    a: 'Yes. I develop clothing stores with interactive size guides, color swatches, seasonal collections, personalized product templates and coordinated outfit recommendations.',
  },
  {
    q: '04. Can you create a Shopify store for winter apparel?',
    a: 'Yes. I can organize winter clothing around product categories, layering options, materials, available sizes and intended activities.',
  },
  {
    q: '05. Can customers select different sizes and colors?',
    a: 'Yes. I configure product variations that allow customers to select available sizes, colors and styles while viewing corresponding inventory and product information.',
  },
  {
    q: '06. Can I update seasonal collections without hiring a developer?',
    a: 'Yes. I create editable Shopify sections that allow you to update homepage banners, promotional content, featured products and seasonal collections independently.',
  },
  {
    q: '07. Can you add a Shop the Look feature?',
    a: 'Yes. I can develop interactive lookbooks that connect featured clothing and accessories with their respective product pages or supported purchasing options.',
  },
  {
    q: '08. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I create reusable storefront sections, dynamic product templates, collection layouts and personalized shopping functionality using Shopify Liquid.',
  },
  {
    q: '09. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your website's appearance, navigation, product presentation and mobile shopping experience while retaining essential existing functionality.",
  },
  {
    q: '10. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for product variations, collections, supported customer records and website content, including URL redirect planning.',
  },
  {
    q: '11. Do you offer Shopify speed optimization services?',
    a: 'Yes. I review product images, theme code, application scripts and loading behavior to identify performance issues and implement suitable improvements.',
  },
  {
    q: "12. Can you help improve my Shopify store's Google visibility?",
    a: 'Yes. I optimize product descriptions, collection pages, metadata, internal links and technical website elements to support organic search visibility.',
  },
  {
    q: '13. Can you integrate back-in-stock notifications?',
    a: 'Yes. I can connect compatible notification applications that allow customers to receive updates when selected product variations become available again.',
  },
  {
    q: '14. Will I be able to manage my Shopify website independently?',
    a: 'Yes. I provide guidance on managing inventory, updating product information, maintaining size charts and publishing new collections.',
  },
  {
    q: '15. Do you provide ongoing Shopify maintenance services?',
    a: 'Yes. I offer continued technical assistance, seasonal updates, application troubleshooting, theme modifications and additional development support.',
  },
];

export default function MinnesotaShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.mn-shp-anim', {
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
            className="mn-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Minnesota</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="mn-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Minnesota
              </div>

              <h1 className="mn-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Build a Shopping Experience for{' '}
                <span className="text-volt-light dark:text-volt">Every Season</span>
              </h1>

              <div className="mn-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I create modern, responsive Shopify websites for Minnesota businesses that want to
                  showcase their products, simplify online shopping and reach more customers
                  throughout the year.
                </p>
                <p>
                  From outdoor clothing retailers in Minneapolis to independent lifestyle brands in
                  Duluth, I develop personalized eCommerce stores that make discovering and
                  purchasing products effortless.
                </p>
              </div>

              <div className="mn-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 mn-shp-anim">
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
                        Independent Shopify Developer • Serving Minnesota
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
                      'Clothing Stores',
                      'Seasonal Apparel',
                      'Color Swatches',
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
          <div className="lg:col-span-5 mn-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Minnesota Businesses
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

          <div className="lg:col-span-7 mn-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                clothing stores, Shopify theme development and eCommerce optimization.
              </p>
              <p>
                I understand that seasonal businesses need flexible websites that can accommodate
                changing collections, product availability and customer preferences.
              </p>
              <p>
                I combine creative design with practical shopping functionality to help businesses
                manage their storefronts efficiently and deliver consistent customer experiences
                throughout the year.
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
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Minnesota
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Flexible Shopify development solutions for launching, managing and expanding your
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
                className={`mn-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — CLOTHING & APPAREL DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                CLOTHING &amp; APPAREL DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Clothing Store Design in Minnesota — Make Every Collection Easy to Explore
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers purchasing clothing online want to understand how a product fits, feels
                and performs before selecting their preferred style.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify clothing stores that combine engaging visual presentation with
                useful product information and convenient purchasing options.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build My Clothing Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLOTHING_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — SPECIALIZED PRODUCT EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="mn-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SPECIALIZED PRODUCT EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Help Customers Build the Right Clothing Combination
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a Minnesota outdoor apparel brand selling winter jackets, thermal clothing,
              fleece layers and weather-resistant outerwear. A customer preparing for a winter
              weekend in northern Minnesota may need several products that work together.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A thoughtfully designed Shopify storefront can guide them through the selection
              process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {OUTFIT_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="mn-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Customers can purchase individual items or build a complete outfit while reviewing their
            selections in one convenient shopping experience.
          </div>
        </div>
      </section>

      {/* 06 — SEASONAL ECOMMERCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SEASONAL ECOMMERCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                One Shopify Store. Four Seasonal Shopping Experiences.
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Your storefront should adapt as customer interests and product availability change
                throughout the year.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create flexible Shopify sections that allow Minnesota retailers to introduce new
                collections without rebuilding their websites every season.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Seasonal Store ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {SEASONS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  {item.num}
                </div>
                <h3 className="text-base font-extrabold tracking-tight mb-1">{item.season}</h3>
                <p className="text-xs font-semibold text-charcoal/65 dark:text-white/65 mb-4">
                  {item.subtitle}
                </p>
                <ul className="space-y-2">
                  {item.items.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-xs sm:text-sm">
                      <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                      <span className="text-charcoal/80 dark:text-white/80">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CircleBox>
            ))}
          </div>

          <div className="mn-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            Your team can update collection banners, featured products and promotional content
            through editable Shopify sections.
          </div>
        </div>
      </section>

      {/* 07 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I combine visual storytelling, thoughtful product organization and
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
                className="mn-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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
          <div className="mn-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Minnesota Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I customize Shopify websites around your products, purchasing requirements and
              customer expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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

      {/* 09 — PRODUCT PAGE OPTIMIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRODUCT PAGE OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Give Customers Confidence in Every Size and Style
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Clothing customers often hesitate when they cannot understand how a particular
                product will fit or whether it meets their needs.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I create Shopify product pages that answer important questions while maintaining a
                clean visual experience.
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
            {PRODUCT_PAGE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make It Easier to Discover, Compare and Purchase
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                A well-organized online store helps customers move from browsing to purchasing
                without unnecessary confusion.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify conversion optimization services that address common shopping
                obstacles and improve customer interactions.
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
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 mn-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Is Your Online Store Ready for Its Next Collection?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              An outdated storefront can make launching new products difficult and prevent
              customers from discovering your latest collections.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help Minnesota businesses redesign existing Shopify websites around improved
              usability, flexible content management and modern visual presentation.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I review your current storefront before recommending improvements so you can preserve
              useful functionality and prioritize the changes that matter most.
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

          <div className="lg:col-span-6 mn-shp-anim">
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
          <div className="lg:col-span-6 mn-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Minnesota Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional online store can help independent retailers, local boutiques and
              emerging brands reach customers beyond their physical locations.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I offer flexible Shopify development solutions based on your business priorities,
              product catalog and available budget.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced product recommendations, personalized shopping features and seasonal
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

          <div className="lg:col-span-6 mn-shp-anim">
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
          <div className="mn-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY MAINTENANCE SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Keep Your Store Fresh Throughout the Year
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Seasonal inventory, promotional campaigns and changing product collections require
                regular storefront updates.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide ongoing Shopify maintenance services to help Minnesota businesses keep
                their stores organized, functional and ready for customers.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('services')}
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
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="mn-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the importance of creative
              presentation, product organization and customer convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="mn-shp-anim max-w-3xl mb-10">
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
                className="mn-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="mn-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE AREAS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Minnesota
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Minnesota.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a clothing collection in Minneapolis or expanding an
              outdoor equipment business in Duluth, I offer personalized collaboration through
              online consultations, shared previews and direct communication.
            </p>
          </div>

          <div className="mn-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {MN_CITIES.map((city) => (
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
        <div className="mn-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Minnesota
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`mn-shp-anim rounded-2xl border transition-colors ${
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
        <div className="mn-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Make Your Next Collection Worth Exploring
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers an engaging way to discover new arrivals, compare their options and
            purchase products that match their lifestyle. Whether you&apos;re launching a
            Minnesota-based clothing brand or improving an established Shopify store, I&apos;m
            ready to help you create a professional shopping experience that grows with your
            business.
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
