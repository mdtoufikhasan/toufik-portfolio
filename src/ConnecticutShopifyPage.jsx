import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const SPECIALIZATIONS = [
  'Custom Shopify Store Design',
  'Product Personalization',
  'Shopify Theme Development',
  'Conversion-Focused eCommerce',
];

const SERVICES = [
  {
    num: '01',
    title: 'Shopify Website Design',
    desc: 'Create a distinctive visual identity with elegant layouts, carefully selected typography and responsive product displays that complement your brand.',
    featured: true,
  },
  {
    num: '02',
    title: 'Shopify Store Setup',
    desc: 'Prepare your store for launch with organized product collections, payment configuration, shipping settings and essential business pages.',
  },
  {
    num: '03',
    title: 'Shopify Theme Customization',
    desc: 'Personalize your existing theme with custom layouts, navigation menus, promotional sections and flexible product templates.',
  },
  {
    num: '04',
    title: 'Custom Shopify Liquid Development',
    desc: 'Build dynamic storefront features, reusable content sections and personalized shopping functionality using Shopify Liquid, HTML, CSS and JavaScript.',
  },
  {
    num: '05',
    title: 'Shopify Store Redesign',
    desc: 'Refresh your website with improved product presentation, modern navigation and a more convenient mobile shopping experience.',
  },
  {
    num: '06',
    title: 'Shopify Migration Services',
    desc: 'Move your existing online store to Shopify with organized data transfers, product mapping, content migration and URL redirect planning.',
  },
  {
    num: '07',
    title: 'Shopify Speed Optimization',
    desc: 'Improve loading performance by optimizing product photography, reviewing theme code and reducing unnecessary application scripts.',
  },
  {
    num: '08',
    title: 'Shopify App Integration',
    desc: 'Connect your store with product customization tools, customer reviews, marketing platforms, loyalty programs and fulfillment applications.',
  },
  {
    num: '09',
    title: 'Shopify SEO Services',
    desc: 'Strengthen your organic search foundation through product optimization, collection page improvements, internal linking and technical SEO.',
  },
];

const PERSONALIZATION_FEATURES = [
  {
    num: '01',
    title: 'Custom Text & Engraving',
    desc: 'Allow customers to add names, initials, dates and personalized messages to eligible products.',
  },
  {
    num: '02',
    title: 'Image & File Uploads',
    desc: 'Enable customers to upload photographs, logos or artwork for customized product orders.',
  },
  {
    num: '03',
    title: 'Live Product Previews',
    desc: 'Help customers visualize their selections before purchasing through compatible product customization tools.',
  },
  {
    num: '04',
    title: 'Custom Color & Material Selection',
    desc: 'Let shoppers explore available finishes, fabrics, colors and material combinations.',
  },
  {
    num: '05',
    title: 'Gift Messages & Wrapping',
    desc: 'Introduce optional gift packaging, greeting cards and personalized messages.',
  },
  {
    num: '06',
    title: 'Additional Pricing Options',
    desc: 'Configure supported pricing adjustments for premium materials, engraving and additional customization services.',
  },
];

const INVITATION_STEPS = [
  {
    step: '01',
    title: 'Choose a Design',
    desc: 'Explore available styles, colors and invitation templates.',
  },
  {
    step: '02',
    title: 'Personalize the Details',
    desc: 'Enter names, dates, venue information and optional messages.',
  },
  {
    step: '03',
    title: 'Select Materials',
    desc: 'Choose paper quality, envelope colors and decorative finishes.',
  },
  {
    step: '04',
    title: 'Review the Order',
    desc: 'Confirm personalization details, quantities and applicable pricing.',
  },
  {
    step: '05',
    title: 'Complete the Purchase',
    desc: 'Place the order with the selected customization information attached.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Jewelry & Accessories',
    desc: 'Showcase craftsmanship through detailed product galleries, engraving options, gemstone selections and size guides.',
  },
  {
    num: '02',
    title: 'Personalized Gifts',
    desc: 'Offer custom messages, image uploads, gift packaging and occasion-based collections.',
  },
  {
    num: '03',
    title: 'Fashion & Boutique Retail',
    desc: 'Present seasonal collections, color variations, size selections and curated styling recommendations.',
  },
  {
    num: '04',
    title: 'Home Décor & Furniture',
    desc: 'Display material options, measurements, available finishes and complementary products.',
  },
  {
    num: '05',
    title: 'Wedding & Stationery',
    desc: 'Create customizable invitations, personalized cards and quantity-based ordering experiences.',
  },
  {
    num: '06',
    title: 'Beauty & Lifestyle',
    desc: 'Organize product collections, ingredient information, gift bundles and recurring purchase options.',
  },
];

