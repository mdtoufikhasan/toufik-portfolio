import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

const NEW_SITE_POINTS = [
  'A clear homepage explaining what the business does.',
  'Dedicated service or product pages.',
  'Contact information and inquiry options.',
  'Mobile-friendly layouts.',
  'Straightforward navigation.',
  'A content management system that is practical to update.',
];

const REDESIGN_POINTS = [
  'The layout does not work well on mobile devices.',
  'Important information is difficult to locate.',
  'The website no longer represents the business accurately.',
  'Page layouts are inconsistent.',
  'The site is difficult to update.',
  'The website experience does not support your current business goals.',
];

const SERVICES_LIST = [
  {
    num: '01',
    tag: 'DESIGN & BUILD',
    title: '1. Business Website Design and Development',
    intro:
      'A business website needs a clear structure that connects its services, information, and contact opportunities. My WordPress website design approach focuses on:',
    bullets: [
      'Purpose-driven page layouts.',
      'Responsive design for desktop, tablet, and mobile.',
      'Clear navigation and content hierarchy.',
      'Editable page sections.',
      'Contact and inquiry functionality.',
      'A manageable WordPress dashboard.',
    ],
    footer:
      'If you need WordPress website design in Arkansas, the first step is understanding your business, audience, and required website features.',
    featured: true,
  },
  {
    num: '02',
    tag: 'E-COMMERCE',
    title: '2. WooCommerce Website Design and Development',
    intro:
      'An online store requires more than product images and an Add to Cart button. Customers need a straightforward way to browse products, understand pricing, complete checkout, and receive order information. WooCommerce website design can include:',
    bullets: [
      'Product and category organization.',
      'Product detail page layouts.',
      'Shopping cart and checkout configuration.',
      'Payment gateway integration.',
      'Shipping and tax configuration.',
      'Order management functionality.',
      'Mobile-friendly shopping experiences.',
    ],
    footer:
      'If you need a WooCommerce developer for hire in Arkansas, the project should begin with your product types, order process, payment requirements, and expected store functionality. The final configuration depends on your business model and the payment and shipping services available to your business.',
    featured: false,
  },
  {
    num: '03',
    tag: 'BESPOKE THEME',
    title: '3. Custom WordPress Theme Development',
    intro:
      "Pre-built themes can be useful for straightforward websites, but they may not always support a business's design or functionality requirements. Custom WordPress theme development can provide greater control over:",
    bullets: [
      'Page layouts and reusable templates.',
      'Header and footer structures.',
      'Custom content sections.',
      'Typography and design consistency.',
      'Responsive behavior.',
      'Theme-level functionality.',
    ],
    footer:
      "The goal is to create a theme that supports the website's actual requirements without adding unnecessary complexity.",
    featured: false,
  },
  {
    num: '04',
    tag: 'CUSTOM FUNCTIONALITY',
    title: '4. Custom WordPress Plugin Development',
    intro:
      'Sometimes a website needs functionality that existing plugins do not provide in the required way. Custom WordPress plugin development may be suitable for features such as:',
    bullets: [
      'Custom forms and data collection.',
      'Business-specific workflows.',
      'Custom content management tools.',
      'Third-party API integrations.',
      'Automated website processes.',
      'Specialized functionality for WooCommerce.',
    ],
    footer:
      'A custom plugin should solve a defined problem and be developed with maintainability, compatibility, and security in mind.',
    featured: false,
  },
];

const SPEED_POINTS = [
  'Identifying performance bottlenecks.',
  'Optimizing image sizes and formats.',
  'Reviewing unnecessary plugins and scripts.',
  'Configuring appropriate caching.',
  'Reviewing theme and page-builder performance.',
  'Reducing avoidable page-loading requests.',
];

const MIGRATION_STEPS = [
  'Reviewing the existing website and hosting environment.',
  'Preparing website files and database backups.',
  'Transferring the website to the new environment.',
  'Checking database connections and configuration.',
  'Testing important pages and functionality.',
  'Reviewing domain and DNS changes when required.',
];

