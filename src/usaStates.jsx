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
    metaTitle: 'WordPress Website Development in California | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your California business. Get custom websites, WooCommerce development, redesign, SEO, and performance optimization.',
    eyebrow: 'REMOTE_US // CALIFORNIA',
    h1: 'WordPress Website Development California',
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
    metaTitle: 'WordPress Website Development in Texas | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Texas business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // TEXAS',
    h1: 'WordPress Website Development Texas',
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
    metaTitle: 'WordPress Website Development in New York | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your New York business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // NEW YORK',
    h1: 'WordPress Website Development New York',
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
    metaTitle: 'WordPress Website Development in Florida | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Florida business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // FLORIDA',
    h1: 'WordPress Website Development Florida',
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
    metaTitle: 'WordPress Website Development in Illinois | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Illinois business. Get custom website design, WooCommerce development, redesign, maintenance, and optimization.',
    eyebrow: 'REMOTE_US // ILLINOIS',
    h1: 'WordPress Website Development Illinois',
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
  georgia: {
    slug: 'georgia',
    name: 'Georgia',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Georgia | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Georgia business. Get custom websites, WooCommerce development, website redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // GEORGIA',
    h1: 'WordPress Website Development Georgia',
    heroSub: 'Conversion-focused remote web development for Georgia logistics, hospitality, agencies, and D2C e-commerce brands.',
    introTitle: 'Scalable Web Solutions for Georgia',
    introCopy: 'Georgia businesses need fast, trustworthy websites that stand out in competitive regional and national markets. Working remotely from Bangladesh, I build clean WordPress and Shopify websites designed for lead generation and online sales.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, mobile-responsive WordPress builds with modular templates.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with smooth cart drawers and fast checkout.' },
      { title: 'Website Redesign', desc: 'Transforming outdated websites into clean, high-trust digital storefronts.' },
      { title: 'Speed Optimization', desc: 'Core Web Vitals tuning for fast mobile loading.' },
    ],
    solutions: ['Logistics & Supply Chain', 'Small Businesses', 'D2C Online Stores', 'Service Providers'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Georgia business?', a: 'Yes. I work remotely with Georgia businesses with overlapping Eastern Time (EST/EDT) communication.' },
      { q: 'Do you build both WordPress and Shopify websites?', a: 'Yes, I build custom WordPress, WooCommerce, Shopify, Wix, and Squarespace websites.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize slow or outdated sites while keeping your SEO structure intact.' },
      { q: 'How do I get a quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  washington: {
    slug: 'washington',
    name: 'Washington',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Washington | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Washington business. Get custom websites, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // WASHINGTON',
    h1: 'WordPress Website Development Washington',
    heroSub: 'Clean, performance-first WordPress and Shopify websites built remotely for Washington startups, SaaS teams, and service providers.',
    introTitle: 'Performance-Driven Web Development',
    introCopy: 'Washington companies expect crisp UI, clean code, and fast load times. I build lightweight WordPress, Elementor Pro, and Shopify websites that are easy for your team to manage and scale.',
    services: [
      { title: 'Custom WordPress Builds', desc: 'Clean, maintainable WordPress themes and ACF Pro architectures.' },
      { title: 'Shopify & WooCommerce', desc: 'Modern e-commerce stores engineered for mobile conversion.' },
      { title: 'Wix Studio & Squarespace', desc: 'Sleek brand sites with custom CSS and responsive polish.' },
      { title: 'Core Web Vitals Speed', desc: 'Eliminating render-blocking bloat for sub-second page loads.' },
    ],
    solutions: ['Tech & SaaS Startups', 'Consultants & Agencies', 'E-Commerce Brands', 'Professional Services'],
    faqs: [
      { q: 'Do you work with Washington startups remotely?', a: 'Yes. I collaborate remotely with startups and established businesses across Washington.' },
      { q: 'Do you use Elementor Pro and ACF?', a: 'Yes, I build clean modular Elementor Pro and ACF Pro sites for easy content updates.' },
      { q: 'Can you optimize my existing site speed?', a: 'Yes, I audit and fix slow scripts, images, and caching bottlenecks.' },
      { q: 'What is your typical timeline?', a: 'Most business websites are completed within 7 to 14 days depending on scope.' },
    ],
  },
  massachusetts: {
    slug: 'massachusetts',
    name: 'Massachusetts',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Massachusetts | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Massachusetts business. Get custom websites, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MASSACHUSETTS',
    h1: 'WordPress Website Development Massachusetts',
    heroSub: 'High-trust, accessible WordPress and e-commerce websites built remotely for Massachusetts healthcare, education, consulting, and tech firms.',
    introTitle: 'Structured Web Engineering',
    introCopy: 'Organizations across Massachusetts need clear information architecture, fast performance, and dependable security. I build clean WordPress and Shopify websites tailored to your exact business goals.',
    services: [
      { title: 'WordPress Architecture', desc: 'Structured multi-page websites with custom post types and clean navigation.' },
      { title: 'Elementor Pro Design', desc: 'Responsive, accessible layouts built for clarity and conversion.' },
      { title: 'WooCommerce & Shopify', desc: 'Secure online stores with clean product filtering and checkout.' },
      { title: 'Technical SEO', desc: 'Semantic HTML, schema markup, and fast mobile performance.' },
    ],
    solutions: ['Healthcare & Clinics', 'Education & EdTech', 'Consulting Firms', 'B2B Startups'],
    faqs: [
      { q: 'Can you build accessible, high-trust WordPress sites?', a: 'Yes. I focus on clean semantic HTML, readable contrast, and fast mobile performance.' },
      { q: 'Do you work remotely with Massachusetts clients?', a: 'Yes, with clear milestone tracking and Eastern Time communication overlap.' },
      { q: 'Do you offer WooCommerce development?', a: 'Yes, including custom product catalogs, shipping rules, and payment gateways.' },
      { q: 'How do we get started?', a: 'Send your project details via the form below for a free quote.' },
    ],
  },
  'north-carolina': {
    slug: 'north-carolina',
    name: 'North Carolina',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in North Carolina | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your North Carolina business. Get custom websites, WooCommerce development, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // NORTH CAROLINA',
    h1: 'WordPress Website Development North Carolina',
    heroSub: 'Modern, mobile-friendly WordPress and Shopify websites built remotely for North Carolina small businesses, clinics, and online brands.',
    introTitle: 'Built for Growing North Carolina Businesses',
    introCopy: 'Whether you run a local service business or a growing online store in North Carolina, I build fast, easy-to-manage websites that help you generate consistent leads and sales.',
    services: [
      { title: 'WordPress Development', desc: 'Responsive business websites with clean Elementor Pro layouts.' },
      { title: 'WooCommerce & Shopify', desc: 'Complete e-commerce storefronts built for mobile shoppers.' },
      { title: 'Wix & Squarespace', desc: 'Clean, modern websites for service providers and personal brands.' },
      { title: 'Speed & SEO', desc: 'Fast load times and clean on-page technical SEO foundations.' },
    ],
    solutions: ['Small Businesses', 'Healthcare & Wellness', 'Online Retail', 'Real Estate'],
    faqs: [
      { q: 'Can I hire you remotely for a North Carolina business website?', a: 'Yes, I work remotely with US businesses and provide transparent milestone updates.' },
      { q: 'Will I be able to edit the website myself?', a: 'Yes, I build clean WordPress, Shopify, Wix, and Squarespace sites that are easy to update.' },
      { q: 'Do you handle website redesigns?', a: 'Yes, I can modernize your existing site for better mobile UX and speed.' },
      { q: 'How long does a typical project take?', a: 'Usually 7 to 14 days depending on page count and features.' },
    ],
  },
  virginia: {
    slug: 'virginia',
    name: 'Virginia',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Virginia | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Virginia business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // VIRGINIA',
    h1: 'WordPress Website Development Virginia',
    heroSub: 'Reliable remote WordPress, WooCommerce, and corporate website development for Virginia B2B firms, consultants, and service providers.',
    introTitle: 'Dependable Remote Web Development',
    introCopy: 'Virginia businesses need credible, fast-loading websites that communicate expertise clearly. I deliver clean WordPress and e-commerce builds with strong technical SEO foundations.',
    services: [
      { title: 'Corporate WordPress', desc: 'Structured business websites with clear service pages and lead forms.' },
      { title: 'Elementor Pro & ACF', desc: 'Modular templates for effortless team content management.' },
      { title: 'WooCommerce & Shopify', desc: 'Scalable online stores with secure checkout flows.' },
      { title: 'Speed Optimization', desc: 'Core Web Vitals tuning for desktop and mobile.' },
    ],
    solutions: ['Consulting & Advisory', 'B2B Service Firms', 'Healthcare Providers', 'E-Commerce Stores'],
    faqs: [
      { q: 'Do you work remotely with Virginia businesses?', a: 'Yes, I collaborate remotely with clients across Virginia with Eastern Time overlap.' },
      { q: 'Can you build a custom quote or booking form?', a: 'Yes, I build reliable multi-step quote and appointment forms.' },
      { q: 'Do you offer WordPress maintenance and speed tuning?', a: 'Yes, I optimize existing WordPress sites for faster Core Web Vitals.' },
      { q: 'How can I request a quote?', a: 'Fill out the form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  pennsylvania: {
    slug: 'pennsylvania',
    name: 'Pennsylvania',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Pennsylvania | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Pennsylvania business. Get custom website design, WooCommerce development, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // PENNSYLVANIA',
    h1: 'WordPress Website Development Pennsylvania',
    heroSub: 'Modernizing Pennsylvania business websites with clean WordPress, WooCommerce, and Shopify engineering built for speed and leads.',
    introTitle: 'Modernizing Business Websites',
    introCopy: 'From established service companies to growing online retailers in Pennsylvania, I help businesses replace outdated websites with fast, mobile-ready platforms.',
    services: [
      { title: 'WordPress Redesign', desc: 'Upgrading legacy websites into modern, conversion-focused platforms.' },
      { title: 'Custom WordPress', desc: 'Clean Elementor Pro and ACF Pro builds tailored to your brand.' },
      { title: 'WooCommerce & Shopify', desc: 'Full-featured online stores with smooth checkout.' },
      { title: 'Technical SEO', desc: 'Clean URLs, schema markup, and fast page speed.' },
    ],
    solutions: ['Manufacturing & B2B', 'Local Service Businesses', 'Healthcare & Finance', 'Online Stores'],
    faqs: [
      { q: 'Can you redesign an old Pennsylvania company website?', a: 'Yes, I specialize in modernizing outdated WordPress sites without losing SEO.' },
      { q: 'Do you build WooCommerce stores?', a: 'Yes, including product catalogs, shipping, and payment setup.' },
      { q: 'How do we communicate during the project?', a: 'Via email, WhatsApp, and staging preview links.' },
      { q: 'What is your starting timeline?', a: 'I am available to start immediately on new projects.' },
    ],
  },
  ohio: {
    slug: 'ohio',
    name: 'Ohio',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Ohio | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Ohio business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // OHIO',
    h1: 'WordPress Website Development Ohio',
    heroSub: 'Practical, high-converting WordPress, WooCommerce, and Shopify websites built remotely for Ohio companies and e-commerce brands.',
    introTitle: 'Built for Reliability & Growth',
    introCopy: 'Ohio businesses need straightforward, fast websites that generate enquiries and support daily operations. I build clean WordPress and e-commerce platforms with zero unnecessary bloat.',
    services: [
      { title: 'Business WordPress', desc: 'Clean, responsive websites built to convert visitors into leads.' },
      { title: 'WooCommerce Stores', desc: 'Organized product catalogs and fast mobile checkout.' },
      { title: 'Shopify & Wix', desc: 'Custom storefronts and small business websites.' },
      { title: 'Speed & SEO', desc: 'Technical SEO foundations and Core Web Vitals optimization.' },
    ],
    solutions: ['B2B & Industrial', 'Small Businesses', 'E-Commerce Brands', 'Service Providers'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Ohio business?', a: 'Yes, I work remotely with Ohio businesses from initial brief to launch.' },
      { q: 'Do you optimize websites for mobile?', a: 'Yes, every site is mobile-first and tested across devices.' },
      { q: 'Do you support WooCommerce and Shopify?', a: 'Yes, I build and optimize both WooCommerce and Shopify stores.' },
      { q: 'How do I request a quote?', a: 'Use the quote form below to share your project goals.' },
    ],
  },
  michigan: {
    slug: 'michigan',
    name: 'Michigan',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Michigan | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Michigan business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MICHIGAN',
    h1: 'WordPress Website Development Michigan',
    heroSub: 'Clean, structured WordPress, WooCommerce, and Shopify websites built remotely for Michigan automotive, manufacturing, and service businesses.',
    introTitle: 'Engineered for Speed & Clarity',
    introCopy: 'Michigan businesses need dependable websites that represent their brand professionally and load fast on every device. I deliver clean WordPress and e-commerce solutions remotely.',
    services: [
      { title: 'WordPress Development', desc: 'Custom themes, Elementor Pro, and ACF Pro structures.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting e-commerce stores and B2B catalogs.' },
      { title: 'Website Redesign', desc: 'Modernizing outdated sites for better UX and speed.' },
      { title: 'Speed Optimization', desc: 'Core Web Vitals and asset optimization.' },
    ],
    solutions: ['Automotive & Logistics', 'Manufacturing & B2B', 'Small Businesses', 'Online Retail'],
    faqs: [
      { q: 'Do you build B2B and catalog websites for Michigan companies?', a: 'Yes, I build structured WordPress and WooCommerce catalog sites.' },
      { q: 'Can you redesign my existing WordPress site?', a: 'Yes, I can upgrade your design, speed, and mobile usability.' },
      { q: 'How does remote collaboration work?', a: 'Clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'How do I get started?', a: 'Submit your project details in the form below.' },
    ],
  },
  arizona: {
    slug: 'arizona',
    name: 'Arizona',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Developer in Arizona | Web Design & WooCommerce',
    metaDesc: 'Looking for a WordPress developer in Arizona? Get professional website design, custom WordPress development, WooCommerce and speed optimization. Discuss your project.',
    eyebrow: 'REMOTE_US // ARIZONA',
    h1: 'WordPress Website Development Arizona',
    heroSub: 'Bold, conversion-focused WordPress, Shopify, and Wix websites built remotely for Arizona real estate, home services, and D2C brands.',
    introTitle: 'Designed to Stand Out & Convert',
    introCopy: 'Arizona’s fast-growing business market demands modern, mobile-ready websites. I partner remotely with Arizona founders and service providers to build fast, high-converting web platforms.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Clean, responsive websites built for lead generation.' },
      { title: 'Shopify & WooCommerce', desc: 'Custom online stores with fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with easy self-editing.' },
      { title: 'Speed & SEO', desc: 'Technical SEO and Core Web Vitals optimization.' },
    ],
    solutions: ['Home & Solar Services', 'Real Estate', 'D2C E-Commerce', 'Small Businesses'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Arizona business?', a: 'Yes, I work remotely with Arizona businesses with clear milestone updates.' },
      { q: 'Do you build lead-generation websites?', a: 'Yes, including quote forms, service pages, and mobile click-to-call.' },
      { q: 'Do you also build Shopify stores?', a: 'Yes, I build custom Shopify D2C storefronts.' },
      { q: 'How can I get a free quote?', a: 'Fill out the quote form below with your project details.' },
    ],
  },
  colorado: {
    slug: 'colorado',
    name: 'Colorado',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Colorado | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Colorado business. Hire a freelance developer for WooCommerce, website redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // COLORADO',
    h1: 'WordPress Website Development Colorado',
    heroSub: 'Lightweight, fast-loading WordPress, Shopify, and Squarespace websites built remotely for Colorado startups, outdoor brands, and service firms.',
    introTitle: 'Modern Web Design Without the Bloat',
    introCopy: 'Colorado businesses value clean design, speed, and authenticity. I build maintainable WordPress and e-commerce websites remotely from Bangladesh for Colorado teams.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Modular, easy-to-update WordPress websites.' },
      { title: 'Shopify D2C Stores', desc: 'Custom Liquid storefronts built for lifestyle and outdoor brands.' },
      { title: 'Squarespace & Wix', desc: 'Clean editorial websites for studios and consultants.' },
      { title: 'Speed Optimization', desc: 'Sub-second mobile load times and Core Web Vitals tuning.' },
    ],
    solutions: ['Outdoor & Lifestyle D2C', 'Tech Startups', 'Consultants & Agencies', 'Local Services'],
    faqs: [
      { q: 'Do you work remotely with Colorado businesses?', a: 'Yes, I collaborate remotely with clients across Colorado.' },
      { q: 'Can you build a custom Shopify or WooCommerce store?', a: 'Yes, I build high-converting stores on both platforms.' },
      { q: 'Do you include technical SEO?', a: 'Yes, clean headings, schema markup, and fast page speed are built in.' },
      { q: 'How do I start?', a: 'Use the quote form below to share your project goals.' },
    ],
  },
  'alabama': {
    slug: 'alabama',
    name: 'Alabama',
    layout: 'editorial',
    metaTitle: 'WordPress Developer in Alabama | Web Design & WooCommerce',
    metaDesc: 'Remote WordPress developer for Alabama businesses: website design, custom themes, WooCommerce and speed optimization. Discuss your project.',
    eyebrow: 'REMOTE_US // ALABAMA',
    h1: 'WordPress Website Developer Alabama',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Alabama businesses.',
    introTitle: 'Remote Web Engineering for Alabama',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Alabama to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['SaaS, manufacturing, healthcare, and local service providers across Alabama.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Alabama business?', a: 'Yes. I collaborate remotely with Alabama businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'alaska': {
    slug: 'alaska',
    name: 'Alaska',
    layout: 'bold-split',
    metaTitle: 'WordPress Developer in Alaska | Web Design & WooCommerce',
    metaDesc: 'Remote WordPress developer for Alaska businesses. Get professional website design, custom WordPress development, WooCommerce and speed optimization. Discuss your project.',
    eyebrow: 'REMOTE_US // ALASKA',
    h1: 'WordPress Website Developer Alaska',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Alaska businesses.',
    introTitle: 'Remote Web Engineering for Alaska',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Alaska to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Tourism, outdoor gear, logistics, and regional service businesses in Alaska.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Alaska business?', a: 'Yes. I collaborate remotely with Alaska businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'arkansas': {
    slug: 'arkansas',
    name: 'Arkansas',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development Arkansas | Custom WordPress Solutions',
    metaDesc: 'Need WordPress website development in Arkansas? Get custom website design, WooCommerce development, speed optimization, maintenance, migration, and repair services.',
    eyebrow: 'REMOTE_US // ARKANSAS',
    h1: 'WordPress Website Development Arkansas',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Arkansas businesses.',
    introTitle: 'Remote Web Engineering for Arkansas',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Arkansas to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Retail, agriculture, small businesses, and growing e-commerce brands in Arkansas.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Arkansas business?', a: 'Yes. I collaborate remotely with Arkansas businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'connecticut': {
    slug: 'connecticut',
    name: 'Connecticut',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Connecticut | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Connecticut business. Get custom website design, WooCommerce development, SEO, maintenance, and technical support.',
    eyebrow: 'REMOTE_US // CONNECTICUT',
    h1: 'WordPress Website Development Connecticut',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Connecticut businesses.',
    introTitle: 'Remote Web Engineering for Connecticut',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Connecticut to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Finance, consulting firms, healthcare, and B2B providers in Connecticut.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Connecticut business?', a: 'Yes. I collaborate remotely with Connecticut businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'delaware': {
    slug: 'delaware',
    name: 'Delaware',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Delaware | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Delaware business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // DELAWARE',
    h1: 'WordPress Website Development Delaware',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Delaware businesses.',
    introTitle: 'Remote Web Engineering for Delaware',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Delaware to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Startups, corporate entities, SaaS teams, and online stores in Delaware.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Delaware business?', a: 'Yes. I collaborate remotely with Delaware businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'hawaii': {
    slug: 'hawaii',
    name: 'Hawaii',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in Hawaii | TOUFIK',
    metaDesc: 'Custom WordPress website development for Hawaii businesses. Hire a freelance developer for WooCommerce, booking websites, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // HAWAII',
    h1: 'WordPress Website Development Hawaii',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Hawaii businesses.',
    introTitle: 'Remote Web Engineering for Hawaii',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Hawaii to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Hospitality, tourism, wellness brands, and local D2C stores in Hawaii.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Hawaii business?', a: 'Yes. I collaborate remotely with Hawaii businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'idaho': {
    slug: 'idaho',
    name: 'Idaho',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Idaho | TOUFIK',
    metaDesc: 'Get professional WordPress website development for your Idaho business. Hire a freelance developer for WooCommerce, custom design, redesign, and maintenance.',
    eyebrow: 'REMOTE_US // IDAHO',
    h1: 'WordPress Website Development Idaho',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Idaho businesses.',
    introTitle: 'Remote Web Engineering for Idaho',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Idaho to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Tech startups, outdoor brands, real estate, and small businesses in Idaho.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Idaho business?', a: 'Yes. I collaborate remotely with Idaho businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'indiana': {
    slug: 'indiana',
    name: 'Indiana',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Indiana | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Indiana business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // INDIANA',
    h1: 'WordPress Website Development Indiana',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Indiana businesses.',
    introTitle: 'Remote Web Engineering for Indiana',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Indiana to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Manufacturing, logistics, B2B services, and retail stores in Indiana.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Indiana business?', a: 'Yes. I collaborate remotely with Indiana businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'iowa': {
    slug: 'iowa',
    name: 'Iowa',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Iowa | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Iowa business. Hire a freelance developer for WooCommerce, website redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // IOWA',
    h1: 'WordPress Website Development Iowa',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Iowa businesses.',
    introTitle: 'Remote Web Engineering for Iowa',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Iowa to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Agri-tech, finance, small businesses, and regional e-commerce in Iowa.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Iowa business?', a: 'Yes. I collaborate remotely with Iowa businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'kansas': {
    slug: 'kansas',
    name: 'Kansas',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Kansas | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Kansas business. Get custom website design, WooCommerce development, speed optimization, and ongoing support.',
    eyebrow: 'REMOTE_US // KANSAS',
    h1: 'WordPress Website Development Kansas',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Kansas businesses.',
    introTitle: 'Remote Web Engineering for Kansas',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Kansas to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Service businesses, B2B companies, and online retailers in Kansas.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Kansas business?', a: 'Yes. I collaborate remotely with Kansas businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'kentucky': {
    slug: 'kentucky',
    name: 'Kentucky',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Kentucky | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Kentucky business. Hire a freelance developer for WooCommerce, redesign, speed optimization, and maintenance.',
    eyebrow: 'REMOTE_US // KENTUCKY',
    h1: 'WordPress Website Development Kentucky',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Kentucky businesses.',
    introTitle: 'Remote Web Engineering for Kentucky',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Kentucky to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Hospitality, logistics, small businesses, and D2C brands in Kentucky.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Kentucky business?', a: 'Yes. I collaborate remotely with Kentucky businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'louisiana': {
    slug: 'louisiana',
    name: 'Louisiana',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in Louisiana | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Louisiana business. Get custom website design, WooCommerce development, redesign, maintenance, and optimization.',
    eyebrow: 'REMOTE_US // LOUISIANA',
    h1: 'WordPress Website Development Louisiana',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Louisiana businesses.',
    introTitle: 'Remote Web Engineering for Louisiana',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Louisiana to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Hospitality, food & beverage D2C, events, and service firms in Louisiana.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Louisiana business?', a: 'Yes. I collaborate remotely with Louisiana businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'maine': {
    slug: 'maine',
    name: 'Maine',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Maine | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Maine business. Hire a freelance developer for WooCommerce, website redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MAINE',
    h1: 'WordPress Website Development Maine',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Maine businesses.',
    introTitle: 'Remote Web Engineering for Maine',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Maine to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Boutique shops, hospitality, studios, and local businesses in Maine.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Maine business?', a: 'Yes. I collaborate remotely with Maine businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'maryland': {
    slug: 'maryland',
    name: 'Maryland',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Maryland | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Maryland business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MARYLAND',
    h1: 'WordPress Website Development Maryland',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Maryland businesses.',
    introTitle: 'Remote Web Engineering for Maryland',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Maryland to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Healthcare, consulting, B2B agencies, and federal contractors in Maryland.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Maryland business?', a: 'Yes. I collaborate remotely with Maryland businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'minnesota': {
    slug: 'minnesota',
    name: 'Minnesota',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Minnesota | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Minnesota business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MINNESOTA',
    h1: 'WordPress Website Development Minnesota',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Minnesota businesses.',
    introTitle: 'Remote Web Engineering for Minnesota',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Minnesota to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Retail brands, healthcare, SaaS, and professional services in Minnesota.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Minnesota business?', a: 'Yes. I collaborate remotely with Minnesota businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'mississippi': {
    slug: 'mississippi',
    name: 'Mississippi',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in Mississippi | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Mississippi business. Hire a freelance developer for WooCommerce, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MISSISSIPPI',
    h1: 'WordPress Website Development Mississippi',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Mississippi businesses.',
    introTitle: 'Remote Web Engineering for Mississippi',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Mississippi to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Small businesses, local services, and growing online stores in Mississippi.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Mississippi business?', a: 'Yes. I collaborate remotely with Mississippi businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'missouri': {
    slug: 'missouri',
    name: 'Missouri',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Missouri | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Missouri business. Get custom website design, WooCommerce development, redesign, maintenance, and optimization.',
    eyebrow: 'REMOTE_US // MISSOURI',
    h1: 'WordPress Website Development Missouri',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Missouri businesses.',
    introTitle: 'Remote Web Engineering for Missouri',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Missouri to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Logistics, B2B firms, agencies, and e-commerce brands in Missouri.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Missouri business?', a: 'Yes. I collaborate remotely with Missouri businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'montana': {
    slug: 'montana',
    name: 'Montana',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Montana | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Montana business. Hire a freelance developer for WooCommerce, website redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // MONTANA',
    h1: 'WordPress Website Development Montana',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Montana businesses.',
    introTitle: 'Remote Web Engineering for Montana',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Montana to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Outdoor brands, hospitality, real estate, and local businesses in Montana.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Montana business?', a: 'Yes. I collaborate remotely with Montana businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'nebraska': {
    slug: 'nebraska',
    name: 'Nebraska',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Nebraska | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Nebraska business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // NEBRASKA',
    h1: 'WordPress Website Development Nebraska',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Nebraska businesses.',
    introTitle: 'Remote Web Engineering for Nebraska',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Nebraska to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Finance, agriculture, B2B services, and online stores in Nebraska.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Nebraska business?', a: 'Yes. I collaborate remotely with Nebraska businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'nevada': {
    slug: 'nevada',
    name: 'Nevada',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Nevada | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Nevada business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // NEVADA',
    h1: 'WordPress Website Development Nevada',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Nevada businesses.',
    introTitle: 'Remote Web Engineering for Nevada',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Nevada to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Hospitality, events, real estate, and D2C brands in Nevada.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Nevada business?', a: 'Yes. I collaborate remotely with Nevada businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'new-hampshire': {
    slug: 'new-hampshire',
    name: 'New Hampshire',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in New Hampshire | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your New Hampshire business. Hire a freelance developer for WooCommerce, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // NEW HAMPSHIRE',
    h1: 'WordPress Website Development New Hampshire',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for New Hampshire businesses.',
    introTitle: 'Remote Web Engineering for New Hampshire',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across New Hampshire to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Tech startups, consultants, and boutique e-commerce in New Hampshire.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my New Hampshire business?', a: 'Yes. I collaborate remotely with New Hampshire businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'new-jersey': {
    slug: 'new-jersey',
    name: 'New Jersey',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in New Jersey | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your New Jersey business. Get custom websites, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // NEW JERSEY',
    h1: 'WordPress Website Development New Jersey',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for New Jersey businesses.',
    introTitle: 'Remote Web Engineering for New Jersey',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across New Jersey to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Logistics, healthcare, B2B firms, and D2C retail in New Jersey.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my New Jersey business?', a: 'Yes. I collaborate remotely with New Jersey businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'new-mexico': {
    slug: 'new-mexico',
    name: 'New Mexico',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in New Mexico | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your New Mexico business. Hire a freelance developer for WooCommerce, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // NEW MEXICO',
    h1: 'WordPress Website Development New Mexico',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for New Mexico businesses.',
    introTitle: 'Remote Web Engineering for New Mexico',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across New Mexico to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Studios, hospitality, tourism, and small businesses in New Mexico.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my New Mexico business?', a: 'Yes. I collaborate remotely with New Mexico businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'north-dakota': {
    slug: 'north-dakota',
    name: 'North Dakota',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in North Dakota | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your North Dakota business. Get custom websites, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // NORTH DAKOTA',
    h1: 'WordPress Website Development North Dakota',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for North Dakota businesses.',
    introTitle: 'Remote Web Engineering for North Dakota',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across North Dakota to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Energy, agriculture, B2B providers, and local businesses in North Dakota.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my North Dakota business?', a: 'Yes. I collaborate remotely with North Dakota businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'oklahoma': {
    slug: 'oklahoma',
    name: 'Oklahoma',
    layout: 'bold-split',
    metaTitle: 'WordPress Website Development in Oklahoma | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Oklahoma business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // OKLAHOMA',
    h1: 'WordPress Website Development Oklahoma',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Oklahoma businesses.',
    introTitle: 'Remote Web Engineering for Oklahoma',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Oklahoma to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Service companies, energy, retail, and B2B firms in Oklahoma.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Oklahoma business?', a: 'Yes. I collaborate remotely with Oklahoma businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'oregon': {
    slug: 'oregon',
    name: 'Oregon',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Oregon | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Oregon business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // OREGON',
    h1: 'WordPress Website Development Oregon',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Oregon businesses.',
    introTitle: 'Remote Web Engineering for Oregon',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Oregon to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Sustainable D2C brands, tech startups, and creative studios in Oregon.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Oregon business?', a: 'Yes. I collaborate remotely with Oregon businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'rhode-island': {
    slug: 'rhode-island',
    name: 'Rhode Island',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Rhode Island | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Rhode Island business. Get custom website design, WooCommerce development, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // RHODE ISLAND',
    h1: 'WordPress Website Development Rhode Island',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Rhode Island businesses.',
    introTitle: 'Remote Web Engineering for Rhode Island',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Rhode Island to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Design studios, hospitality, coastal retail, and consultants in Rhode Island.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Rhode Island business?', a: 'Yes. I collaborate remotely with Rhode Island businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'south-carolina': {
    slug: 'south-carolina',
    name: 'South Carolina',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in South Carolina | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your South Carolina business. Get custom websites, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // SOUTH CAROLINA',
    h1: 'WordPress Website Development South Carolina',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for South Carolina businesses.',
    introTitle: 'Remote Web Engineering for South Carolina',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across South Carolina to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Real estate, hospitality, healthcare, and growing D2C brands in South Carolina.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my South Carolina business?', a: 'Yes. I collaborate remotely with South Carolina businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'south-dakota': {
    slug: 'south-dakota',
    name: 'South Dakota',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in South Dakota | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your South Dakota business. Get custom websites, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // SOUTH DAKOTA',
    h1: 'WordPress Website Development South Dakota',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for South Dakota businesses.',
    introTitle: 'Remote Web Engineering for South Dakota',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across South Dakota to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Tourism, finance, small businesses, and regional services in South Dakota.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my South Dakota business?', a: 'Yes. I collaborate remotely with South Dakota businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'tennessee': {
    slug: 'tennessee',
    name: 'Tennessee',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in Tennessee | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Tennessee business. Get custom website design, WooCommerce development, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // TENNESSEE',
    h1: 'WordPress Website Development Tennessee',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Tennessee businesses.',
    introTitle: 'Remote Web Engineering for Tennessee',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Tennessee to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Music & media, healthcare, hospitality, and D2C brands in Tennessee.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Tennessee business?', a: 'Yes. I collaborate remotely with Tennessee businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'utah': {
    slug: 'utah',
    name: 'Utah',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Utah | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Utah business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // UTAH',
    h1: 'WordPress Website Development Utah',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Utah businesses.',
    introTitle: 'Remote Web Engineering for Utah',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Utah to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Tech startups, outdoor D2C, and fast-growing agencies in Utah.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Utah business?', a: 'Yes. I collaborate remotely with Utah businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'vermont': {
    slug: 'vermont',
    name: 'Vermont',
    layout: 'rounded-modern',
    metaTitle: 'WordPress Website Development in Vermont | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your Vermont business. Hire a freelance developer for WooCommerce, website redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // VERMONT',
    h1: 'WordPress Website Development Vermont',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Vermont businesses.',
    introTitle: 'Remote Web Engineering for Vermont',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Vermont to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Artisan D2C, hospitality, studios, and local businesses in Vermont.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Vermont business?', a: 'Yes. I collaborate remotely with Vermont businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'west-virginia': {
    slug: 'west-virginia',
    name: 'West Virginia',
    layout: 'editorial',
    metaTitle: 'WordPress Website Development in West Virginia | TOUFIK',
    metaDesc: 'Get custom WordPress website development for your West Virginia business. Hire a freelance developer for WooCommerce, redesign, optimization, and support.',
    eyebrow: 'REMOTE_US // WEST VIRGINIA',
    h1: 'WordPress Website Development West Virginia',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for West Virginia businesses.',
    introTitle: 'Remote Web Engineering for West Virginia',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across West Virginia to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Healthcare, tourism, local services, and small businesses in West Virginia.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my West Virginia business?', a: 'Yes. I collaborate remotely with West Virginia businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'wisconsin': {
    slug: 'wisconsin',
    name: 'Wisconsin',
    layout: 'urban-grid',
    metaTitle: 'WordPress Website Development in Wisconsin | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Wisconsin business. Get custom website design, WooCommerce development, redesign, optimization, and maintenance.',
    eyebrow: 'REMOTE_US // WISCONSIN',
    h1: 'WordPress Website Development Wisconsin',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Wisconsin businesses.',
    introTitle: 'Remote Web Engineering for Wisconsin',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Wisconsin to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Manufacturing, retail, healthcare, and B2B companies in Wisconsin.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Wisconsin business?', a: 'Yes. I collaborate remotely with Wisconsin businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
    ],
  },
  'wyoming': {
    slug: 'wyoming',
    name: 'Wyoming',
    layout: 'saas',
    metaTitle: 'WordPress Website Development in Wyoming | TOUFIK',
    metaDesc: 'Hire a freelance WordPress developer for your Wyoming business. Get custom website design, WooCommerce development, redesign, speed optimization, and support.',
    eyebrow: 'REMOTE_US // WYOMING',
    h1: 'WordPress Website Development Wyoming',
    heroSub: 'Fast, conversion-focused WordPress, WooCommerce, Shopify, Wix, and Squarespace websites built remotely for Wyoming businesses.',
    introTitle: 'Remote Web Engineering for Wyoming',
    introCopy: 'Working remotely from Bangladesh, I partner with business owners, startups, and agencies across Wyoming to build clean, mobile-first websites engineered for speed, clear messaging, and lead generation.',
    services: [
      { title: 'WordPress & Elementor Pro', desc: 'Custom, lightweight WordPress websites built for effortless team editing.' },
      { title: 'WooCommerce & Shopify', desc: 'High-converting online stores with clean catalogs and fast mobile checkout.' },
      { title: 'Wix & Squarespace', desc: 'Modern brand websites with custom CSS polish and responsive layouts.' },
      { title: 'Speed & Technical SEO', desc: 'Core Web Vitals optimization and clean technical SEO foundations.' },
    ],
    solutions: ['Remote startups, LLCs, tourism, and outdoor brands in Wyoming.', 'Small Businesses', 'D2C Online Stores', 'Professional Services'],
    faqs: [
      { q: 'Can I hire a remote WordPress developer for my Wyoming business?', a: 'Yes. I collaborate remotely with Wyoming businesses with clear milestones, staging previews, and direct email/WhatsApp support.' },
      { q: 'Do you build WooCommerce and Shopify stores?', a: 'Yes, I build and optimize both WooCommerce and Shopify e-commerce storefronts.' },
      { q: 'Can you redesign my existing website?', a: 'Yes, I modernize outdated websites for better mobile UX, speed, and conversions.' },
      { q: 'How can I request a free quote?', a: 'Use the quote form below or email mdtoufikhasan165@gmail.com.' },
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
          <option>SEO</option>
          <option>AEO</option>
          <option>GEO</option>
          <option>Local SEO</option>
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

export function UsaDirectoryPage({ platform = 'wordpress', navigateState, navigate }) {
  const isShopify = platform === 'shopify';
  const isWix = platform === 'wix';
  const isSquarespace = platform === 'squarespace';
  const isSeo = platform === 'seo';
  const isAeo = platform === 'aeo';
  const isGeo = platform === 'geo';
  const isLocalSeo = platform === 'local-seo';
  const isSpecialist = isSeo || isAeo || isGeo || isLocalSeo;
  const platLabel = isShopify ? 'Shopify' : isWix ? 'Wix' : isSquarespace ? 'Squarespace' : isSeo ? 'SEO' : isAeo ? 'AEO' : isGeo ? 'GEO' : isLocalSeo ? 'Local SEO' : 'WordPress';
  const basePath = isShopify ? '/shopify-developer' : isWix ? '/wix-developer' : isSquarespace ? '/squarespace-developer' : isSeo ? '/seo-specialist' : isAeo ? '/aeo-specialist' : isGeo ? '/geo-specialist' : isLocalSeo ? '/local-seo-specialist' : '/wordpress-developer';
  return (
    <main className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">
          USA REMOTE {platLabel.toUpperCase()} SERVICES // 50 STATES DIRECTORY
        </div>
        <h1 className="text-[clamp(2.2rem,6vw,4.75rem)] font-black leading-[0.95] tracking-[-0.04em] uppercase mb-6">
          REMOTE {platLabel.toUpperCase()} {isSpecialist ? 'SPECIALIST' : 'DEVELOPER'}<br />
          FOR <span className="text-volt-light dark:text-volt">US BUSINESSES.</span>
        </h1>
        <p className="max-w-3xl text-base sm:text-lg leading-[1.7] opacity-80 mb-10">
          I am <strong>Md Toufik Hasan</strong>, an international remote {isShopify ? 'Shopify & D2C eCommerce' : isWix ? 'Wix & Wix Studio' : isSquarespace ? 'Squarespace Fluid Engine' : isSeo ? 'Technical SEO, AEO & GEO' : isAeo ? 'Answer Engine Optimization (AEO) & AI Search' : isGeo ? 'Generative Engine Optimization (GEO) & AI Citation' : isLocalSeo ? 'Local SEO, Google Business Profile & Map Pack' : 'website'} {isSpecialist ? 'specialist' : 'developer'} based in Bangladesh serving businesses across the United States. Explore state-specific {platLabel} service pages below or reach out directly.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-14">
          {ALL_US_STATES.map((st) => {
            const slug = st.toLowerCase().replace(/\s+/g, '-');
            const isLive = Boolean(STATE_PAGES_DATA[slug]);
            return isLive ? (
              <CircleBox
                key={slug}
                as="a"
                href={`${basePath}/${slug}`}
                onClick={(e) => { e.preventDefault(); navigateState(slug, platform); }}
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

export function UsStateLandingPage({ stateSlug, platform = 'wordpress', navigate, navigateState, projects = [] }) {
  const raw = STATE_PAGES_DATA[stateSlug] || STATE_PAGES_DATA.california;
  const isShopify = platform === 'shopify';
  const isWix = platform === 'wix';
  const isSquarespace = platform === 'squarespace';
  const isSeo = platform === 'seo';
  const isAeo = platform === 'aeo';
  const isGeo = platform === 'geo';
  const isLocalSeo = platform === 'local-seo';
  const isSpecialist = isSeo || isAeo || isGeo || isLocalSeo;
  const platLabel = isShopify ? 'Shopify' : isWix ? 'Wix' : isSquarespace ? 'Squarespace' : isSeo ? 'SEO' : isAeo ? 'AEO' : isGeo ? 'GEO' : isLocalSeo ? 'Local SEO' : 'WordPress';
  const data = isShopify
    ? {
        ...raw,
        eyebrow: `REMOTE_US_SHOPIFY // ${raw.name.toUpperCase()}`,
        h1: `Custom Shopify & D2C eCommerce Development for ${raw.name}`,
        heroSub: `Conversion-engineered Shopify storefronts, custom Liquid sections, and Shop Pay checkout built remotely for ${raw.name} D2C brands.`,
        introTitle: `Scalable Shopify Engineering for ${raw.name}`,
      }
    : isWix
    ? {
        ...raw,
        eyebrow: `REMOTE_US_WIX // ${raw.name.toUpperCase()}`,
        h1: `Custom Wix & Wix Studio Website Design for ${raw.name}`,
        heroSub: `Pixel-precise Wix & Wix Studio websites with dynamic CMS collections, booking flows, and mobile polish built remotely for ${raw.name} businesses.`,
        introTitle: `Modern Wix Studio Design for ${raw.name}`,
      }
    : isSquarespace
    ? {
        ...raw,
        eyebrow: `REMOTE_US_SQUARESPACE // ${raw.name.toUpperCase()}`,
        h1: `Custom Squarespace Website Design for ${raw.name}`,
        heroSub: `Editorial Squarespace Fluid Engine websites with custom CSS, scheduling, and clean brand storytelling built remotely for ${raw.name} businesses.`,
        introTitle: `Refined Squarespace Design for ${raw.name}`,
      }
    : isSeo
    ? {
        ...raw,
        eyebrow: `REMOTE_US_SEO // ${raw.name.toUpperCase()}`,
        h1: `Technical SEO, AEO & Organic Growth Services for ${raw.name}`,
        heroSub: `Data-driven technical SEO, Core Web Vitals optimization, schema architecture, and AI search (AEO/GEO) built remotely for ${raw.name} businesses.`,
        introTitle: `Sustainable Search Growth for ${raw.name}`,
      }
    : isAeo
    ? {
        ...raw,
        eyebrow: `REMOTE_US_AEO // ${raw.name.toUpperCase()}`,
        h1: `Answer Engine Optimization (AEO) & AI Search Specialist for ${raw.name}`,
        heroSub: `Structured entity schema, LLM-ready content architecture, and citation optimization for ChatGPT, Perplexity, Claude, and Google AI Overviews built remotely for ${raw.name} businesses.`,
        introTitle: `AI Search & AEO Visibility for ${raw.name}`,
      }
    : isGeo
    ? {
        ...raw,
        eyebrow: `REMOTE_US_GEO // ${raw.name.toUpperCase()}`,
        h1: `Generative Engine Optimization (GEO) Specialist for ${raw.name}`,
        heroSub: `Entity authority, structured JSON-LD, and generative AI citation optimization for ChatGPT, Gemini, Perplexity, and Claude built remotely for ${raw.name} businesses.`,
        introTitle: `Generative AI Visibility for ${raw.name}`,
      }
    : isLocalSeo
    ? {
        ...raw,
        eyebrow: `REMOTE_US_LOCAL_SEO // ${raw.name.toUpperCase()}`,
        h1: `Local SEO & Google Business Profile Specialist for ${raw.name}`,
        heroSub: `Local pack rankings, Google Business Profile optimization, local schema, and service-area landing pages built remotely for ${raw.name} businesses.`,
        introTitle: `Local Search & Map Pack Growth for ${raw.name}`,
      }
    : raw;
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
          <a
            href={isShopify ? '/shopify-developer' : isWix ? '/wix-developer' : isSquarespace ? '/squarespace-developer' : isSeo ? '/seo-specialist' : isAeo ? '/aeo-specialist' : isGeo ? '/geo-specialist' : isLocalSeo ? '/local-seo-specialist' : '/wordpress-developer'}
            onClick={(e) => { e.preventDefault(); navigate(isShopify ? 'shopify-dir' : isWix ? 'wix-dir' : isSquarespace ? 'squarespace-dir' : isSeo ? 'seo-dir' : isAeo ? 'aeo-dir' : isGeo ? 'geo-dir' : isLocalSeo ? 'local-seo-dir' : 'usa-dir'); }}
            className="hover:underline"
          >
            USA {platLabel} {isSpecialist ? 'Specialist' : 'Developer'}
          </a>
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
            <StateInquiryForm stateName={data.name} preselected={isShopify ? 'Shopify Website Development' : isWix ? 'Wix / Squarespace Design' : 'WordPress Website Development'} />
          </div>
        </section>
      </div>
    </main>
  );
}
