import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SPECIALIZATIONS = [
  'Custom Shopify Website Design',
  'Gift & Specialty Store Development',
  'Shopify Liquid Customization',
  'Customer Experience Optimization',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Build a visually distinctive online store with consistent branding, engaging product photography and intuitive navigation across desktop and mobile devices.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Launch your online business with professionally configured collections, product listings, payment methods, shipping options and essential store pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Customize your Shopify theme with personalized layouts, promotional banners, custom menus and editable storefront sections.',
  },
  {
    num: '04',
    title: 'Shopify Liquid Development',
    desc: 'Develop dynamic product templates, interactive shopping features and custom storefront components using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your existing store with improved visual presentation, simplified navigation and a more convenient purchasing experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Transfer products, collections, supported customer records and essential website content from your existing platform to Shopify with careful redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve website loading performance through image compression, theme code improvements and third-party application reviews.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect customer reviews, loyalty programs, email marketing, inventory management and fulfillment tools with your Shopify store.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Improve search accessibility through optimized product descriptions, collection pages, metadata, internal linking and technical SEO enhancements.',
  },
];

const GIFT_FEATURES = [
  {
    num: '01',
    title: 'Shop by Occasion',
    desc: 'Organize products around birthdays, weddings, anniversaries, holidays and other special celebrations.',
  },
  {
    num: '02',
    title: 'Shop by Recipient',
    desc: 'Help customers explore gift ideas for friends, family members, colleagues and business partners.',
  },
  {
    num: '03',
    title: 'Shop by Budget',
    desc: 'Introduce curated price-based collections that make discovering affordable and premium gifts easier.',
  },
  {
    num: '04',
    title: 'Personalized Gift Options',
    desc: 'Allow customers to add names, custom messages, engraving details and other supported personalization requests.',
  },
  {
    num: '05',
    title: 'Gift Wrapping & Packaging',
    desc: 'Offer optional packaging selections, greeting cards and additional presentation choices.',
  },
  {
    num: '06',
    title: 'Digital Gift Cards',
    desc: 'Give customers the flexibility to purchase gift cards when they are unsure which product to choose.',
  },
];

const BUNDLE_FEATURES = [
  {
    num: '01',
    title: 'Pre-Selected Gift Boxes',
    desc: 'Present thoughtfully curated combinations of products for specific occasions, interests and price ranges.',
  },
  {
    num: '02',
    title: 'Build Your Own Gift Box',
    desc: 'Allow customers to select eligible products, choose packaging and create personalized gift combinations.',
  },
  {
    num: '03',
    title: 'Mix & Match Products',
    desc: 'Give shoppers the freedom to combine different flavors, fragrances, colors or product variations.',
  },
  {
    num: '04',
    title: 'Bundle Pricing',
    desc: 'Display individual product values, package prices and applicable discounts clearly.',
  },
  {
    num: '05',
    title: 'Inventory Management',
    desc: 'Configure compatible bundle solutions to help track individual product availability.',
  },
  {
    num: '06',
    title: 'Custom Gift Messages',
    desc: 'Collect personalized messages and associate them with the appropriate gift selections.',
  },
];

