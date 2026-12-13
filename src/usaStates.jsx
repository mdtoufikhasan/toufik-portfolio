import React, { useState } from 'react';
import { CircleButton, CircleBox } from './app.jsx';

export const ALL_US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming',
];

export const STATE_PAGES_DATA = {
  california: {
    slug: 'california',
    name: 'California',
    layout: 'saas',
    metaTitle: 'WordPress Developer Serving California | Md Toufik Hasan',
    metaDesc: 'Looking for a remote WordPress developer serving California businesses? Custom WordPress, Elementor Pro, WooCommerce, and Shopify development by Md Toufik Hasan.',
    eyebrow: 'REMOTE_US // CALIFORNIA',
    h1: 'Custom WordPress & Shopify Development for California Businesses',
    heroSub: 'High-velocity, conversion-focused websites built remotely for California startups, SaaS teams, and D2C e-commerce brands — engineered for 95+ Core Web Vitals speed.',
    introTitle: 'Built for Fast-Moving California Teams',
    introCopy: 'California businesses operate in one of the most competitive digital markets in the world. Working remotely from Bangladesh, I partner with founders, agencies, and growing brands across California to build clean, maintainable WordPress, Elementor Pro, WooCommerce, and Shopify websites without agency overhead.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress builds with modular Elementor Pro templates and clean ACF structures.' },
      { title: 'WooCommerce & Shopify D2C', desc: 'High-converting online stores with fast product filtering, custom Liquid/PHP sections, and frictionless checkout.' },
      { title: 'Website Speed Optimization', desc: 'Core Web Vitals tuning, asset optimization, and caching architecture for sub-second mobile loads.' },
      { title: 'Website Redesigns', desc: 'Transforming outdated, slow websites into modern, mobile-first conversion engines.' },
    ],
    solutions: ['SaaS & Tech Startups', 'D2C E-Commerce Brands', 'Consultants & Agencies', 'Healthcare & Wellness'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my California business?', a: 'Yes. I work remotely with US clients across Pacific Time (PST/PDT) overlap, providing clear milestone updates, staging previews, and direct communication via email and WhatsApp.' },
      { q: 'Do you build custom Elementor Pro and ACF websites?', a: 'Yes. I build clean, modular Elementor Pro and ACF Pro layouts so your team can update text, landing pages, and case studies without touching code.' },
      { q: 'Can you optimize an existing slow WordPress or Shopify site?', a: 'Yes. I audit bloated scripts, oversized media, and theme bottlenecks to improve Largest Contentful Paint (LCP) and mobile usability.' },
      { q: 'How do we start a project?', a: 'Submit your project details using the quote form below or email mdtoufikhasan35@gmail.com to schedule a free project discussion.' },
    ],
  },
  texas: {
    slug: 'texas',
    name: 'Texas',
    layout: 'bold-split',
    metaTitle: 'WordPress Developer Serving Texas | Md Toufik Hasan',
    metaDesc: 'Professional remote WordPress, WooCommerce, and Shopify website development for Texas businesses. Fast, SEO-ready websites built by Md Toufik Hasan.',
    eyebrow: 'REMOTE_US // TEXAS',
    h1: 'High-Converting WordPress Websites for Texas Businesses',
    heroSub: 'Reliable remote website development for Texas service companies, B2B firms, and growing e-commerce brands — built for lead generation and mobile speed.',
    introTitle: 'Practical Web Engineering for Texas Growth',
    introCopy: 'From logistics and home services to fast-growing retail brands, Texas businesses need websites that load fast, explain their value clearly, and turn visitors into phone calls and quote requests. I collaborate remotely with Texas business owners from initial planning through final launch.',
    services: [
      { title: 'Business Website Development', desc: 'Lead-focused WordPress websites with clear service pages, quote forms, and mobile click-to-call.' },
      { title: 'WordPress Redesign', desc: 'Modernizing legacy Texas company websites with clean UI, stronger hierarchy, and better mobile usability.' },
      { title: 'WooCommerce & Shopify', desc: 'Scalable e-commerce storefronts with organized catalogs, shipping rules, and secure checkout.' },
      { title: 'Technical SEO Foundations', desc: 'Clean heading structure, schema markup, fast page speed, and crawlable site architecture.' },
    ],
    solutions: ['Logistics & Auto Transport', 'Home & Field Services', 'B2B & Industrial Firms', 'Online Retail Stores'],
    faqs: [
      { q: 'How does remote collaboration work with Central Time (CST/CDT)?', a: 'I coordinate project milestones, Loom walkthroughs, and live check-ins around your schedule so you always have full visibility into progress.' },
      { q: 'Do you build lead-generation websites for service businesses?', a: 'Yes. I specialize in fast WordPress sites with multi-step quote forms, service area pages, and clear conversion paths.' },
      { q: 'Can you redesign my current WordPress site without losing SEO?', a: 'Yes. I preserve URL structures, set up proper redirects where needed, and improve technical SEO and page speed.' },
      { q: 'What platforms do you support besides WordPress?', a: 'Alongside WordPress and WooCommerce, I also build and customize Shopify, Wix, and Squarespace websites.' },
    ],
  },
  'new-york': {
    slug: 'new-york',
    name: 'New York',
    layout: 'editorial',
    metaTitle: 'WordPress Developer Serving New York | Md Toufik Hasan',
    metaDesc: 'Editorial WordPress, Shopify, and Squarespace website development for New York brands, studios, and professionals by remote developer Md Toufik Hasan.',
    eyebrow: 'REMOTE_US // NEW YORK',
    h1: 'Editorial WordPress & eCommerce Development for New York Brands',
    heroSub: 'Sharp typography, intentional layouts, and fast-loading WordPress, Shopify, and Squarespace websites crafted remotely for New York businesses and creative studios.',
    introTitle: 'Design Precision Meets Clean Code',
    introCopy: 'New York audiences expect clarity, speed, and refined visual presentation. Whether you are launching a luxury D2C storefront, a consulting practice, or a creative studio portfolio, I deliver bespoke remote web development tailored to your brand.',
    services: [
      { title: 'Bespoke WordPress Design', desc: 'Editorial layouts, custom post types, and Elementor Pro builds with zero visual clutter.' },
      { title: 'Luxury Shopify Storefronts', desc: 'Custom Liquid sections, lookbook galleries, and smooth mobile shopping experiences.' },
      { title: 'Squarespace & Wix Studio', desc: 'Refined brand websites with custom CSS styling and effortless content management.' },
      { title: 'Performance & SEO Tuning', desc: 'Clean semantic HTML, fast asset delivery, and structured data for search visibility.' },
    ],
    solutions: ['Fashion & Fragrance D2C', 'Consulting & Advisory Firms', 'Creative & Media Studios', 'Personal Brands'],
    faqs: [
      { q: 'Do you work remotely with New York agencies and brands?', a: 'Yes. I partner remotely with New York founders, marketing teams, and agencies on both new builds and ongoing site improvements.' },
      { q: 'Can you match a custom Figma or editorial design?', a: 'Yes. I translate Figma layouts into responsive, pixel-accurate WordPress, Shopify, or Squarespace websites.' },
      { q: 'Do you build Shopify stores for fashion and lifestyle brands?', a: 'Yes. My portfolio includes live D2C Shopify stores for luxury fragrance, streetwear, and modest fashion brands.' },
      { q: 'How can I request a quote?', a: 'Fill out the project brief form below or email mdtoufikhasan35@gmail.com with your goals and timeline.' },
    ],
  },
  florida: {
    slug: 'florida',
    name: 'Florida',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Developer Serving Florida | Md Toufik Hasan',
    metaDesc: 'Remote WordPress, Elementor Pro, WooCommerce, and Wix website development for Florida small businesses, clinics, and online stores by Md Toufik Hasan.',
    eyebrow: 'REMOTE_US // FLORIDA',
    h1: 'Modern WordPress & eCommerce Websites for Florida Businesses',
    heroSub: 'Clean, mobile-friendly WordPress, WooCommerce, and Wix websites built remotely for Florida healthcare, hospitality, real estate, and D2C brands.',
    introTitle: 'Mobile-First Websites Built to Convert',
    introCopy: 'Florida’s growing service and e-commerce businesses rely heavily on mobile visitors. I build fast, easy-to-navigate websites that make it effortless for customers to book appointments, request quotes, or complete purchases on any device.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Responsive service websites with appointment booking, contact forms, and clean admin editing.' },
      { title: 'WooCommerce & Shopify', desc: 'Complete online stores with product variations, local/national shipping, and express checkout.' },
      { title: 'Wix Website Design', desc: 'Modern Wix & Wix Studio sites with booking integrations and clean mobile layouts.' },
      { title: 'Speed & Redesigns', desc: 'Upgrading slow, outdated websites into fast, modern digital storefronts.' },
    ],
    solutions: ['Healthcare & Homecare', 'Real Estate & Property', 'Hospitality & Events', 'Small Businesses'],
    faqs: [
      { q: 'Can you build a healthcare or service booking website for my Florida business?', a: 'Yes. I have built WordPress websites for US healthcare and tax advisory firms with clear appointment and consultation flows.' },
      { q: 'Are your websites mobile-friendly?', a: 'Every website is designed mobile-first and tested across phones, tablets, and desktops before delivery.' },
      { q: 'Can you help redesign an old WordPress website?', a: 'Yes. I can refresh the design, improve page speed, and make the site easier for your team to manage.' },
      { q: 'What is included in your development process?', a: 'Project discussion, requirement analysis, design planning, development, testing/optimization, and final delivery.' },
    ],
  },
  illinois: {
    slug: 'illinois',
    name: 'Illinois',
    layout: 'urban-grid',
    metaTitle: 'WordPress Developer Serving Illinois | Md Toufik Hasan',
    metaDesc: 'Structured, high-performance WordPress, WooCommerce, and Business Website Development for Illinois companies by remote developer Md Toufik Hasan.',
    eyebrow: 'REMOTE_US // ILLINOIS',
    h1: 'Structured WordPress & Business Web Development for Illinois',
    heroSub: 'Reliable remote WordPress, WooCommerce, and corporate website engineering for Illinois businesses, B2B providers, and professional firms.',
    introTitle: 'Clean Architecture & Dependable Delivery',
    introCopy: 'Illinois businesses value reliability, clear communication, and measurable performance. I build structured WordPress and e-commerce websites with clean codebases, logical navigation, and SEO-friendly technical foundations.',
    services: [
      { title: 'Corporate & B2B WordPress', desc: 'Structured multi-page websites with custom post types, resource hubs, and lead capture.' },
      { title: 'WooCommerce Development', desc: 'Reliable e-commerce catalogs with clean filtering, tax/shipping setup, and fast checkout.' },
      { title: 'Shopify & Squarespace', desc: 'Tailored storefronts and professional service websites built for easy updates.' },
      { title: 'Speed & Technical SEO', desc: 'Clean HTML semantics, schema markup, and Core Web Vitals optimization.' },
    ],
    solutions: ['B2B & Manufacturing', 'Financial & Tax Firms', 'Logistics & Transport', 'Professional Services'],
    faqs: [
      { q: 'Do you work with B2B and professional service firms in Illinois?', a: 'Yes. I build structured WordPress websites for finance, consulting, logistics, and B2B companies.' },
      { q: 'How do you handle project communication remotely?', a: 'Through clear written milestones, staging links for review, and direct email or WhatsApp updates.' },
      { q: 'Can you integrate custom forms or CRM webhooks?', a: 'Yes. I configure reliable lead-capture forms, quote calculators, and email/CRM notifications.' },
      { q: 'Do you offer post-launch support?', a: 'Yes. I provide post-launch support to ensure everything runs smoothly after going live.' },
    ],
  },
};