const FEATURED_PROJECTS = [
  {
    num: '01',
    name: 'The Velvet Embrace',
    industry: 'Luxury Gifting',
    desc: 'An elegant gifting experience featuring curated gift boxes, seasonal collections and subscription options.',
    image: '/assets/the-velvet-embrace.jpg',
    url: 'https://thevelvetembrace.com/',
  },
  {
    num: '02',
    name: 'Alexander Marie Parfums',
    industry: 'Premium Fragrance',
    desc: 'A sophisticated storefront showcasing individual fragrances, discovery sets and refined product imagery.',
    image: '/assets/alexander-marie.jpg',
    url: 'https://shopalexandermarieparfums.com/',
  },
  {
    num: '03',
    name: 'Amare The Label',
    industry: 'Fashion & Lifestyle',
    desc: 'An editorial-inspired shopping experience featuring carefully organized collections and interactive color selections.',
    image: '/assets/amare-the-label.jpg',
    url: 'https://amarethelabel.nl/',
  },
  {
    num: '04',
    name: 'Grace Street Candle Co.',
    industry: 'Home & Personal Care',
    desc: 'A cohesive lifestyle storefront bringing candles, room fragrances and body care products together.',
    image: '/assets/grace-street-candle.jpg',
    url: 'https://gracestreetcandleco.com/',
  },
];

const CUSTOM_FEATURES = [
  {
    num: '01',
    title: 'Dynamic Product Templates',
    desc: 'Display different product information and customization fields based on product categories.',
  },
  {
    num: '02',
    title: 'Conditional Product Options',
    desc: "Show relevant choices depending on the customer's previous selections.",
  },
  {
    num: '03',
    title: 'Custom Collection Pages',
    desc: 'Organize products by occasion, recipient, price range, material or personal preference.',
  },
  {
    num: '04',
    title: 'Interactive Shopping Carts',
    desc: 'Allow customers to review personalized details, update quantities and explore relevant add-ons.',
  },
  {
    num: '05',
    title: 'Occasion-Based Landing Pages',
    desc: 'Create dedicated shopping pages for weddings, birthdays, anniversaries and seasonal celebrations.',
  },
  {
    num: '06',
    title: 'Editable Theme Sections',
    desc: 'Manage promotional banners, featured products and homepage content directly through your Shopify theme editor.',
  },
];

const CONVERSION_PILLARS = [
  {
    num: '01',
    title: 'Clear Product Information',
    desc: 'Present materials, dimensions, personalization limits and care instructions in an easy-to-understand format.',
  },
  {
    num: '02',
    title: 'Transparent Pricing',
    desc: 'Display applicable customization charges and additional costs before customers complete their purchases.',
  },
  {
    num: '03',
    title: 'Production & Delivery Estimates',
    desc: 'Help customers understand processing times, order deadlines and available delivery options.',
  },
  {
    num: '04',
    title: 'Personalization Review',
    desc: 'Give shoppers an opportunity to confirm spelling, selected options and uploaded information.',
  },
  {
    num: '05',
    title: 'Customer Trust Elements',
    desc: 'Integrate authentic reviews, product photography, return policies and relevant purchasing guidance.',
  },
  {
    num: '06',
    title: 'Mobile-Friendly Purchasing',
    desc: 'Make customization fields, product selectors and purchase buttons convenient to use on smaller screens.',
  },
];

const REDESIGN_IMPROVEMENTS = [
  'Outdated Website Layouts',
  'Complicated Navigation',
  'Inconsistent Brand Presentation',
  'Difficult Product Customization',
  'Poor Mobile Usability',
  'Slow-Loading Product Pages',
  'Unorganized Product Collections',
  'Confusing Shopping Cart Experiences',
];