const LOCAL_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Discover the Product',
    desc: 'A QR code on the product packaging directs the customer to the appropriate online collection or product page.',
  },
  {
    step: '02',
    title: 'Find the Right Variation',
    desc: 'The customer selects their preferred fragrance, size or packaging option.',
  },
  {
    step: '03',
    title: 'Choose Delivery',
    desc: 'Available shipping methods and delivery information are presented clearly.',
  },
  {
    step: '04',
    title: 'Order Again',
    desc: 'The customer completes their purchase and can easily return for future orders.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifts & Subscription Boxes',
    desc: 'A premium gifting experience featuring curated gift boxes, seasonal collections and recurring purchase options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Grace Street Candle Co.',
    industry: 'Home Fragrance & Lifestyle',
    desc: 'An inviting online storefront showcasing candles, room sprays and body care products through cohesive visual branding.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
  {
    num: '03',
    name: 'Alexander Marie Parfums',
    industry: 'Luxury Fragrance',
    desc: 'An elegant fragrance website designed around scent discovery, individual products and curated discovery sets.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '04',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'A contemporary fashion storefront featuring editorial photography, color variations and collection-focused navigation.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
];

const RETENTION_FEATURES = [
  {
    num: '01',
    title: 'Customer Loyalty Programs',
    desc: 'Reward eligible purchases with points, exclusive benefits and personalized offers.',
  },
  {
    num: '02',
    title: 'Product Reordering',
    desc: 'Make frequently purchased products easier to find and order again.',
  },
  {
    num: '03',
    title: 'Email Marketing Integration',
    desc: 'Connect your storefront with marketing tools for welcome emails, product announcements and relevant follow-up campaigns.',
  },
  {
    num: '04',
    title: 'Product Recommendations',
    desc: 'Introduce complementary products based on shopping preferences and previous selections.',
  },
  {
    num: '05',
    title: 'Subscription Products',
    desc: 'Offer convenient recurring purchases for eligible products such as coffee, candles, skincare and specialty foods.',
  },
  {
    num: '06',
    title: 'Back-in-Stock Notifications',
    desc: 'Allow interested customers to receive notifications when previously unavailable products return.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Gift & Specialty Shops',
    desc: 'Occasion-based collections, personalized gifts, custom packaging and product bundles.',
  },
  {
    num: '02',
    title: 'Coastal & Souvenir Stores',
    desc: 'Local merchandise, seasonal collections and convenient online reordering.',
  },
  {
    num: '03',
    title: 'Fashion & Boutique Retail',
    desc: 'Interactive color selections, size guides, curated outfits and new arrivals.',
  },
  {
    num: '04',
    title: 'Home Décor & Lifestyle',
    desc: 'Product galleries, fragrance selections, material variations and coordinated collections.',
  },
  {
    num: '05',
    title: 'Food & Confectionery',
    desc: 'Flavor combinations, assorted gift boxes, ingredient information and delivery scheduling.',
  },
  {
    num: '06',
    title: 'Handmade & Artisan Products',
    desc: 'Craftsmanship-focused storytelling, product personalization and made-to-order functionality.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Product Discovery',
    desc: 'Improve search functionality, collection organization and filtering options.',
  },
  {
    num: '02',
    title: 'Product Presentation',
    desc: 'Highlight important product benefits, specifications, available variations and customer reviews.',
  },
  {
    num: '03',
    title: 'Purchase Confidence',
    desc: 'Display relevant shipping information, return policies, estimated processing times and payment options.',
  },
  {
    num: '04',
    title: 'Mobile Shopping',
    desc: 'Improve touch interactions, navigation menus, product galleries and purchase buttons.',
  },
  {
    num: '05',
    title: 'Cart Optimization',
    desc: 'Make pricing, selected products, customization details and quantity adjustments easy to review.',
  },
  {
    num: '06',
    title: 'Cross-Selling Opportunities',
    desc: 'Introduce relevant accessories, gift packaging and complementary products without interrupting checkout.',
  },
];

const SMALL_BIZ_ITEMS = [
  'Professional Homepage Design',
  'Mobile-Responsive Store Layout',
  'Product and Collection Setup',
  'Customized Product Pages',
  'Payment Gateway Configuration',
  'Shipping and Local Pickup Settings',
  'Customer Review Integration',
  'Social Media Integration',
  'Basic SEO Optimization',
  'Store Management Training',
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Business-Specific Solutions',
    desc: 'I develop your storefront around your products, operations and customer purchasing habits.',
  },
  {
    num: '02',
    title: 'Creative Storefront Design',
    desc: 'I create visually consistent shopping experiences that communicate your brand personality.',
  },
  {
    num: '03',
    title: 'Flexible Shopify Customization',
    desc: 'I build reusable sections and custom functionality that allow your website to evolve alongside your business.',
  },
  {
    num: '04',
    title: 'SEO-Friendly Development',
    desc: 'I consider website structure, search accessibility and product organization throughout the development process.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project expectations, development previews and regular progress updates.',
  },
  {
    num: '06',
    title: 'Ongoing Shopify Maintenance',
    desc: 'I provide continued assistance with technical issues, application updates, theme improvements and seasonal campaigns.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Discovery',
    desc: 'We discuss your products, customers, brand identity, business requirements and online selling objectives.',
  },
  {
    step: '02',
    title: 'Store Planning',
    desc: 'I organize your collections, navigation structure, product categories and required shopping features.',
  },
  {
    step: '03',
    title: 'Visual Design',
    desc: 'I create storefront layouts that showcase your products and reflect your brand identity.',
  },
  {
    step: '04',
    title: 'Shopify Development',
    desc: 'I customize your theme, develop required functionality and integrate essential eCommerce applications.',
  },
  {
    step: '05',
    title: 'Testing & Quality Assurance',
    desc: 'I test product selections, gift customization, bundle pricing, shipping conditions and mobile shopping functionality.',
  },
  {
    step: '06',
    title: 'Launch & Support',
    desc: 'Your store goes live after approval, followed by management guidance and agreed post-launch assistance.',
  },
];