const PROCESS_STEPS = [
  '1. Project Discussion',
  '2. Requirement Analysis',
  '3. Design Planning',
  '4. Website Development',
  '5. Testing & Optimization',
  '6. Final Delivery',
];

function StateInquiryForm({ stateName, preselected = 'WordPress Website Development' }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: preselected, details: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.details.trim()) return;
    setSending(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3ad3a682-8630-44ef-ad1b-a30defa74ed8',
          subject: `New ${stateName} Quote Request from ${form.name}`,
          from_name: 'TOUFIK Portfolio',
          replyto: form.email,
          state: stateName,
          name: form.name,
          email: form.email,
          company: form.company || 'N/A',
          service: form.service,
          details: form.details,
        }),
      });
    } catch (_) {}
    setSending(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-volt bg-white dark:bg-charcoal-card p-8">
        <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">
          ENQUIRY RECEIVED
        </div>
        <h3 className="text-2xl font-extrabold mb-2">Thank you, {form.name}.</h3>
        <p className="text-sm opacity-75 mb-5">
          Your {stateName} project inquiry has been logged. I will reply to <strong>{form.email}</strong> within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', service: preselected, details: '' }); }}
          className="rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-charcoal/15 dark:border-[#F3F6F4]/15 bg-white dark:bg-charcoal-card p-6 sm:p-8 space-y-5">
      <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase">
        GET A FREE QUOTE — {stateName.toUpperCase()}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          className="w-full bg-transparent border border-charcoal/20 dark:border-[#F3F6F4]/20 px-4 py-3 text-sm outline-none focus:border-volt-light dark:focus:border-volt"
        />
        <input
          type="email"
          required
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          className="w-full bg-transparent border border-charcoal/20 dark:border-[#F3F6F4]/20 px-4 py-3 text-sm outline-none focus:border-volt-light dark:focus:border-volt"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Business / Company Name (Optional)"
          value={form.company}
          onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
          className="w-full bg-transparent border border-charcoal/20 dark:border-[#F3F6F4]/20 px-4 py-3 text-sm outline-none focus:border-volt-light dark:focus:border-volt"
        />
        <select
          value={form.service}
          onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
          aria-label="Required Website Service"
          className="w-full bg-paper dark:bg-charcoal border border-charcoal/20 dark:border-[#F3F6F4]/20 px-4 py-3 text-sm outline-none focus:border-volt-light dark:focus:border-volt"
        >
          <option>WordPress Website Development</option>
          <option>Elementor Pro Website Design</option>
          <option>WooCommerce Development</option>
          <option>Shopify Website Development</option>
          <option>Wix / Squarespace Design</option>
          <option>WordPress Website Redesign</option>
          <option>Website Speed Optimization</option>
        </select>
      </div>
      <textarea
        rows="3"
        required
        placeholder="Tell me about your website goals..."
        value={form.details}
        onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))}
        className="w-full bg-transparent border border-charcoal/20 dark:border-[#F3F6F4]/20 px-4 py-3 text-sm outline-none focus:border-volt-light dark:focus:border-volt resize-none"
      />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <CircleButton
          type="submit"
          disabled={sending}
          className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
        >
          {sending ? 'SENDING...' : 'Get a Free Quote ↗'}
        </CircleButton>
        <a href="mailto:mdtoufikhasan35@gmail.com" className="text-xs font-bold tracking-[0.1em] text-volt-light dark:text-volt hover:underline">
          mdtoufikhasan35@gmail.com
        </a>
      </div>
    </form>
  );
}

