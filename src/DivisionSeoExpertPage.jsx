import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const SEO_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'SEO SERVICES • DHAKA, BANGLADESH',
    breadcrumb: 'SEO Expert in Dhaka',
    seoTitle: 'SEO Expert in Dhaka | Local & Ecommerce SEO | TOUFIK',
    metaDesc:
      'Hire Md Toufik Hasan in Dhaka for technical SEO, Google Business Profile reviews and ecommerce SEO. Find out which searches lead to calls and orders.',
    h1Lead: 'SEO Expert in Dhaka for',
    h1Accent: 'Local Businesses and Online Stores',
    heroDesc:
      'Which Google searches lead to a showroom visit, a phone call or an online order? I help you find those searches and improve the pages customers land on.',
    cardSub: 'SEO & Digital Marketing • Dhaka, Bangladesh',
    cardBadge: 'Local & Ecommerce',
    capabilities: ['Local SEO & Maps', 'Ecommerce SEO', 'Technical Audits', 'On-Page SEO', 'Search Console'],
    introTitle: 'One shop, two ways to buy',
    introDesc:
      'I’m Md Toufik Hasan, a freelance SEO consultant based in Dhaka. I work on both websites and search strategy, so I can trace a missed opportunity from the search result to the checkout.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Local SEO and Google Maps',
        desc: 'I compare your eligible Google Business Profile with your website. I check the map pin, hours, categories and the page people reach from the listing.',
        featured: true,
      },
      {
        num: '02',
        title: 'Ecommerce SEO',
        desc: 'I separate collection searches from product searches so someone browsing linen shirts and someone looking for one specific cut reach different pages.',
      },
      {
        num: '03',
        title: 'Technical SEO audits',
        desc: 'I look for blocked products, duplicate filter URLs and pages that take too long to become useful on a phone.',
      },
      {
        num: '04',
        title: 'On-page optimization',
        desc: 'I rewrite vague page titles and connect product descriptions to sizing, delivery and return information.',
      },
      {
        num: '05',
        title: 'Search Console reporting',
        desc: 'I separate brand searches from new discovery and compare landing-page clicks with recorded calls or purchases where tracking allows.',
      },
    ],
    callout1Eyebrow: 'SHOWROOM VISITS',
    callout1Title: 'A shopper wants to try it on today',
    callout1Desc:
      'For a clothing brand with a Banani showroom, I’d give the store page directions, opening hours and a phone link. A shopper searching for a specific shirt should reach the product instead, with a clear way to check in-store availability.',
    callout2Eyebrow: 'TRACKING & ATTRIBUTION',
    callout2Title: 'Measure online orders and showroom interest separately',
    callout2Desc:
      'I’d report purchases from organic visits alongside calls and direction requests. A direction request is a sign of interest, so it gets its own line rather than being counted as a sale.',
    costTitle: 'How much does SEO cost in Dhaka?',
    costDesc:
      'An audit for one showroom and an ongoing campaign for a large store need different budgets. I’ll quote the profile review, catalog work and developer time separately so you can choose a first phase.',
    processDesc:
      'We’ll pick one collection and one physical location, record the starting numbers and fix the biggest obstacle on each path. Then we’ll review which changes are worth repeating.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Dhaka business?',
        a: 'Ask for a sample report that distinguishes brand searches, new visitors and completed purchases. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do you work on Shopify and WooCommerce?',
        a: 'Yes. I review collection structure, product links and indexable URLs in the context of the platform you use.',
      },
      {
        q: '03. Should I create a page for every Dhaka neighborhood?',
        a: 'Only when the page answers a distinct customer need. A single showroom with clear directions may serve several neighborhoods well.',
      },
      {
        q: '04. Can you tell me why clicks grew but orders didn’t?',
        a: 'I’ll compare the queries and landing pages behind the increase, then test availability, mobile checkout and the purchase tracking itself.',
      },
    ],
    ctaTitle: 'Which matters most this quarter?',
    ctaDesc:
      'Send your website and tell me whether you want more showroom visits, qualified calls or online orders.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'SEO SERVICES • CHATTOGRAM',
    breadcrumb: 'SEO Expert for Chattogram',
    seoTitle: 'SEO Expert for Chattogram | B2B & Logistics SEO',
    metaDesc:
      'Reach buyers searching for freight, export and industrial services. Get an SEO audit and a plan for stronger quote inquiries in Chattogram.',
    h1Lead: 'SEO Services for Chattogram',
    h1Accent: 'Suppliers and Logistics Teams',
    heroDesc:
      'A useful freight inquiry includes a route, cargo type and shipment size. I help buyers find the service page that tells them whether you can handle the job.',
    cardSub: 'SEO & Digital Marketing • Serving Chattogram',
    cardBadge: 'B2B & Logistics',
    capabilities: ['B2B Keywords', 'Logistics SEO', 'Catalog SEO', 'Local SEO', 'Technical Audits'],
    introTitle: 'Start with the words in your quotation requests',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance SEO expert working remotely with Chattogram businesses. I translate the terms buyers use in emails into pages that explain your capabilities.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'B2B keyword research',
        desc: 'I group queries by cargo, route and service, then compare them with the jobs your team wants to win.',
        featured: true,
      },
      {
        num: '02',
        title: 'Logistics website SEO',
        desc: 'I separate customs support, forwarding and warehousing when buyers need different information for each.',
      },
      {
        num: '03',
        title: 'Industrial catalog SEO',
        desc: 'I bring grades and dimensions out of product PDFs and onto searchable pages with links to the original sheets.',
      },
      {
        num: '04',
        title: 'Local SEO',
        desc: 'I check eligible office listings and make sure visitors can tell a sales office from a warehouse or pickup point.',
      },
      {
        num: '05',
        title: 'Technical SEO audit',
        desc: 'I review duplicate catalog addresses, broken document links and service pages buried deep in navigation.',
      },
    ],
    callout1Eyebrow: 'REGIONAL NAMING',
    callout1Title: 'Should you target Chattogram or Chittagong?',
    callout1Desc:
      'A shipping buyer may search for Chittagong while your office uses Chattogram. I’d use one page with both names where natural, check the actual queries in Search Console and keep the business address consistent.',
    callout2Eyebrow: 'LEAD QUALIFICATION',
    callout2Title: 'Which searches bring quote-ready buyers?',
    callout2Desc:
      'I’ll group inquiries by service and track how many include enough detail for a sales follow-up. That helps us choose between improving an existing service page and adding a missing one.',
    costTitle: 'How much does SEO cost in Chattogram?',
    costDesc:
      'A service audit can start with one shipping route. A site with hundreds of product specifications needs a separate estimate for catalog templates, document cleanup and content review.',
    processDesc:
      'Send a sample quote request with client details removed. We’ll identify the page that should have answered it, update that page and review the next set of inquiries with sales.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Chittagong business?',
        a: 'Ask for an example of how they connect an industrial search term to a qualified inquiry. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you target overseas buyers?',
        a: 'Yes. We’ll choose the products and markets you actually serve, then compare search language and buyer requirements for each.',
      },
      {
        q: '03. Do we need a separate page for every port?',
        a: 'Only if the route has distinct services, restrictions or documentation. A clear coverage table may be more useful otherwise.',
      },
      {
        q: '04. What if our catalog is only available as a PDF?',
        a: 'I’ll prioritize the products buyers request most and build readable summaries while keeping full specifications available.',
      },
    ],
    ctaTitle: 'Which contracts do you want more of?',
    ctaDesc: 'Share a service page and a typical buyer question. I’ll suggest where to focus first.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'SEO SERVICES • RAJSHAHI',
    breadcrumb: 'SEO Expert for Rajshahi',
    seoTitle: 'SEO Expert for Rajshahi | Education & Seasonal Search',
    metaDesc:
      'Plan SEO before your next admission cycle or harvest. I help Rajshahi businesses improve existing pages, research queries and measure seasonal demand.',
    h1Lead: 'SEO for Rajshahi Businesses',
    h1Accent: 'With a Busy Season',
    heroDesc:
      'When enrollment opens or the first mango orders arrive, an old announcement can still be the page customers find. I help you keep that page useful.',
    cardSub: 'SEO & Digital Marketing • Serving Rajshahi',
    cardBadge: 'Seasonal & Edu',
    capabilities: ['Seasonal Keywords', 'Education SEO', 'Ecommerce SEO', 'Content Refreshes', 'Technical SEO'],
    introTitle: 'Give returning visitors the right date',
    introDesc:
      'I’m Md Toufik Hasan, a freelance SEO consultant in Dhaka working remotely with Rajshahi educators and producers. I plan content around the dates your customers start comparing options.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Seasonal keyword research',
        desc: 'I separate early research from ready-to-order queries and map both to your release calendar.',
        featured: true,
      },
      {
        num: '02',
        title: 'Education SEO',
        desc: 'I connect subject guides to permanent course pages with current fees, class times and enrollment details.',
      },
      {
        num: '03',
        title: 'Ecommerce SEO',
        desc: 'I organize varieties, box sizes and dispatch windows so shoppers can compare offers without opening several nearly identical pages.',
      },
      {
        num: '04',
        title: 'Content refreshes',
        desc: 'I check which older pages still attract visitors and update deadlines, availability and links before the next campaign.',
      },
      {
        num: '05',
        title: 'Technical SEO',
        desc: 'I review redirects and indexing when a site has accumulated years of campaign URLs.',
      },
    ],
    callout1Eyebrow: 'OFF-SEASON RETENTION',
    callout1Title: 'What should a sold-out mango page say?',
    callout1Desc:
      'For a Chapainawabganj grower selling to Rajshahi customers, I’d keep useful variety information visible after the harvest. A dated availability notice can lead visitors to the next update or a genuinely available alternative.',
    callout2Eyebrow: 'YEAR-OVER-YEAR COMPARISON',
    callout2Title: 'Compare the same stage of each season',
    callout2Desc:
      'For an admission campaign, I’d compare the weeks before enrollment closes with the equivalent period last year where data exists. A week in the middle of a holiday is a poor baseline.',
    costTitle: 'How much does SEO cost in Rajshahi?',
    costDesc:
      'A one-time refresh can cover your most visited pages. A campaign across several courses or varieties also needs a publishing plan and follow-up checks, which I’ll quote separately.',
    processDesc:
      'We’ll mark the opening date, review last season’s pages and decide what to keep, update or retire. I’ll record the changes so we can learn from this cycle.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Rajshahi business?',
        a: 'Ask for a plan for the weeks before a campaign and for visitors who arrive after it closes. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Should I put the year in every course URL?',
        a: 'A course that runs repeatedly can keep a stable URL. Dated notices are useful when students need a record of earlier intakes.',
      },
      {
        q: '03. Can you start if the season is close?',
        a: 'Yes. I’d prioritize wrong dates, missing order details and broken links. Search visibility can take longer than the remaining window.',
      },
      {
        q: '04. How do you measure admissions interest?',
        a: 'Where tracking is available, I’ll compare visits to course pages with registration clicks and completed applications as separate steps.',
      },
    ],
    ctaTitle: 'When does your next season begin?',
    ctaDesc: 'Send the date and a link to last year’s page. We’ll decide what deserves an update first.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'SEO SERVICES • KHULNA',
    breadcrumb: 'SEO Expert for Khulna',
    seoTitle: 'SEO Expert for Khulna | Tour & Local Service SEO',
    metaDesc:
      'Help travelers find the right Sundarbans trip. I review Khulna tour pages, local listings and mobile booking paths for search and inquiry gaps.',
    h1Lead: 'SEO for Tour Operators and',
    h1Accent: 'Local Services in Khulna',
    heroDesc:
      'Someone searching for a departure point has a different question from someone comparing three-day trips. I help both find an answer and a way to contact your team.',
    cardSub: 'SEO & Digital Marketing • Serving Khulna',
    cardBadge: 'Tours & Local',
    capabilities: ['Travel Keywords', 'Local SEO & Maps', 'On-Page SEO', 'Mobile Speed', 'Booking Tracking'],
    introTitle: 'Follow the traveler from search to departure',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance SEO expert serving Khulna remotely. I work with your itineraries, maps and booking pages to find details travelers have to search twice for.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Travel keyword research',
        desc: 'I group searches by trip length, departure point and party size to decide which itineraries deserve a page.',
        featured: true,
      },
      {
        num: '02',
        title: 'Local SEO and Maps',
        desc: 'I compare your public office information with eligible business listings and distinguish the meeting point from the office.',
      },
      {
        num: '03',
        title: 'On-page SEO',
        desc: 'I put the departure time, fare basis and overnight arrangements where people compare packages.',
      },
      {
        num: '04',
        title: 'Mobile performance',
        desc: 'I check whether large boat galleries delay the itinerary or hide the reservation link on smaller screens.',
      },
      {
        num: '05',
        title: 'Booking tracking',
        desc: 'I review the handoff to your booking provider and identify which steps can be measured on your own site.',
      },
    ],
    callout1Eyebrow: 'DEPARTURE CLARITY',
    callout1Title: 'Does the trip leave from Khulna or Mongla?',
    callout1Desc:
      'A traveler searching for a Sundarbans tour from Khulna may still need a transfer to Mongla. I’d put that detail near the itinerary title and link to one maintained departure guide.',
    callout2Eyebrow: 'INQUIRY INSIGHTS',
    callout2Title: 'Track the questions that keep coming back',
    callout2Desc:
      'If guests keep calling to ask about pickup after reading the page, we have a useful clue. I’d review those questions alongside organic clicks and reservation requests.',
    costTitle: 'How much does SEO cost in Khulna?',
    costDesc:
      'A review of one tour and its departure guide is a smaller project than reorganizing multiple boats, destinations and booking links. I’ll scope each group before suggesting monthly work.',
    processDesc:
      'We’ll choose one popular package, follow it from search result to reservation and check every claim against your latest itinerary. After publication, we’ll review guest questions.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Khulna business?',
        a: 'Ask for a mobile review of one itinerary and an explanation of how reservation interest will be measured. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can a meeting point have its own Google listing?',
        a: 'I’ll check eligibility before recommending a profile. A pickup point can be clearly described on the website even when it has no separate listing.',
      },
      {
        q: '03. Should similar tours have separate pages?',
        a: 'Different routes or overnight experiences may need separate pages. If only the date changes, a schedule on one page is usually clearer.',
      },
      {
        q: '04. Can we track bookings on another site?',
        a: 'It depends on the provider. Where completed bookings are unavailable, I’ll report outbound clicks and keep them distinct from reservations.',
      },
    ],
    ctaTitle: 'Which tour generates the most questions?',
    ctaDesc:
      'Send the itinerary and your current booking link. I’ll review the route a guest takes between them.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'SEO SERVICES • BARISHAL',
    breadcrumb: 'SEO Expert for Barishal',
    seoTitle: 'SEO Expert for Barishal | Local Search & Google Maps',
    metaDesc:
      'Help customers find your Barishal business, check opening hours and call the right number. Get a local SEO review from Md Toufik Hasan.',
    h1Lead: 'Local SEO for Barishal',
    h1Accent: 'Shops and Service Providers',
    heroDesc:
      'When someone searches for you on the way to your shop, can they find the right entrance, today’s hours and a working phone number?',
    cardSub: 'SEO & Digital Marketing • Serving Barishal',
    cardBadge: 'Local & Maps',
    capabilities: ['Google Business Profile', 'Listing Cleanup', 'Service Page SEO', 'Mobile Checks', 'Local Keywords'],
    introTitle: 'Make the last few minutes of the trip easier',
    introDesc:
      'I’m Md Toufik Hasan, a freelance SEO consultant based in Dhaka. I work remotely with Barishal businesses to spot conflicting details across websites, maps and public listings.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Google Business Profile review',
        desc: 'I check the category, phone number, location and hours against how your business serves customers.',
        featured: true,
      },
      {
        num: '02',
        title: 'Local listing cleanup',
        desc: 'I flag outdated directory entries and duplicate details and identify which listings your team can correct.',
      },
      {
        num: '03',
        title: 'Service page SEO',
        desc: 'I explain what’s available in store, what requires an appointment and which areas you cover.',
      },
      {
        num: '04',
        title: 'Mobile website checks',
        desc: 'I test directions and call links and look for banners that cover the information visitors need.',
      },
      {
        num: '05',
        title: 'Local keyword research',
        desc: 'I compare how people describe a service with the names on your website and recommend clearer labels.',
      },
    ],
    callout1Eyebrow: 'ADDRESS CONSISTENCY',
    callout1Title: 'A shop that moved but still gets calls from the old address',
    callout1Desc:
      'For a Barisal retailer, I’d check the footer, contact page, social profiles and directions link together. A short note about the move can help returning customers recognize the new entrance.',
    callout2Eyebrow: 'MEASURING LOCAL ACTIONS',
    callout2Title: 'Look beyond the map view',
    callout2Desc:
      'We’ll review recorded calls, direction requests and questions about finding the shop. Your team’s notes can help explain whether the updated directions are working.',
    costTitle: 'How much does SEO cost in Barishal?',
    costDesc:
      'A single shop can begin with a fixed review of its profile and website. Multiple branches or conflicting old listings require more verification. I’ll identify the work you can handle yourself.',
    processDesc:
      'We’ll confirm your public details, correct the highest-impact discrepancies and prepare a short checklist for holiday hours and future changes.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Barisal business?',
        a: 'Ask for a list of the specific details they would verify before editing your profile. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you help if I work at customers’ homes?',
        a: 'Yes. We’ll review your actual service area and which address details are appropriate to display for your business.',
      },
      {
        q: '03. Should I use Barishal or Barisal?',
        a: 'I’d use your established spelling in official details and consider the other spelling where it reads naturally. Both can lead to the same page.',
      },
      {
        q: '04. Can we start without a large website?',
        a: 'Yes. One clear page covering services, hours, directions and contact options can be a useful starting point.',
      },
    ],
    ctaTitle: 'What do callers struggle to find?',
    ctaDesc: 'Send your public listing and website. I’ll look for the point where the two disagree.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'SEO SERVICES • SYLHET',
    breadcrumb: 'SEO Expert for Sylhet',
    seoTitle: 'SEO Expert for Sylhet | Local & Overseas Customers',
    metaDesc:
      'Reach people in Sylhet and relatives planning from abroad. Get keyword research, service page reviews and SEO reporting for your booking business.',
    h1Lead: 'SEO for Sylhet Businesses Serving',
    h1Accent: 'Families at Home and Abroad',
    heroDesc:
      'A relative abroad might shortlist a venue while someone in Sylhet arranges a visit. Your site should give both people enough information to make the same decision.',
    cardSub: 'SEO & Digital Marketing • Serving Sylhet',
    cardBadge: 'Local & Diaspora',
    capabilities: ['International SEO', 'Venue SEO', 'Google Maps', 'Content Strategy', 'Market Reporting'],
    introTitle: 'One booking can start in two countries',
    introDesc:
      'I’m Md Toufik Hasan, a freelance SEO expert in Dhaka working remotely with Sylhet venues, hotels and travel businesses. I plan pages around the questions each person needs answered.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'International keyword research',
        desc: 'I compare search terms from Bangladesh and overseas markets where your site has enough data to show a pattern.',
        featured: true,
      },
      {
        num: '02',
        title: 'Venue SEO',
        desc: 'I organize room capacity, package details and location information so families can share a specific venue page.',
      },
      {
        num: '03',
        title: 'Google Maps optimization',
        desc: 'I check whether an eligible listing leads local visitors to the correct entrance and contact information.',
      },
      {
        num: '04',
        title: 'Content strategy',
        desc: 'I identify the questions people ask before a viewing and place answers near the relevant package.',
      },
      {
        num: '05',
        title: 'Search performance reporting',
        desc: 'I compare organic inquiries by market when the available data supports that breakdown.',
      },
    ],
    callout1Eyebrow: 'CROSS-BORDER PLANNING',
    callout1Title: 'A wedding planned from London and Sylhet',
    callout1Desc:
      'A relative overseas wants to know what the package includes. A family member nearby needs a viewing time. I’d give both readers one room page, a clear list of exclusions and separate actions for asking a question or arranging a visit.',
    callout2Eyebrow: 'BOOKING FUNNEL',
    callout2Title: 'Distinguish interest from a confirmed date',
    callout2Desc:
      'We’ll track package views, consultation requests and confirmed reservations separately. Where booking happens offline, your team can record which page the family mentioned.',
    costTitle: 'How much does SEO cost in Sylhet?',
    costDesc:
      'A single-location review can cover the venue and its listing. Research across multiple countries or languages needs additional time for query analysis and content review.',
    processDesc:
      'We’ll choose a package, compare questions from local and overseas customers and test whether both can reach the right action from a shared link.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Sylhet business?',
        a: 'Ask for an explanation of how they’ll compare local and overseas inquiries without counting the same booking twice. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do I need a separate UK website?',
        a: 'I’d first check whether UK visitors need different information or services. A useful planning section may answer their questions on your existing site.',
      },
      {
        q: '03. Can you help with hotel searches too?',
        a: 'Yes. I can review room pages, amenities, location details and the handoff from the website to your reservation provider.',
      },
      {
        q: '04. Can you guarantee a top Maps position?',
        a: 'No. I can improve the accuracy and usefulness of your public information and report the actions visitors take.',
      },
    ],
    ctaTitle: 'Where does your next booking start?',
    ctaDesc: 'Send a package link and one question you often hear from a family abroad.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'SEO SERVICES • RANGPUR',
    breadcrumb: 'SEO Expert for Rangpur',
    seoTitle: 'SEO Expert for Rangpur | Technical SEO & Website Audits',
    metaDesc:
      'Find out why an important page lost search clicks. I review indexing, redirects, mobile performance and content changes for Rangpur businesses.',
    h1Lead: 'Technical SEO Expert for',
    h1Accent: 'Rangpur Businesses',
    heroDesc:
      'If inquiries slowed down after a redesign, start with the pages that used to bring them in. I trace what changed and give you a repair plan in priority order.',
    cardSub: 'SEO & Digital Marketing • Serving Rangpur',
    cardBadge: 'Technical Audits',
    capabilities: ['Search Console', 'Indexing Audits', 'Migration SEO', 'Speed Review', 'On-Page SEO'],
    introTitle: 'Find the first broken step',
    introDesc:
      'I’m Md Toufik Hasan, a freelance SEO consultant in Dhaka. I help Rangpur businesses remotely with technical audits and CMS fixes, from missing product pages to outdated navigation.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Search Console analysis',
        desc: 'I compare affected queries and pages before and after a change to see whether the decline is concentrated or widespread.',
        featured: true,
      },
      {
        num: '02',
        title: 'Indexing audits',
        desc: 'I review important URLs for access problems, indexing instructions and conflicting canonical links.',
      },
      {
        num: '03',
        title: 'Migration SEO',
        desc: 'I match old pages to relevant destinations and check that internal links use the current URLs.',
      },
      {
        num: '04',
        title: 'WordPress speed review',
        desc: 'I test key mobile pages and identify heavy images, scripts and extensions worth investigating.',
      },
      {
        num: '05',
        title: 'On-page SEO',
        desc: 'I check whether a replacement page still answers the question that attracted customers to the original.',
      },
    ],
    callout1Eyebrow: 'URL & ROUTE RECOVERY',
    callout1Title: 'Where did the equipment listing go?',
    callout1Desc:
      'Suppose a Rangpur dealer moves a pump model into a new category. The old link now lands on a general catalog. I’d check whether a current model page exists, then repair the route and the links buyers use to reach it.',
    callout2Eyebrow: 'PRIORITIZED ACTION PLAN',
    callout2Title: 'A fix list with a reason for every change',
    callout2Desc:
      'For each priority issue, I’ll name an affected page, explain the likely impact and provide a check your developer can repeat. I’ll separate confirmed faults from changes that need more evidence.',
    costTitle: 'How much does SEO cost in Rangpur?',
    costDesc:
      'A targeted diagnosis starts with a page group and a known change date. A full crawl and implementation are separate scopes. You can choose an audit alone or ask me to help apply the fixes.',
    processDesc:
      'We’ll mark the date the decline began, compare similar periods and test likely causes. After a fix, we’ll verify the page and monitor search data for changes.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Rangpur business?',
        a: 'Ask for a sample audit that shows the affected URL, proposed fix and verification step. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Does a traffic decline always mean a technical problem?',
        a: 'No. Seasonal demand, different search results or tracking changes can look similar. I compare those possibilities before recommending repairs.',
      },
      {
        q: '03. Can you work with my developer?',
        a: 'Yes. I can give them a prioritized list, review a preview and recheck the affected pages after deployment.',
      },
      {
        q: '04. When will traffic return?',
        a: 'I can confirm when a technical fault is corrected. Search engines may take time to revisit the page, and traffic recovery is not guaranteed.',
      },
    ],
    ctaTitle: 'When did the numbers change?',
    ctaDesc:
      'Send the affected URL and the approximate date. A short description of recent edits helps narrow the investigation.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'SEO SERVICES • MYMENSINGH',
    breadcrumb: 'SEO Expert for Mymensingh',
    seoTitle: 'SEO Expert for Mymensingh | Clinics & Education',
    metaDesc:
      'Help people find the right clinic, specialist or course in Mymensingh. Get local SEO, directory cleanup and support for frequently updated websites.',
    h1Lead: 'SEO Services for Mymensingh',
    h1Accent: 'Clinics and Institutes',
    heroDesc:
      'A patient looking for Thursday visiting hours and a student checking an admission deadline need one thing in common. They need to know the information they found is current.',
    cardSub: 'SEO & Digital Marketing • Serving Mymensingh',
    cardBadge: 'Clinics & Institutes',
    capabilities: ['Local SEO Audits', 'Directory SEO', 'Education SEO', 'Technical SEO', 'Answer Content'],
    introTitle: 'Give every important update a reliable home',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance SEO expert supporting Mymensingh organizations remotely. I help staff keep public information easy to find as schedules and notices change.',
    servicesTitle: 'What I’ll Review on Your Website',
    services: [
      {
        num: '01',
        title: 'Local SEO audits',
        desc: 'I compare public branch details, opening hours and appointment contacts across eligible profiles and your website.',
        featured: true,
      },
      {
        num: '02',
        title: 'Directory SEO',
        desc: 'I review how department pages link to individual professionals and check whether staff profiles are easy to reach.',
      },
      {
        num: '03',
        title: 'Education SEO',
        desc: 'I separate long-term course information from short-lived notices and build a clear path to the current intake.',
      },
      {
        num: '04',
        title: 'Technical SEO',
        desc: 'I check old document links, repeated profile pages and important content that visitors can reach only through a search box.',
      },
      {
        num: '05',
        title: 'Answer-focused content',
        desc: 'I place concise, staff-approved answers near the relevant profile or course, with a visible date when details change.',
      },
    ],
    callout1Eyebrow: 'AUTHORITATIVE SCHEDULES',
    callout1Title: 'Three listings for the same specialist',
    callout1Desc:
      'If a directory, department page and PDF show different schedules, I’d ask staff which is authoritative. We can link the summaries to that source and mark archived documents clearly so old copies don’t mislead visitors.',
    callout2Eyebrow: 'PRIVACY-SAFE MEASUREMENT',
    callout2Title: 'Check whether visitors reach the right desk',
    callout2Desc:
      'I’d review clicks to appointment contacts and current admission information. Aggregated counts and public pages are enough for the review. I don’t need patient files or private student records.',
    costTitle: 'How much does SEO cost in Mymensingh?',
    costDesc:
      'A small institute can begin with its busiest department. For larger sites I’ll quote the template review, document cleanup and branch-level checks separately.',
    processDesc:
      'We’ll choose a frequently updated entry, trace every place it appears and agree on who verifies changes. I’ll test the links after the next update.',
    faqs: [
      {
        q: '01. How do I choose the best SEO expert for my Mymensingh business?',
        a: 'Ask for a plan for keeping staff-approved information consistent when a timetable changes. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can old admission notices stay online?',
        a: 'Yes. Clearly dated archives can remain useful. I’d link them to current requirements where appropriate.',
      },
      {
        q: '03. Can you help search engines find individual profiles?',
        a: 'I can review page access, internal links and the information on each profile. Indexing decisions remain with the search engine.',
      },
      {
        q: '04. Can you optimize content for AI answers?',
        a: 'I can organize clear answers and supporting sources for readers and search systems. I can’t promise a citation or placement in an AI response.',
      },
    ],
    ctaTitle: 'Which page causes the most confusion?',
    ctaDesc:
      'Send a public directory or a current notice. I’ll trace how a visitor reaches it from search.',
  },
};