const DE_CITIES = [
  'Wilmington',
  'Dover',
  'Newark',
  'Middletown',
  'Smyrna',
  'Milford',
  'Rehoboth Beach',
  'Lewes',
  'Georgetown',
  'New Castle',
  'Seaford',
  'Bethany Beach',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Delaware?',
    a: 'The cost depends on your product catalog, design requirements, custom features and application integrations. I provide a personalized estimate after reviewing your business needs.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Delaware business?',
    a: 'Yes. I work remotely with Delaware businesses and provide personalized development services, regular communication and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify website for a gift shop?',
    a: 'Yes. I develop Shopify gift stores with occasion-based collections, personalized products, gift wrapping options, gift cards and custom product bundles.',
  },
  {
    q: '04. Can customers create their own gift boxes on Shopify?',
    a: 'Yes. I can implement compatible gift box builder applications or custom functionality that allows customers to select eligible products and personalize their packages.',
  },
  {
    q: '05. Can you add gift messages and wrapping options to my store?',
    a: 'Yes. I can configure optional gift messages, greeting cards, packaging selections and applicable additional charges.',
  },
  {
    q: '06. Can you connect my physical retail store with Shopify?',
    a: 'Yes. Depending on your current setup, I can assist with Shopify POS integration, inventory synchronization and local pickup configuration.',
  },
  {
    q: '07. Do you provide custom Shopify Liquid development?',
    a: 'Yes. I develop custom theme sections, dynamic product content, interactive storefront components and personalized shopping functionality using Shopify Liquid.',
  },
  {
    q: '08. Can you redesign my existing Shopify store?',
    a: "Yes. I can improve your website's design, navigation, mobile usability and product presentation while retaining important existing functionality.",
  },
  {
    q: '09. Can you migrate my WooCommerce website to Shopify?',
    a: 'Yes. I provide migration assistance for products, collections, supported customer information and website content, including redirect planning for existing URLs.',
  },
  {
    q: '10. Do you offer Shopify SEO and speed optimization?',
    a: 'Yes. I optimize product pages, collection structures, metadata, images and theme resources to support organic search visibility and website performance.',
  },
  {
    q: '11. Can you help me encourage repeat purchases?',
    a: 'Yes. I can integrate loyalty programs, subscription functionality, email marketing applications and convenient product reordering features.',
  },
  {
    q: '12. Do you provide Shopify maintenance services after launch?',
    a: 'Yes. I offer ongoing technical assistance, application troubleshooting, seasonal updates, theme modifications and additional development services.',
  },
];