const SMALL_BIZ_ITEMS = [
  'Custom Homepage Design',
  'Mobile-Responsive Website',
  'Product and Collection Setup',
  'Basic Product Customization',
  'Payment Gateway Configuration',
  'Shipping and Pickup Settings',
  'Customer Review Integration',
  'Social Media Integration',
  'Basic SEO Optimization',
  'Store Management Guidance',
];

const WHY_WORK = [
  {
    num: '01',
    title: 'Attention to Detail',
    desc: 'I carefully plan typography, spacing, product imagery and interactive elements to create a consistent shopping experience.',
  },
  {
    num: '02',
    title: 'Personalized Solutions',
    desc: 'I develop functionality around your products, customization requirements and business processes.',
  },
  {
    num: '03',
    title: 'Clean & Maintainable Code',
    desc: 'I build organized theme components that make future updates and improvements easier.',
  },
  {
    num: '04',
    title: 'Performance-Conscious Development',
    desc: 'I balance engaging visuals with mobile responsiveness, loading performance and technical efficiency.',
  },
  {
    num: '05',
    title: 'Transparent Communication',
    desc: 'You receive clear project expectations, regular development previews and opportunities to provide feedback.',
  },
  {
    num: '06',
    title: 'Ongoing Shopify Maintenance',
    desc: 'I provide technical troubleshooting, application reviews, theme improvements and continued development assistance.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Consultation',
    desc: 'We discuss your brand identity, product catalog, personalization requirements and business objectives.',
  },
  {
    step: '02',
    title: 'Store Architecture',
    desc: 'I plan your collection structure, navigation, product templates and customer purchasing journey.',
  },
  {
    step: '03',
    title: 'Visual Design',
    desc: 'I create storefront layouts that communicate your brand personality and highlight your products.',
  },
  {
    step: '04',
    title: 'Custom Development',
    desc: 'I customize your Shopify theme, develop product options and integrate the required applications.',
  },
  {
    step: '05',
    title: 'Order & Functionality Testing',
    desc: 'I test product personalization, pricing adjustments, mobile usability, cart information and order processing.',
  },
  {
    step: '06',
    title: 'Launch & Training',
    desc: 'Your website goes live after approval, followed by guidance on managing products, customization options and everyday store operations.',
  },
];

const CT_CITIES = [
  'Bridgeport',
  'New Haven',
  'Stamford',
  'Hartford',
  'Waterbury',
  'Norwalk',
  'Danbury',
  'Greenwich',
  'West Hartford',
  'Fairfield',
  'New Britain',
  'New London',
];

const FAQS = [
  {
    q: '01. How much does Shopify website development cost in Connecticut?',
    a: 'Development costs depend on your design requirements, product catalog, personalization features and application integrations. I provide an individualized estimate after reviewing your project.',
  },
  {
    q: '02. Can I hire you as a freelance Shopify developer for my Connecticut business?',
    a: 'Yes. I work remotely with Connecticut businesses and provide personalized Shopify development, store redesign and ongoing technical assistance.',
  },
  {
    q: '03. Can you build a Shopify store for personalized products?',
    a: 'Yes. I can develop product customization features such as text inputs, image uploads, engraving options, gift messages and material selections.',
  },
  {
    q: '04. Can customers preview personalized products before ordering?',
    a: 'Yes. Live product previews can be implemented using compatible customization applications or custom development, depending on your product requirements.',
  },
  {
    q: '05. Can Shopify charge extra for engraving or customization?',
    a: 'Yes. I can configure supported pricing solutions for engraving, premium materials, personalized packaging and other optional services.',
  },
  {
    q: '06. Will personalization details appear in my Shopify orders?',
    a: 'I configure and test personalization fields so that relevant customer selections are recorded with the appropriate order items and available to your fulfillment team.',
  },
  {
    q: '07. Do you provide Shopify Liquid development services?',
    a: 'Yes. I develop custom Liquid sections, dynamic product templates, interactive storefront components and personalized shopping features.',
  },
  {
    q: '08. Can you redesign my current Shopify website?',
    a: "Yes. I can improve your existing store's visual identity, product layouts, navigation, mobile experience and customization functionality.",
  },
  {
    q: '09. Can you migrate my existing online store to Shopify?',
    a: 'Yes. I provide migration assistance for WooCommerce, Wix, Squarespace and other supported platforms, including product transfers and URL redirect planning.',
  },
  {
    q: '10. Do you offer Shopify SEO and speed optimization?',
    a: 'Yes. I provide product page optimization, collection improvements, technical SEO reviews, image optimization and storefront performance enhancements.',
  },
  {
    q: '11. Can I manage my Shopify store independently?',
    a: 'Yes. I create editable storefront sections and provide guidance on managing product information, customization options, pricing and website content.',
  },
  {
    q: '12. Do you offer ongoing Shopify maintenance services?',
    a: 'Yes. I provide continued support for technical issues, application integrations, theme modifications, seasonal updates and new functionality.',
  },
];