export function UsaDirectoryPage({ navigateState, navigate }) {
  return (
    <main className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">
          USA REMOTE SERVICES // 50 STATES DIRECTORY
        </div>
        <h1 className="text-[clamp(2.2rem,6vw,4.75rem)] font-black leading-[0.95] tracking-[-0.04em] uppercase mb-6">
          REMOTE WORDPRESS DEVELOPER<br />
          FOR <span className="text-volt-light dark:text-volt">US BUSINESSES.</span>
        </h1>
        <p className="max-w-3xl text-base sm:text-lg leading-[1.7] opacity-80 mb-10">
          I am <strong>Md Toufik Hasan</strong>, an international remote website developer based in Bangladesh serving businesses across the United States. Explore state-specific service pages below or reach out directly for WordPress, Elementor Pro, WooCommerce, Shopify, Wix, and Squarespace development.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-14">
          {ALL_US_STATES.map((st) => {
            const slug = st.toLowerCase().replace(/\s+/g, '-');
            const isLive = Boolean(STATE_PAGES_DATA[slug]);
            return isLive ? (
              <CircleBox
                key={slug}
                as="a"
                href={`/wordpress-developer/${slug}`}
                onClick={(e) => { e.preventDefault(); navigateState(slug); }}
                overlayClass="bg-volt dark:bg-volt"
                className="group p-4 border border-volt-light/50 dark:border-volt/50 bg-white dark:bg-charcoal-card hover:border-volt"
              >
                <div className="flex items-center justify-between w-full group-hover:text-charcoal-ink transition-colors">
                  <span className="text-sm font-extrabold">{st}</span>
                  <span className="text-xs font-bold">↗</span>
                </div>
              </CircleBox>
            ) : (
              <div
                key={slug}
                className="p-4 border border-charcoal/12 dark:border-[#F3F6F4]/10 opacity-45 flex items-center justify-between"
              >
                <span className="text-sm font-semibold">{st}</span>
                <span className="text-[9px] font-bold uppercase tracking-wider">Soon</span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-charcoal/15 dark:border-[#F3F6F4]/10 pt-10 flex flex-wrap gap-4">
          <CircleButton
            type="button"
            onClick={() => navigate('works')}
            className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
          >
            View My Portfolio
          </CircleButton>
          <CircleButton
            type="button"
            onClick={() => navigate('contact')}
            className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
          >
            Contact Me
          </CircleButton>
        </div>
      </div>
    </main>
  );
}

export function UsStateLandingPage({ stateSlug, navigate, navigateState, projects = [] }) {
  const data = STATE_PAGES_DATA[stateSlug] || STATE_PAGES_DATA.california;
  const showcaseProjects = projects.slice(0, 3);
  const isRounded = data.layout === 'rounded-modern';
  const isEditorial = data.layout === 'editorial';
  const isBoldSplit = data.layout === 'bold-split';
  const isUrban = data.layout === 'urban-grid';

  return (
    <main className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[11px] font-bold tracking-[0.16em] uppercase opacity-60 mb-6 flex flex-wrap gap-2">
          <a href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="hover:underline">Home</a>
          <span>/</span>
          <a href="/wordpress-developer" onClick={(e) => { e.preventDefault(); navigate('usa-dir'); }} className="hover:underline">USA WordPress Developer</a>
          <span>/</span>
          <span className="text-volt-light dark:text-volt">{data.name}</span>
        </nav>

        {/* Distinct Hero Compositions per State Layout */}
        {isBoldSplit ? (
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-14 border-b border-charcoal/15 dark:border-[#F3F6F4]/10">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">{data.eyebrow}</div>
              <h1 className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-black leading-[0.95] tracking-[-0.04em] uppercase mb-5">{data.h1}</h1>
              <p className="text-base sm:text-lg opacity-80 leading-relaxed mb-7 max-w-2xl">{data.heroSub}</p>
              <div className="flex flex-wrap gap-4">
                <CircleButton as="a" href="#state-quote" className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] bg-volt text-charcoal-ink border border-volt">Get a Free Quote</CircleButton>
                <CircleButton type="button" onClick={() => navigate('works')} className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30">View My Portfolio</CircleButton>
              </div>
            </div>
            <CircleBox overlayClass="bg-volt/12" className="lg:col-span-5 bg-charcoal text-[#F3F6F4] p-8 border border-charcoal/20 dark:border-[#F3F6F4]/15">
              <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt uppercase mb-3">REMOTE COLLABORATION</div>
              <p className="text-sm opacity-80 leading-relaxed mb-4">
                International remote website development from Bangladesh for {data.name} businesses — direct communication, clean code, and transparent milestones.
              </p>
              <div className="text-xs font-bold tracking-[0.12em] uppercase opacity-65">WordPress · Elementor Pro · WooCommerce · Shopify</div>
            </CircleBox>
          </header>
        ) : isEditorial ? (
          <header className="pb-14 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-3">{data.eyebrow}</div>
              <p className="text-sm opacity-75 leading-relaxed">{data.heroSub}</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-light leading-[0.98] tracking-[-0.035em] uppercase mb-7">{data.h1}</h1>
              <div className="flex flex-wrap gap-4">
                <CircleButton as="a" href="#state-quote" className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]">Get a Free Quote</CircleButton>
                <CircleButton type="button" onClick={() => navigate('works')} className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30">View My Portfolio</CircleButton>
              </div>
            </div>
          </header>
        ) : (
          <header className={`pb-14 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 ${data.layout === 'saas' ? 'text-center max-w-4xl mx-auto' : ''}`}>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">{data.eyebrow}</div>
            <h1 className="text-[clamp(2.2rem,5.8vw,4.75rem)] font-black leading-[0.95] tracking-[-0.04em] uppercase mb-6">{data.h1}</h1>
            <p className={`text-base sm:text-lg opacity-80 leading-relaxed mb-8 ${data.layout === 'saas' ? 'mx-auto max-w-2xl' : 'max-w-3xl'}`}>{data.heroSub}</p>
            <div className={`flex flex-wrap gap-4 ${data.layout === 'saas' ? 'justify-center' : ''}`}>
              <CircleButton as="a" href="#state-quote" className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]">Get a Free Quote</CircleButton>
              <CircleButton type="button" onClick={() => navigate('works')} className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30">View My Portfolio</CircleButton>
            </div>
          </header>
        )}

        {/* Introduction */}
        <section className="py-12 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.02em]">{data.introTitle}</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-[1.75] opacity-80">{data.introCopy}</p>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 border-b border-charcoal/15 dark:border-[#F3F6F4]/10">
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase mb-8">Website Development Services for {data.name}</h2>
          <div className={`grid grid-cols-1 ${isUrban ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'} gap-6`}>
            {data.services.map((s, idx) => (
              <CircleBox
                key={s.title}
                overlayClass="bg-volt/15"
                className={`p-6 border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card hover:border-volt-light dark:hover:border-volt ${isRounded ? 'rounded-2xl' : ''}`}
              >
                <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt mb-2">0{idx + 1}</div>
                <h3 className="text-lg font-extrabold mb-2">{s.title}</h3>
                <p className="text-sm opacity-75 leading-relaxed">{s.desc}</p>
              </CircleBox>
            ))}
          </div>
        </section>

        {/* Business Solutions & Process */}
        <section className="py-12 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-extrabold uppercase mb-4">Business Website Solutions</h2>
            <p className="text-sm opacity-75 mb-5">Tailored remote website development for {data.name} organizations:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.solutions.map((sol) => (
                <CircleBox key={sol} overlayClass="bg-volt/15" className={`p-4 border border-charcoal/15 dark:border-[#F3F6F4]/12 text-sm font-bold hover:border-volt-light dark:hover:border-volt ${isRounded ? 'rounded-xl' : ''}`}>
                  • {sol}
                </CircleBox>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold uppercase mb-4">My Development Process</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROCESS_STEPS.map((step) => (
                <CircleBox key={step} overlayClass="bg-volt/15" className={`p-4 border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-paper-alt dark:bg-charcoal-alt text-sm font-semibold hover:border-volt-light dark:hover:border-volt ${isRounded ? 'rounded-xl' : ''}`}>
                  {step}
                </CircleBox>
              ))}
            </div>
          </div>
        </section>

        {/* Real Portfolio Showcase */}
        {showcaseProjects.length > 0 && (
          <section className="py-12 border-b border-charcoal/15 dark:border-[#F3F6F4]/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase">Selected Real Client Projects</h2>
              <button type="button" onClick={() => navigate('works')} className="text-xs font-bold uppercase tracking-[0.15em] text-volt-light dark:text-volt hover:underline">
                View Full Portfolio ↗
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {showcaseProjects.map((p) => (
                <CircleBox
                  key={p.title}
                  as="a"
                  href={p.url || '/works'}
                  target={p.url ? '_blank' : undefined}
                  rel={p.url ? 'noreferrer' : undefined}
                  overlayClass="bg-volt/15"
                  className={`group border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt hover:border-volt-light dark:hover:border-volt overflow-hidden ${isRounded ? 'rounded-2xl' : ''}`}
                >
                  {p.image && (
                    <div className="aspect-[16/10] overflow-hidden border-b border-charcoal/10 dark:border-[#F3F6F4]/10">
                      <img src={p.image} alt={`${p.title} — ${p.cat} Website`} loading="lazy" className="w-full h-full object-cover object-top" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="text-[10px] font-extrabold tracking-[0.18em] text-volt-light dark:text-volt uppercase mb-1">{p.cat}</div>
                    <h3 className="text-lg font-extrabold mb-1">{p.title}</h3>
                    <p className="text-xs opacity-70">{p.sub}</p>
                  </div>
                </CircleBox>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="py-12 border-b border-charcoal/15 dark:border-[#F3F6F4]/10">
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase mb-6">Frequently Asked Questions — {data.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.faqs.map((f) => (
              <CircleBox key={f.q} overlayClass="bg-volt/12" className={`p-6 border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card hover:border-volt-light dark:hover:border-volt ${isRounded ? 'rounded-xl' : ''}`}>
                <h3 className="text-base font-extrabold mb-2">{f.q}</h3>
                <p className="text-sm opacity-75 leading-relaxed">{f.a}</p>
              </CircleBox>
            ))}
          </div>
        </section>

        {/* Final CTA & Quote Form */}
        <section id="state-quote" className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-black leading-[0.98] uppercase mb-4">
              Let&apos;s Build a Professional Website for Your {data.name} Business.
            </h2>
            <p className="text-sm opacity-75 leading-relaxed mb-6">
              Work directly with an experienced remote website developer based in Bangladesh. Clear communication, clean code, and conversion-focused results.
            </p>
            <div className="flex flex-wrap gap-3">
              <CircleButton type="button" onClick={() => navigate('contact')} className="rounded-full py-3 px-7 text-xs font-bold uppercase tracking-[0.14em] border border-charcoal/30 dark:border-[#F3F6F4]/30">
                Contact Me
              </CircleButton>
              <CircleButton type="button" onClick={() => navigateState && navigate('usa-dir')} className="rounded-full py-3 px-7 text-xs font-bold uppercase tracking-[0.14em] border border-charcoal/30 dark:border-[#F3F6F4]/30">
                All US States
              </CircleButton>
            </div>
          </div>
          <div className="lg:col-span-7">
            <StateInquiryForm stateName={data.name} />
          </div>
        </section>
      </div>
    </main>
  );
}