export default function DelawareShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.de-shp-anim', {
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
            className="de-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Delaware</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="de-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Delaware
              </div>

              <h1 className="de-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Turn First-Time Visitors Into{' '}
                <span className="text-volt-light dark:text-volt">Returning Customers</span>
              </h1>

              <div className="de-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I design and develop professional Shopify websites for Delaware businesses that
                  want to attract new customers, simplify online shopping and encourage repeat
                  purchases.
                </p>
                <p>
                  From independent gift shops in Rehoboth Beach to growing retail brands in
                  Wilmington, I create online stores that make discovering and purchasing your
                  products convenient.
                </p>
              </div>

              <div className="de-shp-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 de-shp-anim">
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
                        Independent Shopify Developer • Serving Delaware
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
                      'Gift & Specialty',
                      'Product Bundles',
                      'Shopify Liquid',
                      'Customer Retention',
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
          <div className="lg:col-span-5 de-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Freelance Shopify Developer for Delaware Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              What I Specialize In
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

          <div className="lg:col-span-7 de-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer helping entrepreneurs,
                local retailers and established businesses build their online presence.
              </p>
              <p>
                I understand that many small businesses want to maintain the personal shopping
                experience their customers enjoy in-store while reaching a wider online audience.
              </p>
              <p>
                Through custom Shopify design, thoughtful product organization and practical
                eCommerce functionality, I help businesses create a consistent experience across
                their online storefronts.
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
          <div className="de-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Delaware
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Flexible Shopify development solutions designed around your products, customers and
                business objectives.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('services')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Development Services ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`de-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — GIFT SHOP WEBSITE DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                GIFT SHOP WEBSITE DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Gift Shop Website Design in Delaware — Make Finding the Perfect Gift Easier
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Gift shoppers often begin their search with a person, occasion or budget in mind.
                An organized online store can guide them toward suitable products without requiring
                them to explore every collection.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop Shopify gift stores that make product discovery enjoyable and purchasing
                straightforward.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Build Your Online Gift Shop ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GIFT_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — PRODUCT BUNDLES & GIFT BOXES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRODUCT BUNDLES &amp; GIFT BOXES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Create Shopping Experiences Around Your Products
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Product bundles can introduce customers to complementary items while making gift
                selection more convenient.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I help Delaware retailers develop flexible Shopify bundle experiences using suitable
                applications and custom storefront functionality.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Product Bundles ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BUNDLE_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 06 — LOCAL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              LOCAL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Keep Your Customers Connected After They Leave
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a visitor discovering a handcrafted candle at a small shop in Rehoboth Beach.
              After returning home, they want to purchase the same fragrance again or send it to a
              friend.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A well-organized Shopify website can make that experience simple.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {LOCAL_JOURNEY_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="de-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I help independent retailers connect their physical products with online shopping
            experiences that support long-term customer relationships.
          </div>
        </div>
      </section>

      {/* 07 — FEATURED SHOPIFY PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My Shopify Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                Discover how I create tailored shopping experiences for brands across different
                eCommerce industries.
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
                className="de-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — CUSTOMERS & RETENTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              CUSTOMERS &amp; RETENTION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Give Customers More Reasons to Return
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              A successful online store continues to support customers after their first purchase.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I integrate Shopify features that help businesses maintain customer relationships,
              simplify repeat purchases and introduce relevant products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RETENTION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 09 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Websites for Delaware&apos;s Diverse Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Every business has different products, purchasing patterns and customer expectations. I
              customize each storefront accordingly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="de-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY CONVERSION OPTIMIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Make Every Step of Shopping More Convenient
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Customers can leave an online store when product information is unclear,
                navigation becomes difficult or unexpected purchasing conditions appear.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I provide Shopify conversion optimization services to identify these obstacles and
                improve the shopping journey.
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
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="lg:col-span-6 de-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Delaware Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              You don&apos;t need an extensive online store to start reaching new customers.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I help small retailers, independent creators and startup businesses identify essential
              website features and launch a professional Shopify storefront within a practical
              budget.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Additional features such as gift builders, customer loyalty programs and advanced
              product customization can be introduced as your business expands.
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

          <div className="lg:col-span-6 de-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Essential Features for Your Online Store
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

      {/* 12 — WHY WORK WITH ME */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Get personalized development support from someone who understands the importance of
              both customer experience and everyday store management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="de-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From Your First Idea to Your First Online Order
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A straightforward development process keeps your Shopify project organized and your
              business objectives at the center.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="de-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 14 — SERVICE LOCATIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="de-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE LOCATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Delaware
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website development, customization and technical support to
              businesses throughout Delaware.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re managing a specialty retail store in Wilmington or expanding a
              coastal gift shop in Lewes, I offer personalized collaboration through online
              consultations, shared previews and direct communication.
            </p>
          </div>

          <div className="de-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {DE_CITIES.map((city) => (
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
        <div className="de-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Delaware
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`de-shp-anim rounded-2xl border transition-colors ${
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
        <div className="de-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Give Your Customers a Store Worth Returning To
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Create an online shopping experience that makes discovering your products enjoyable,
            purchasing convenient and ordering again simple. Whether you&apos;re launching a new
            Delaware-based business or improving your existing Shopify store, I&apos;m ready to
            help you build an online presence that supports long-term growth.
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