const MAINTENANCE_POINTS = [
  'WordPress core, theme, and plugin updates.',
  'Website backup configuration.',
  'Basic security reviews.',
  'Broken-page and functionality checks.',
  'Plugin compatibility checks.',
  'Routine website performance reviews.',
];

const HACKED_REPAIR_POINTS = [
  'Reviewing suspicious website behavior.',
  'Inspecting WordPress files and database records.',
  'Identifying potentially compromised components.',
  'Removing malicious code where identified.',
  'Reviewing administrator accounts and access.',
  'Updating vulnerable software.',
  'Checking the website after cleanup.',
];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Step 1: Understand the Business and Website Requirements',
    desc: 'First, I review the purpose of the website, target audience, required pages, functionality, and any existing technical problems. For an online store, this may include product structure, checkout requirements, and payment configuration. For a service business, it may focus on service pages, inquiry forms, and content organization.',
  },
  {
    step: '02',
    title: 'Step 2: Plan the Structure and Technical Approach',
    desc: 'Once the requirements are clear, the website structure and development approach can be planned. This may include selecting an appropriate theme or page-building approach, defining reusable layouts, identifying required plugins, and determining whether custom functionality is necessary.',
  },
  {
    step: '03',
    title: 'Step 3: Develop and Configure the Website',
    desc: 'The website is then developed according to the agreed scope. This includes creating page layouts, configuring WordPress, implementing required features, and organizing the content management experience.',
  },
  {
    step: '04',
    title: 'Step 4: Test Important Website Functions',
    desc: 'Before launch, the website should be checked across relevant devices and browsers. Testing may include navigation, forms, responsive layouts, page loading, store functionality, and other project-specific features.',
  },
  {
    step: '05',
    title: 'Step 5: Launch and Review',
    desc: 'After approval, the website can be prepared for launch. Domain configuration, hosting settings, backups, and essential website functions should be reviewed as applicable. Post-launch support should follow the agreed project scope.',
  },
];

const FREELANCE_EVAL_POINTS = [
  'Whether the developer understands your business requirements.',
  'Whether the proposed solution matches the actual problem.',
  'How the website will be maintained after launch.',
  'Whether the developer can explain technical decisions clearly.',
  'Whether the project scope and deliverables are defined.',
  'Whether the website will remain manageable for your team.',
];

const SMALL_BIZ_TYPES = [
  {
    title: 'Professional and Consulting Services',
    desc: 'A professional services website may need service descriptions, team information, appointment requests, testimonials, and contact forms.',
  },
  {
    title: 'Home and Local Service Businesses',
    desc: 'A service business may benefit from dedicated service-area information, quote request forms, project galleries, and clear contact options.',
  },
  {
    title: 'Retail and E-commerce Businesses',
    desc: 'An online store may need product categories, inventory management, secure checkout configuration, shipping settings, and order management.',
  },
  {
    title: 'Growing Small Businesses',
    desc: 'A growing business may need a flexible website that can accommodate new service pages, blog content, landing pages, and additional functionality over time.',
  },
];

const SELECTED_PROJECTS = [
  {
    name: 'Car Express Transport',
    tag: 'WORDPRESS · QUOTE CALCULATOR',
    desc: 'A transportation website featuring an instant shipping quote calculator.',
    focus: 'Project focus: Quote-request functionality and service presentation.',
    image: '/assets/car-express-transport.jpg',
  },
  {
    name: 'First Choice Tax Pros',
    tag: 'WORDPRESS · BOOKING & REVIEWS',
    desc: 'A tax advisory website featuring appointment booking and Google reviews.',
    focus: 'Project focus: Professional service presentation and appointment inquiries.',
    image: '/assets/first-choice-tax-pros.jpg',
  },
  {
    name: 'Landmark Homecare',
    tag: 'WORDPRESS · CONSULTATION',
    desc: 'A home care website featuring consultation booking functionality.',
    focus: 'Project focus: Service information and consultation requests.',
    image: '/assets/landmark-homecare.jpg',
  },
];