export default function DivisionSeoExpertPage({ divisionKey, navigate }) {
  const data = SEO_DIVISION_PAGES[divisionKey] || SEO_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.seo-div-anim', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, [divisionKey]);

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
            className="seo-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
            <span className="text-volt-light dark:text-volt">{data.breadcrumb}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="seo-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="seo-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="seo-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="seo-div-anim flex flex-wrap items-center gap-4">
                <CircleButton
                  type="button"
                  onClick={() => navigate('contact')}
                  overlayClass="bg-volt-deep text-charcoal-ink"
                  className="px-7 py-4 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                >
                  Start a Project ↗
                </CircleButton>
                <CircleButton
                  type="button"
                  onClick={() => navigate('works')}
                  overlayClass="bg-volt text-charcoal-ink"
                  className="px-7 py-4 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                >
                  View My Work ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 seo-div-anim">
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
                        {data.cardSub}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-volt-light dark:text-volt">
                    <span className="w-1.5 h-1.5 rounded-full bg-volt-light dark:bg-volt" />
                    {data.cardBadge}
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
                      SEO·AEO
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      &amp; GEO Ready
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal/50 dark:text-white/50 mb-3">
                    CORE CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.capabilities.map((tag) => (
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

      {/* 02 — INTRODUCTION SECTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 seo-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR SEO CONSULTANT
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 seo-div-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>{data.introDesc}</p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — WHAT I'LL REVIEW ON YOUR WEBSITE */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="seo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                AUDIT &amp; STRATEGY
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {data.servicesTitle}
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Start a Project ↗
            </CircleButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.services.map((srv) => (
              <CircleBox
                key={srv.num}
                overlayClass={srv.featured ? 'bg-charcoal-ink/10' : 'bg-volt/15'}
                className={`seo-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
                    {srv.title}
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

      {/* 04 — TWO SCENARIO & MEASUREMENT CALLOUTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CircleBox
            overlayClass="bg-volt/10"
            className="seo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              {data.callout1Eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
              {data.callout1Title}
            </h2>
            <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              {data.callout1Desc}
            </p>
          </CircleBox>

          <CircleBox
            overlayClass="bg-volt/10"
            className="seo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              {data.callout2Eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
              {data.callout2Title}
            </h2>
            <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75">
              {data.callout2Desc}
            </p>
          </CircleBox>
        </div>
      </section>

      {/* 05 — SELECTED WORK — NEURALPATH SEARCH GROWTH */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="seo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WORK
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected work — NeuralPath Search Growth
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Portfolio ↗
            </CircleButton>
          </div>

          <CircleBox
            as="article"
            overlayClass="bg-volt/10"
            className="seo-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div
                className="lg:col-span-6 relative aspect-[16/10] w-full h-full flex flex-col justify-between p-7 sm:p-10 text-white"
                style={{ background: 'linear-gradient(135deg, #172b20 0%, #0c1611 100%)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-[0.16em] text-[#CAFB3D]">
                    SEO · AEO · GEO
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/50">
                    NEURALPATH.IO
                  </span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-[1.05] text-white mb-2">
                    AI SEARCH &amp; SEO GROWTH ENGINE
                  </div>
                  <div className="text-xs sm:text-sm text-white/70">
                    +250% organic traffic &amp; AI citation visibility
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                  NeuralPath Search Growth
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-7">
                  My portfolio includes NeuralPath Search Growth, a project covering organic search,
                  answer engine optimization (AEO) and generative engine optimization (GEO).
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <CircleButton
                    type="button"
                    onClick={() => navigate('works')}
                    overlayClass="bg-volt-deep text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                  >
                    Explore My Portfolio ↗
                  </CircleButton>
                </div>
              </div>
            </div>
          </CircleBox>
        </div>
      </section>

      {/* 06 — COST & HOW WE'LL WORK TOGETHER */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CircleBox
            overlayClass="bg-volt/12"
            className="seo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                PRICING &amp; SCOPE
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                {data.costTitle}
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
                {data.costDesc}
              </p>
            </div>
            <div>
              <CircleButton
                type="button"
                onClick={() => navigate('contact')}
                overlayClass="bg-volt-deep text-charcoal-ink"
                className="px-7 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
              >
                Get a Project Estimate ↗
              </CircleButton>
            </div>
          </CircleBox>

          <CircleBox
            overlayClass="bg-volt/12"
            className="seo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                WORKFLOW
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                How we’ll work together
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 dark:text-white/75 mb-7">
                {data.processDesc}
              </p>
            </div>
            <div>
              <CircleButton
                type="button"
                onClick={() => navigate('contact')}
                overlayClass="bg-volt text-charcoal-ink"
                className="px-7 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
              >
                Start a Project ↗
              </CircleButton>
            </div>
          </CircleBox>
        </div>
      </section>

      {/* 07 — FREQUENTLY ASKED QUESTIONS (1520px Smooth Accordion) */}
      <section className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
        <div className="seo-div-anim mb-8">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {data.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`seo-div-anim rounded-2xl border transition-colors ${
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

      {/* 08 — FINAL CTA (Full-Width Volt Banner, No Border Radius) */}
      <section className="w-full">
        <div className="seo-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-charcoal-ink/75 mb-2">
            AVAILABLE FOR NEW PROJECTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight">
            {data.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal-ink/80 max-w-xl mx-auto">
            {data.ctaDesc}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              overlayClass="bg-white text-charcoal-ink"
              className="px-8 py-3.5 rounded-full bg-charcoal-ink text-white text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal-ink"
            >
              Discuss My SEO Goals ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-charcoal-ink text-white"
              className="px-8 py-3.5 rounded-full border border-charcoal-ink/40 text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              Explore My Work ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