export default function ConnecticutShopifyPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ct-shp-anim', {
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
            className="ct-shp-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">Connecticut</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ct-shp-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                Shopify Website Development in Connecticut
              </div>

              <h1 className="ct-shp-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                Create an Online Store That{' '}
                <span className="text-volt-light dark:text-volt">Feels Personal</span>
              </h1>

              <div className="ct-shp-anim space-y-3 text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                <p>
                  I help Connecticut businesses build elegant, functional and customer-friendly
                  Shopify websites that bring their products to life.
                </p>
                <p>
                  From personalized gift shops in Hartford to independent jewelry brands in
                  Greenwich, I create shopping experiences that make discovering, customizing and
                  purchasing products simple.
                </p>
              </div>

              <div className="ct-shp-anim flex flex-wrap items-center gap-4">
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
                  View My Portfolio ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 ct-shp-anim">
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
                        Independent Shopify Developer • Serving Connecticut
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
                      'Product Personalization',
                      'Shopify Liquid',
                      'Jewelry & Gifting',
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
          <div className="lg:col-span-5 ct-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              ABOUT ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-5">
              Your Shopify Developer for Connecticut Businesses
            </h2>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/55 dark:text-white/55 mb-2.5">
              My Specializations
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

          <div className="lg:col-span-7 ct-shp-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>
                Hi, I&apos;m Md Toufik Hasan, a freelance Shopify developer specializing in custom
                website design, Shopify Liquid development and personalized eCommerce solutions.
              </p>
              <p>
                I work with business owners who want greater control over how their products are
                presented, customized and sold online.
              </p>
              <p>
                My approach combines thoughtful design with practical functionality, helping you
                create a professional storefront that reflects your brand and supports everyday
                business operations.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discover More About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SHOPIFY DEVELOPMENT SERVICES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ct-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SHOPIFY DEVELOPMENT SERVICES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Professional Shopify Services in Connecticut
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                From your first online storefront to advanced custom functionality, I provide
                Shopify solutions tailored to your business requirements.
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
                className={`ct-shp-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — PRODUCT PERSONALIZATION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ct-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRODUCT PERSONALIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Shopify Product Personalization for Connecticut Brands — Give Customers the Freedom
                to Make It Their Own
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
                Personalized products require a shopping experience that allows customers to express
                their preferences and review their selections before placing an order.
              </p>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                I develop custom Shopify product pages that make personalization convenient for
                shoppers and manageable for your production team.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Discuss Your Custom Product Features ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PERSONALIZATION_FEATURES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

      {/* 05 — PERSONALIZED SHOPPING EXPERIENCE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ct-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PERSONALIZED SHOPPING EXPERIENCE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              From a Simple Product to a Meaningful Gift
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Imagine a Connecticut stationery business selling personalized wedding invitations. A
              customer wants to choose a paper finish, select a design, enter a wedding date and
              order a specific quantity.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A thoughtfully developed Shopify product page can guide them through each decision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
            {INVITATION_STEPS.map((item) => (
              <CircleBox
                key={item.step}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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

          <div className="ct-shp-anim text-xs sm:text-sm font-semibold text-charcoal/75 dark:text-white/75">
            I also test how these details appear in the shopping cart, order records and fulfillment
            workflow to help reduce production errors.
          </div>
        </div>
      </section>

      {/* 06 — INDUSTRIES I SERVE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ct-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES I SERVE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Shopify Solutions for Connecticut Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I design online stores around the unique purchasing requirements of different
              industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50 transition-colors"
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
          <div className="ct-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                FEATURED SHOPIFY PROJECTS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Explore My eCommerce Portfolio
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 dark:text-white/75">
                A selection of Shopify projects demonstrating how I combine visual storytelling,
                product presentation and practical shopping functionality.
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
                className="ct-shp-anim group rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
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

      {/* 08 — CUSTOM SHOPIFY DEVELOPMENT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="ct-shp-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                CUSTOM SHOPIFY DEVELOPMENT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                More Flexibility for Your Online Store
              </h2>
              <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
                Standard Shopify themes provide a starting point, but growing businesses often need
                additional features that suit their products and customers. I develop custom
                functionality that gives you greater flexibility over your storefront.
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
            {CUSTOM_FEATURES.map((feat) => (
              <CircleBox
                key={feat.num}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ct-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY CONVERSION OPTIMIZATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Help Customers Purchase With Confidence
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              Customers purchasing personalized or premium products often need additional
              information before making a decision.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              I improve your Shopify shopping experience by identifying unanswered questions and
              unnecessary purchasing obstacles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONVERSION_PILLARS.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 ct-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SHOPIFY STORE REDESIGN
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Bring Your Existing Shopify Store Up to Date
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              An established online business may outgrow its original website as new products,
              customer expectations and business requirements emerge.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I provide Shopify store redesign services for Connecticut businesses looking to improve
              both appearance and functionality.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              I review your existing website before recommending changes, helping you preserve
              useful functionality and focus your budget on meaningful improvements.
            </p>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Request a Store Review ↗
            </CircleButton>
          </div>

          <div className="lg:col-span-6 ct-shp-anim">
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

      {/* 11 — SMALL BUSINESS SOLUTIONS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 ct-shp-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SMALL BUSINESS SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Affordable Shopify Development for Connecticut Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              A professional online store can help independent creators, boutique owners and local
              retailers introduce their products to a wider audience.
            </p>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-3">
              I offer flexible Shopify development solutions based on your current business needs,
              product range and available budget.
            </p>
            <p className="text-sm font-semibold text-charcoal/70 dark:text-white/70 mb-6">
              Advanced personalization tools, marketing automation and additional storefront features
              can be introduced as your business grows.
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

          <div className="lg:col-span-6 ct-shp-anim">
            <CircleBox
              overlayClass="bg-volt/12"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                Essential Store Features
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
          <div className="ct-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WHY WORK WITH ME
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Why Hire Me as Your Freelance Shopify Developer?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Work directly with a developer who understands the importance of brand presentation,
              customer convenience and reliable store functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_WORK.map((item) => (
              <CircleBox
                key={item.num}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ct-shp-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DEVELOPMENT PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Turn Your Vision Into a Shopify Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <CircleBox
                key={step.step}
                overlayClass="bg-volt/15"
                className="ct-shp-anim rounded-2xl p-6 sm:p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="ct-shp-anim max-w-3xl mb-8">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SERVICE LOCATIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Serving Shopify Businesses Across Connecticut
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-2">
              I provide remote Shopify website design and development services to entrepreneurs,
              retailers and eCommerce brands throughout Connecticut.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
              Whether you&apos;re launching a personalized gift shop in Hartford or expanding a
              boutique business in Stamford, I offer direct collaboration through online
              consultations and shared project previews.
            </p>
          </div>

          <div className="ct-shp-anim grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CT_CITIES.map((city) => (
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
        <div className="ct-shp-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions About Shopify Development in Connecticut
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`ct-shp-anim rounded-2xl border transition-colors ${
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
        <div className="ct-shp-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Let&apos;s Create a More Personal Shopping Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-2xl mx-auto">
            Give your customers the freedom to discover, customize and purchase products that feel
            uniquely their own. Whether you&apos;re launching a personalized product business or
            improving an established Connecticut storefront, I can help you build a Shopify website
            that reflects your brand and simplifies online selling.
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