const FAQS = [
  {
    q: '1. Do you provide WordPress website development in Arkansas?',
    a: 'Yes, I offer remote WordPress development services for clients in Arkansas. Services can include website design, custom development, WooCommerce, redesign, performance improvements, migration, and maintenance, depending on the confirmed project scope.',
  },
  {
    q: '2. Can I hire a freelance WordPress developer in Arkansas for a small business website?',
    a: 'Yes. A freelance developer can help plan and build a website around your business requirements. The project may include service pages, contact forms, responsive layouts, and other necessary functionality.',
  },
  {
    q: '3. How much does WordPress website development cost in Arkansas?',
    a: 'The cost depends on the number of pages, design requirements, custom functionality, integrations, and overall project complexity. A simple business website generally requires a different scope from a custom WooCommerce store or a complex WordPress application. A project estimate should be prepared after reviewing the requirements.',
  },
  {
    q: '4. Can you redesign my existing WordPress website?',
    a: "Yes, a redesign can improve the layout, navigation, mobile experience, content structure, and overall usability of an existing WordPress website. The need for a full rebuild depends on the site's current technical condition.",
  },
  {
    q: '5. Do you develop WooCommerce websites?',
    a: 'WooCommerce development can include product pages, category organization, cart and checkout configuration, payment integration, and store management features. The final scope depends on the products and business requirements.',
  },
  {
    q: '6. Can you fix a hacked WordPress website?',
    a: 'Hacked WordPress site repair involves investigating suspicious activity, identifying compromised files or database content, cleaning confirmed malicious code, and reviewing possible security weaknesses. The work required depends on the extent of the compromise.',
  },
  {
    q: '7. Can you migrate my WordPress website to another hosting provider?',
    a: 'A WordPress migration can involve transferring website files and databases, updating configuration, checking the new hosting environment, and testing important website functionality.',
  },
  {
    q: '8. Do you provide WordPress speed optimization?',
    a: "Yes, speed optimization can focus on identifying performance bottlenecks, optimizing images, reviewing plugins and scripts, and configuring appropriate caching. Specific improvements depend on the website's current performance and hosting environment.",
  },
  {
    q: '9. Do you offer affordable WordPress development?',
    a: 'Project pricing depends on the required features and development time. I can discuss a practical scope based on your priorities so that unnecessary features do not increase the project cost.',
  },
  {
    q: '10. Do you work with Arkansas clients remotely?',
    a: 'Yes, projects can be discussed and managed remotely. I work from Dhaka, Bangladesh, and coordinate project communication online.',
  },
];

export default function ArkansasWordPressPage({ navigate }) {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.arkansas-anim', {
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
      {/* 1. MODERN HERO SECTION */}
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
            className="arkansas-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              href="/wordpress-website-development"
              onClick={(e) => {
                e.preventDefault();
                navigate('usa-dir');
              }}
              className="hover:text-volt-light dark:hover:text-volt"
            >
              WordPress Website Development
            </a>
            <span>/</span>
            <span className="text-volt-light dark:text-volt">Arkansas</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="arkansas-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                WORDPRESS WEBSITE DEVELOPMENT ARKANSAS
              </div>

              <h1 className="arkansas-anim text-[clamp(2.3rem,5.2vw,4.4rem)] font-black leading-[0.96] tracking-[-0.035em] mb-6">
                WordPress Website Development in{' '}
                <span className="text-volt-light dark:text-volt">Arkansas</span> Built for Real
                Growth.
              </h1>

              <p className="arkansas-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                A business website should do more than look professional. It should help visitors
                understand what you offer, find the information they need, and take the next
                step—whether that means requesting a quote, booking a service, or making a purchase.
              </p>

              <div className="arkansas-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Discuss Your WordPress Project
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  View More WordPress Projects →
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 arkansas-anim">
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
                        CMS Developer &amp; SEO Specialist
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                    <span className="w-1.5 h-1.5 rounded-full bg-volt-light dark:bg-volt" />
                    Remote
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-5 border-b border-charcoal/10 dark:border-white/10">
                  <div>
                    <div className="text-2xl font-black text-volt-light dark:text-volt">3+ Yrs</div>
                    <div className="text-xs text-charcoal/65 dark:text-white/65">
                      CMS &amp; SEO Experience
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-volt-light dark:text-volt">450+</div>
                    <div className="text-xs text-charcoal/65 dark:text-white/65">
                      Completed Projects
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <p className="text-xs text-charcoal/70 dark:text-white/70 mb-3">
                    <strong>Looking for a WordPress solution for your business?</strong> Let&apos;s
                    discuss what your website needs and identify a suitable approach.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Custom WordPress',
                      'WooCommerce',
                      'Speed Optimization',
                      'Migration',
                      'Maintenance',
                      'Security Repair',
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

      {/* 1B. OVERVIEW & REMOTE PARTNERSHIP STRIP */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(44px,5.5vw,76px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 arkansas-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              PRACTICAL WORDPRESS SOLUTIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Built Around Your Business Requirements
            </h2>
          </div>
          <div className="lg:col-span-7 arkansas-anim space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80">
            <p>
              If your current website is difficult to manage, slow to load, outdated, or unable to
              support your business goals, the right WordPress solution can make a meaningful
              difference.
            </p>
            <p>
              I provide WordPress website development for businesses in Arkansas, including custom
              website creation, WooCommerce development, website redesign, performance improvements,
              technical troubleshooting, and ongoing maintenance.
            </p>
            <p>
              Whether you need a new website or want to improve an existing one, the focus is on
              building a practical, manageable, and reliable website around your business
              requirements. I work remotely from Dhaka, Bangladesh, serving clients in Arkansas and
              other locations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. START WITH THE WEBSITE PROBLEM, NOT JUST THE SERVICE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              DIAGNOSIS FIRST
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Start With the Website Problem, Not Just the Service
            </h2>
            <p className="text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              Not every website needs a complete rebuild. Sometimes a performance issue, outdated
              design, plugin conflict, or poor website structure is the real problem. Understanding
              the issue first can help avoid unnecessary development costs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* New Website */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-2">
                01 // NEW BUILD
              </div>
              <h3 className="text-xl font-extrabold mb-3">When You Need a New WordPress Website</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                If your business does not yet have a website, a professionally planned WordPress
                website can provide a central place to explain your services, showcase your work,
                publish useful information, and receive inquiries. A small business WordPress website
                should make essential information easy to find. This usually includes:
              </p>
              <ul className="space-y-2 mb-4">
                {NEW_SITE_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                The structure should reflect the business rather than forcing every company into the
                same website layout.
              </p>
            </CircleBox>

            {/* Redesign */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-2">
                02 // REDESIGN
              </div>
              <h3 className="text-xl font-extrabold mb-3">
                When Your Existing Website Needs a Redesign
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                An outdated website can make it difficult for visitors to understand your services
                or navigate important pages. A WordPress website redesign may be appropriate when:
              </p>
              <ul className="space-y-2 mb-4">
                {REDESIGN_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                A redesign should improve usability, content structure, and maintainability—not
                simply change colors and images.
              </p>
            </CircleBox>

            {/* Technical Problems */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-volt-light dark:text-volt mb-2">
                  03 // TROUBLESHOOTING
                </div>
                <h3 className="text-xl font-extrabold mb-3">
                  When Your Website Has Technical Problems
                </h3>
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-charcoal/75 dark:text-white/75">
                  <p>
                    A WordPress website can develop issues because of outdated software, incompatible
                    plugins, configuration errors, security problems, or hosting limitations.
                  </p>
                  <p>
                    Before making changes, the problem should be investigated. This helps determine
                    whether the right solution is a targeted repair, a software update, a migration,
                    or a more extensive rebuild.
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-charcoal/10 dark:border-white/10">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="w-full py-3 rounded-full border border-charcoal/20 dark:border-white/20 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  Request Technical Review →
                </CircleButton>
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 3. WORDPRESS DEVELOPMENT SERVICES FOR DIFFERENT BUSINESS NEEDS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              TAILORED SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              WordPress Development Services for Different Business Needs
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Instead of treating every website project as identical, the development approach
              should depend on what the website needs to accomplish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES_LIST.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`arkansas-anim relative overflow-hidden rounded-3xl p-7 sm:p-9 hover:-translate-y-1 transition-all duration-300 ${
                  srv.featured
                    ? 'bg-volt text-charcoal-ink border border-volt shadow-[0_18px_45px_rgba(202,251,61,0.18)]'
                    : 'bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute -bottom-4 right-5 text-7xl font-black leading-none ${
                    srv.featured
                      ? 'text-charcoal-ink/10'
                      : 'text-charcoal/[0.04] dark:text-white/[0.04]'
                  }`}
                >
                  {srv.num}
                </span>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full ${
                      srv.featured
                        ? 'bg-charcoal-ink/10 text-charcoal-ink'
                        : 'bg-paper-alt dark:bg-white/5 text-volt-light dark:text-volt'
                    }`}
                  >
                    {srv.tag}
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      srv.featured ? 'text-charcoal-ink/65' : 'text-charcoal/40 dark:text-white/40'
                    }`}
                  >
                    {srv.num}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3">
                  {srv.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                    srv.featured ? 'text-charcoal-ink/85' : 'text-charcoal/75 dark:text-white/75'
                  }`}
                >
                  {srv.intro}
                </p>
                <ul className="space-y-1.5 mb-4">
                  {srv.bullets.map((b) => (
                    <li
                      key={b}
                      className={`flex items-start gap-2 text-xs sm:text-sm ${
                        srv.featured ? 'text-charcoal-ink/90' : 'text-charcoal/80 dark:text-white/80'
                      }`}
                    >
                      <span
                        className={`font-extrabold ${
                          srv.featured ? 'text-charcoal-ink' : 'text-volt-light dark:text-volt'
                        }`}
                      >
                        ✓
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p
                  className={`text-xs leading-relaxed ${
                    srv.featured ? 'text-charcoal-ink/80' : 'text-charcoal/60 dark:text-white/60'
                  }`}
                >
                  {srv.footer}
                </p>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 4. IMPROVE AN EXISTING WORDPRESS WEBSITE WITHOUT STARTING OVER */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              OPTIMIZATION &amp; CARE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              Improve an Existing WordPress Website Without Starting Over
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A website does not always need to be rebuilt to become more useful. Targeted
              improvements can sometimes solve the most important problems while preserving the
              existing site.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Speed */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                01 // SPEED
              </div>
              <h3 className="text-xl font-extrabold mb-3">WordPress Website Speed Optimization</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                Slow websites can frustrate visitors and make important pages harder to use.
                Performance problems may come from large images, excessive scripts, poorly
                configured caching, inefficient plugins, or hosting limitations. A WordPress speed
                optimization service may involve:
              </p>
              <ul className="space-y-2 mb-4">
                {SPEED_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                Optimization should be based on actual performance testing rather than applying the
                same settings to every website.
              </p>
            </CircleBox>

            {/* Migration */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                02 // MIGRATION
              </div>
              <h3 className="text-xl font-extrabold mb-3">WordPress Website Migration</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                Moving a website to a new host or server requires careful planning. A poorly managed
                migration can cause broken links, missing files, database issues, or downtime. A
                WordPress migration service may include:
              </p>
              <ol className="space-y-2 mb-4">
                {MIGRATION_STEPS.map((item, i) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">{i + 1}.</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                The objective is to preserve website content and functionality during the move.
              </p>
            </CircleBox>

            {/* Maintenance */}
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                03 // MAINTENANCE
              </div>
              <h3 className="text-xl font-extrabold mb-3">WordPress Maintenance Services</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                A WordPress website needs ongoing attention after launch. Updates, backups,
                security checks, and regular testing can help reduce avoidable technical problems.
                WordPress maintenance services may include:
              </p>
              <ul className="space-y-2 mb-4">
                {MAINTENANCE_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                The maintenance schedule should match the website&apos;s complexity, update
                frequency, and business importance.
              </p>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 5. WORDPRESS SECURITY: REPAIR PROBLEMS BEFORE THEY GET WORSE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              SECURITY &amp; RECOVERY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              WordPress Security: Repair Problems Before They Get Worse
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              A compromised website can affect visitor trust, website availability, and business
              operations. Security issues should be investigated carefully instead of installing
              random security plugins and assuming the problem is fixed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">Hacked WordPress Site Repair</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70 mb-4">
                If your website has been hacked, unusual redirects, suspicious administrator
                accounts, modified files, or unexpected content may indicate a security problem.
                Hacked WordPress site repair can involve:
              </p>
              <ul className="space-y-2 mb-4">
                {HACKED_REPAIR_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                    <span className="text-volt-light dark:text-volt font-extrabold">✓</span>
                    <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-charcoal/60 dark:text-white/60">
                The appropriate repair process depends on the extent and source of the compromise.
              </p>
            </CircleBox>

            <CircleBox
              overlayClass="bg-volt/15"
              className="arkansas-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-3">
                  WordPress Malware Removal Service
                </h3>
                <div className="space-y-4 text-sm sm:text-[15px] leading-[1.8] text-charcoal/75 dark:text-white/75">
                  <p>
                    Malware can appear in different forms, including injected scripts, suspicious
                    files, hidden redirects, or unauthorized changes to website content.
                  </p>
                  <p>
                    A WordPress malware removal service should involve identifying the affected
                    areas, cleaning confirmed malicious content, and reviewing potential security
                    weaknesses.
                  </p>
                  <p>
                    Removing visible symptoms alone is not enough. The underlying cause should also
                    be investigated to reduce the chance of reinfection.
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-charcoal/10 dark:border-white/10">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-6 py-3 rounded-full border border-charcoal/20 dark:border-white/20 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  Get Security Help →
                </CircleButton>
              </div>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 6. HOW I APPROACH A WORDPRESS DEVELOPMENT PROJECT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              WORKFLOW
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
              How I Approach a WordPress Development Project
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70">
              A successful website project needs a clear process. The exact workflow depends on the
              project&apos;s size and technical requirements, but the following stages provide a
              practical starting point.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-10 right-10 h-px bg-charcoal/15 dark:bg-white/15"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {APPROACH_STEPS.map((st) => (
                <CircleBox
                  key={st.step}
                  overlayClass="bg-volt/15"
                  className="arkansas-anim group rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-paper-alt dark:bg-charcoal border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-[11px] font-extrabold text-volt-light dark:text-volt mb-3.5 group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                    {st.step}
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold mb-2">{st.title}</h3>
                  <p className="text-xs leading-relaxed text-charcoal/65 dark:text-white/65">
                    {st.desc}
                  </p>
                </CircleBox>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY WORK WITH A FREELANCE WORDPRESS DEVELOPER? */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 arkansas-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              FREELANCE PARTNERSHIP
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Why Work With a Freelance WordPress Developer?
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              <p>
                Hiring a freelance WordPress developer can be a practical option when you need
                direct communication and a development approach centered on your project
                requirements.
              </p>
              <p>
                If you want to hire a freelance WordPress developer in Arkansas, I can discuss your
                project remotely and help determine the appropriate development scope. My services
                are delivered remotely from Dhaka, Bangladesh; I do not claim to maintain a physical
                office in Arkansas.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 arkansas-anim rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10">
            <h3 className="text-lg sm:text-xl font-extrabold mb-5">
              When evaluating a developer, consider more than the initial price. Look at:
            </h3>
            <ul className="space-y-3">
              {FREELANCE_EVAL_POINTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl px-4 py-3 bg-paper dark:bg-charcoal/60 border border-charcoal/8 dark:border-white/8 text-sm"
                >
                  <span className="text-volt-light dark:text-volt font-extrabold mt-0.5">✓</span>
                  <span className="text-charcoal/85 dark:text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. WORDPRESS WEBSITE DEVELOPMENT FOR ARKANSAS SMALL BUSINESSES */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim max-w-3xl mb-10">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              INDUSTRIES &amp; USE CASES
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              WordPress Website Development for Arkansas Small Businesses
            </h2>
            <p className="text-base leading-relaxed text-charcoal/75 dark:text-white/75">
              Different businesses need different website structures. A professional service
              company, local retailer, consultant, and online store should not necessarily use the
              same layout or functionality. Here are a few examples of how WordPress can support
              different business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {SMALL_BIZ_TYPES.map((item, idx) => (
              <CircleBox
                key={item.title}
                overlayClass="bg-volt/15"
                className="arkansas-anim rounded-2xl p-6 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
              >
                <div className="text-[11px] font-extrabold text-volt-light dark:text-volt mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-charcoal/70 dark:text-white/70">
                  {item.desc}
                </p>
              </CircleBox>
            ))}
          </div>

          <p className="arkansas-anim text-xs sm:text-sm text-charcoal/65 dark:text-white/60">
            The right website structure depends on the business&apos;s goals, customers, and
            day-to-day operations.
          </p>
        </div>
      </section>

      {/* 9. SELECTED WORDPRESS PROJECTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="arkansas-anim flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PROOF &amp; PORTFOLIO
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
                Selected WordPress Projects
              </h2>
              <p className="text-sm sm:text-base text-charcoal/70 dark:text-white/70 max-w-2xl">
                A portfolio can help you evaluate a developer&apos;s design approach, technical
                implementation, and experience with different website requirements.
              </p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-5 py-2.5 rounded-full border border-charcoal/20 dark:border-white/20 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View More WordPress Projects →
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_PROJECTS.map((proj) => (
              <CircleBox
                as="article"
                key={proj.name}
                overlayClass="bg-volt/15"
                onClick={() => navigate('works')}
                className="arkansas-anim group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 hover:border-volt-light dark:hover:border-volt hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-alt dark:bg-charcoal-ink">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                    {proj.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold mb-1.5 group-hover:text-volt-light dark:group-hover:text-volt transition-colors">
                        {proj.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/70 dark:text-white/70 leading-relaxed mb-2">
                        {proj.desc}
                      </p>
                      <p className="text-xs font-semibold text-volt-light dark:text-volt">
                        {proj.focus}
                      </p>
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-sm group-hover:bg-volt group-hover:text-charcoal-ink group-hover:border-volt transition-colors">
                      ↗
                    </span>
                  </div>
                </div>
              </CircleBox>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS (1520px Smooth Interactive Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="arkansas-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`arkansas-anim rounded-2xl border transition-colors ${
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

      {/* 11. LET'S DISCUSS YOUR WORDPRESS WEBSITE PROJECT (Full-Width Volt CTA, No Border Radius) */}
      <section className="w-full">
        <div className="arkansas-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            Let&apos;s Discuss Your WordPress Project.
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            Need a WordPress website developer for your Arkansas business? Share your goals and
            let&apos;s plan the right solution.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Request a WordPress Development Quote
            </CircleButton>
          </div>
          <div className="mt-5 text-xs sm:text-sm font-bold text-charcoal-ink/85">
            Email:{' '}
            <a
              href="mailto:mdtoufikhasan35@gmail.com"
              className="underline underline-offset-4 hover:opacity-75"
            >
              mdtoufikhasan35@gmail.com
            </a>{' '}
            · WhatsApp:{' '}
            <a
              href="https://wa.me/8801511548165"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-75"
            >
              +880 1511 548165
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
