import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const GEO_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'GEO SERVICES • DHAKA, BANGLADESH',
    breadcrumb: 'GEO Expert in Dhaka',
    seoTitle: 'GEO Expert in Dhaka | AI Search for Software Brands',
    metaDesc:
      'Hire Md Toufik Hasan for Generative Engine Optimization in Dhaka. See how AI search describes your software and which product claims need better evidence.',
    h1Lead: 'GEO Expert in Dhaka for',
    h1Accent: 'Software and Service Brands',
    heroDesc:
      'When a buyer asks for software that fits a specific workflow, does your product come up? If it does, is the description accurate enough to earn a demo?',
    cardSub: 'GEO Consultant • Dhaka, Bangladesh',
    cardBadge: 'Software & SaaS',
    capabilities: ['Buyer Prompts', 'ChatGPT & Perplexity', 'Competitor Checks', 'Positioning', 'Technical SEO'],
    introTitle: 'Find out what buyers hear before they visit your site',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Generative Engine Optimization consultant based in Dhaka. I review how AI search tools describe your offer and compare those descriptions with what your product actually does.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Buyer prompt research',
        desc: 'I turn sales objections into realistic searches about integrations, pricing models and the jobs customers need to do.',
        featured: true,
      },
      {
        num: '02',
        title: 'ChatGPT and Perplexity visibility audit',
        desc: 'I record mentions, linked sources and omissions across a fixed sample of buyer questions, including results that leave your brand out.',
      },
      {
        num: '03',
        title: 'Competitor comparison',
        desc: 'I compare the evidence available for shortlisted products and identify claims your site could substantiate more clearly.',
      },
      {
        num: '04',
        title: 'Product positioning',
        desc: 'I align the language on feature pages with documentation, release notes and approved customer examples.',
      },
      {
        num: '05',
        title: 'Technical SEO review',
        desc: 'I check whether important feature details are accessible on public pages and linked from the product overview.',
      },
    ],
    callout1Eyebrow: 'INTEGRATION EVIDENCE',
    callout1Title: 'Does the software integrate directly?',
    callout1Desc:
      'Imagine a Dhaka payroll vendor whose product imports attendance files. An AI summary calls it a live integration. I’d trace any linked evidence, then publish a short walkthrough showing the import steps and what still happens manually.',
    callout2Eyebrow: 'DATED OBSERVATIONS',
    callout2Title: 'A report your sales team can challenge',
    callout2Desc:
      'You’ll see which tools mentioned your product, which linked to your website and which described its features correctly. Each observation includes a date and the question used.',
    costTitle: 'How much does GEO cost in Dhaka?',
    costDesc:
      'A first audit can cover one product and its closest alternatives. Multiple markets, implementation and recurring checks are priced separately.',
    processDesc:
      'Bring three questions from recent demos. We’ll agree on the right answers, test a baseline, improve the source pages and repeat the same checks.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Dhaka business?',
        a: 'Ask for a report that separates a brand mention from a linked citation and a correct product description. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Is GEO separate from SEO?',
        a: 'They overlap. Technical SEO supports discovery. This project adds a review of what generative search tools say about your product and which sources they show.',
      },
      {
        q: '03. Can you guarantee inclusion in ChatGPT recommendations?',
        a: 'No. I can improve the evidence buyers can access and document what appeared in a sample of results.',
      },
      {
        q: '04. Can we measure demo requests?',
        a: 'Where referral and conversion tracking are available, I’ll report identifiable visits and demo requests separately from sampled mentions.',
      },
    ],
    ctaTitle: 'Which feature do prospects misunderstand?',
    ctaDesc: 'Send your product URL and a comparison you hear on sales calls.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'GEO SERVICES • CHATTOGRAM',
    breadcrumb: 'GEO Expert for Chattogram',
    seoTitle: 'GEO for Chattogram | Exporter & Supplier Visibility',
    metaDesc:
      'See how AI search presents your Chattogram business to overseas buyers. Review supplier profiles, export capabilities and the sources buyers can verify.',
    h1Lead: 'Generative Engine Optimization for',
    h1Accent: 'Chattogram Exporters',
    heroDesc:
      'A buyer looking for a manufacturer may find your distributor listing first. I help you identify where public descriptions blur the difference and clarify your role.',
    cardSub: 'GEO Consultant • Serving Chattogram',
    cardBadge: 'Exporters & B2B',
    capabilities: ['Supplier Discovery', 'Identity Audits', 'Export Content', 'Citation Review', 'Intl Search'],
    introTitle: 'What can a procurement team verify about you?',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based GEO consultant working remotely with Chattogram exporters. I compare public descriptions with the capabilities your operations team can document.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Supplier discovery research',
        desc: 'I test sourcing questions by material, order size and destination, using terms buyers put in real procurement briefs.',
        featured: true,
      },
      {
        num: '02',
        title: 'Brand identity audit',
        desc: 'I compare trading names, parent companies and facility addresses across your website and public directories.',
      },
      {
        num: '03',
        title: 'Export content strategy',
        desc: 'I organize verified capacity, packaging and production details into pages buyers can share with colleagues.',
      },
      {
        num: '04',
        title: 'Citation review',
        desc: 'I record when AI search links to an old trade directory, a current catalog or another company with a similar name.',
      },
      {
        num: '05',
        title: 'International search testing',
        desc: 'I compare sample searches from your target markets where access permits and label the conditions for each test.',
      },
    ],
    callout1Eyebrow: 'MANUFACTURER VS DISTRIBUTOR',
    callout1Title: 'Does your company manufacture or distribute?',
    callout1Desc:
      'A Chittagong exporter might manufacture one line and source another. I’d separate the lines, identify the relevant facilities and attach approved specifications to each. That gives buyers a way to verify your role before they request samples.',
    callout2Eyebrow: 'EVIDENCE LOG',
    callout2Title: 'Your supplier evidence checklist',
    callout2Desc:
      'For each important claim, you’ll see the public source, its review date and any conflicting description. I’ll flag third-party records that require a correction request.',
    costTitle: 'How much does GEO cost in Chattogram?',
    costDesc:
      'A review of one product family is a practical start. Multiple trading names, export markets or catalog languages increase the research and approval work.',
    processDesc:
      'We’ll examine a redacted buyer brief, test supplier searches and agree on what’s safe to publish. After corrections, I’ll repeat the checks and log unresolved discrepancies.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Chittagong business?',
        a: 'Ask for an example of how they distinguish similarly named suppliers in search results. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you test both Chattogram and Chittagong?',
        a: 'Yes. I’ll compare the two spellings while keeping the official company name and address consistent.',
      },
      {
        q: '03. Do we need to disclose production volumes?',
        a: 'Only share approved details. A product range or an explanation of your quotation process may be more appropriate.',
      },
      {
        q: '04. Can you change an outside directory?',
        a: 'I can identify the listing and prepare a correction with evidence. The publisher controls whether and when it changes.',
      },
    ],
    ctaTitle: 'How would a buyer describe your ideal contract?',
    ctaDesc: 'Share a capability page and a sample sourcing question with confidential details removed.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'GEO SERVICES • RAJSHAHI',
    breadcrumb: 'GEO Expert for Rajshahi',
    seoTitle: 'GEO Consultant for Rajshahi | Local Product Brands',
    metaDesc:
      'Review how AI search compares your Rajshahi products. Build trustworthy product guides using first-hand details about varieties, batches and sourcing.',
    h1Lead: 'GEO Services for Rajshahi',
    h1Accent: 'Producers and Online Sellers',
    heroDesc:
      'When shoppers ask which variety to buy, a generic description does little to distinguish your farm. Your own harvest notes can tell a much more useful story.',
    cardSub: 'GEO Specialist • Serving Rajshahi',
    cardBadge: 'Product Brands',
    capabilities: ['Product Discovery', 'Original Guides', 'Ecommerce GEO', 'Source Attribution', 'Seasonal Checks'],
    introTitle: 'Make first-hand product knowledge easy to verify',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Generative Engine Optimization specialist in Dhaka serving Rajshahi remotely. I help producers turn firsthand observations into useful product comparisons.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Product discovery audit',
        desc: 'I sample questions that compare varieties by use, texture and availability, then record the sources shown.',
        featured: true,
      },
      {
        num: '02',
        title: 'Original content planning',
        desc: 'I turn producer interviews and approved batch notes into dated guides with a named reviewer.',
      },
      {
        num: '03',
        title: 'Ecommerce GEO',
        desc: 'I connect the comparison guide to the product customers can order and make the current batch easy to identify.',
      },
      {
        num: '04',
        title: 'Source attribution',
        desc: 'I check whether a reseller’s wording or older marketplace entry conflicts with the producer’s own description.',
      },
      {
        num: '05',
        title: 'Seasonal monitoring',
        desc: 'I compare what AI tools show before orders open, during dispatch and after stock runs out.',
      },
    ],
    callout1Eyebrow: 'DATED BATCH NOTES',
    callout1Title: 'The difference between a variety and this week’s batch',
    callout1Desc:
      'A mango seller in Chapainawabganj can describe the usual characteristics of a variety in one guide. I’d place current harvest observations and availability on a dated batch page so buyers can distinguish the two.',
    callout2Eyebrow: 'SEASONAL ACCURACY',
    callout2Title: 'See where search results lose the date',
    callout2Desc:
      'My report identifies when an answer treats an old harvest note as current, links to an unavailable item or attributes your product to a different seller.',
    costTitle: 'How much does GEO cost in Rajshahi?',
    costDesc:
      'One collection and a comparison guide can launch first. Additional interviews, photography coordination and repeat seasonal checks are separate items in the estimate.',
    processDesc:
      'We’ll choose two products customers confuse, collect approved observations and build the comparison. I’ll record how the products appear in sample searches before and after publication.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Rajshahi business?',
        a: 'Ask for an original product comparison with clear sourcing and dates. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. What if we have no original research?',
        a: 'Start with your own observations, photographs and product records. We’ll label what they cover and avoid generalizing beyond them.',
      },
      {
        q: '03. Do old product pages need to disappear?',
        a: 'Useful guides can stay. Expired offers should be clearly dated and connected to the latest available information.',
      },
      {
        q: '04. Can GEO help a small producer compete?',
        a: 'It can reveal where shoppers lack evidence about your products. Inclusion in AI-generated comparisons remains uncertain.',
      },
    ],
    ctaTitle: 'What do buyers ask you to compare?',
    ctaDesc: 'Send two product links and the difference you usually explain over the phone.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'GEO SERVICES • KHULNA',
    breadcrumb: 'GEO Expert for Khulna',
    seoTitle: 'GEO Expert for Khulna | Travel Brand Visibility',
    metaDesc:
      'See which sources AI travel tools cite for Khulna operators. Review trip recommendations, outdated itineraries and confusion between guides and resellers.',
    h1Lead: 'GEO for Khulna',
    h1Accent: 'Tour Operators',
    heroDesc:
      'A traveler asks for an operator who runs small-group trips. A booking marketplace gets the mention. Can the traveler find out who actually leads the trip?',
    cardSub: 'GEO Consultant • Serving Khulna',
    cardBadge: 'Travel Brands',
    capabilities: ['Travel Prompts', 'Operator Identity', 'Itinerary Evidence', 'AI Citations', 'Partner Reviews'],
    introTitle: 'Trace your tours across the web',
    introDesc:
      'I’m Md Toufik Hasan, a freelance GEO consultant based in Dhaka. I work remotely with Khulna travel teams on Generative Engine Optimization for tours sold through multiple channels.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Travel prompt research',
        desc: 'I test different planning needs, from short group trips to private departures, and record the operators and websites shown.',
        featured: true,
      },
      {
        num: '02',
        title: 'Operator identity checks',
        desc: 'I compare the company, guide and vessel names on your pages with the public descriptions used by booking partners.',
      },
      {
        num: '03',
        title: 'Itinerary evidence',
        desc: 'I organize approved route details and original trip photos so travelers can verify what each package includes.',
      },
      {
        num: '04',
        title: 'AI citation audit',
        desc: 'I record when a result cites your own itinerary, a reseller or an unrelated guide.',
      },
      {
        num: '05',
        title: 'Partner listing review',
        desc: 'I prepare specific corrections for outdated public descriptions and separate them from edits your team can make directly.',
      },
    ],
    callout1Eyebrow: 'OPERATOR ATTRIBUTION',
    callout1Title: 'One Sundarbans trip, three different names',
    callout1Desc:
      'If your package, boat and reseller each have a different name, I’d show the relationship on the trip page. A visitor comparing results can then tell which operator provides the service and who handles the booking.',
    callout2Eyebrow: 'SOURCE AUDIT',
    callout2Title: 'Which sources describe your tours correctly?',
    callout2Desc:
      'I’ll deliver a source list with the itinerary version each page describes, plus sample searches where the operator was named, omitted or confused with another business.',
    costTitle: 'How much does GEO cost in Khulna?',
    costDesc:
      'A single route with two booking partners is a smaller project than a full fleet review. I’ll price repeat checks separately so you can schedule them around departures.',
    processDesc:
      'We’ll choose a route, check public listings against your approved schedule and prioritize corrections that affect a booking decision.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Khulna business?',
        a: 'Ask for a comparison showing when a tour operator is mentioned but only a reseller receives the link. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you test searches visitors make before arriving in Bangladesh?',
        a: 'Yes. We can sample English trip-planning questions and record the location and language used for each test.',
      },
      {
        q: '03. Can we use guest photos as evidence?',
        a: 'Use photos you own or have permission to publish. A caption with the route and date helps readers interpret the image.',
      },
      {
        q: '04. Will this replace work on our booking pages?',
        a: 'No. Once travelers find you, they still need current availability, clear pricing and an effective reservation path.',
      },
    ],
    ctaTitle: 'Which trip is hardest to find by name?',
    ctaDesc: 'Send the direct itinerary and a partner listing. I’ll compare how they describe the same experience.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'GEO SERVICES • BARISHAL',
    breadcrumb: 'GEO Expert for Barishal',
    seoTitle: 'GEO for Barishal | Local Brand Visibility Audits',
    metaDesc:
      'Find out whether AI search confuses your Barishal shop with a reseller or another business. Get a source review and a practical correction plan.',
    h1Lead: 'Local GEO Services for',
    h1Accent: 'Barishal Businesses',
    heroDesc:
      'A customer remembers your label but finds a similarly named shop online. I investigate which public details help people tell the two businesses apart.',
    cardSub: 'GEO Consultant • Serving Barishal',
    cardBadge: 'Local Brand',
    capabilities: ['Brand Research', 'Local Discovery', 'Marketplace Checks', 'About Pages', 'Citation Monitoring'],
    introTitle: 'Give your name a consistent identity',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based Generative Engine Optimization consultant working remotely with Barishal retailers. I review how your shop appears across your website, public profiles and marketplaces.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Brand name research',
        desc: 'I compare searches using your trading name, common spelling variations and product names.',
        featured: true,
      },
      {
        num: '02',
        title: 'Local AI discovery',
        desc: 'I sample unbranded searches for the kind of shop you operate and note which businesses appear.',
      },
      {
        num: '03',
        title: 'Marketplace profile checks',
        desc: 'I trace which seller pages identify your brand correctly and where product descriptions omit the maker.',
      },
      {
        num: '04',
        title: 'About page improvement',
        desc: 'I connect your brand story to original photographs, current contact information and verified stockists.',
      },
      {
        num: '05',
        title: 'Citation monitoring',
        desc: 'I log incorrect associations and separate cases with a visible source link from claims with no link shown.',
      },
    ],
    callout1Eyebrow: 'MAKER VS RETAILER',
    callout1Title: 'Who made the product and who sold it?',
    callout1Desc:
      'For a Barisal craft studio supplying several boutiques, I’d create a stockist page with approved retailer links. Each collection can name the maker and explain where buyers can order directly.',
    callout2Eyebrow: 'CORRECTION PLAN',
    callout2Title: 'A list of corrections you can act on',
    callout2Desc:
      'You’ll see which profiles need an edit, which require a message to a partner and which already describe your business accurately.',
    costTitle: 'How much does GEO cost in Barishal?',
    costDesc:
      'I can begin with one trading name and a shortlist of profiles. More locations, legacy names or reseller accounts expand the review.',
    processDesc:
      'We’ll confirm the name customers recognize, compare public sources and revise the most confusing entry first. I’ll record the same searches again to show what changed.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Barisal business?',
        a: 'Ask for a sample identity audit that distinguishes the original maker from a retailer. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Should I change my business name to include keywords?',
        a: 'Use the name you genuinely trade under. We can explain the product category in your description and individual product pages.',
      },
      {
        q: '03. Do you test Barisal as well as Barishal?',
        a: 'Yes. I use both spellings in research and retain your preferred version in official details.',
      },
      {
        q: '04. Can you help if most of my customers come from Facebook?',
        a: 'We can start with public information shoppers can access and identify what would benefit from a permanent page on your website.',
      },
    ],
    ctaTitle: 'Is someone else being credited for your work?',
    ctaDesc: 'Send your official profile and the listing that’s causing confusion.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'GEO SERVICES • SYLHET',
    breadcrumb: 'GEO Expert for Sylhet',
    seoTitle: 'GEO Consultant for Sylhet | International AI Search',
    metaDesc:
      'See how AI search presents your Sylhet venue to families in Bangladesh and abroad. Compare brand mentions, source links and package descriptions.',
    h1Lead: 'Generative Engine Optimization for',
    h1Accent: 'Sylhet Hospitality Brands',
    heroDesc:
      'A venue shortlist made in London may look different from one made in Sylhet. I compare the descriptions people see and the sources they can check before arranging a visit.',
    cardSub: 'GEO Specialist • Serving Sylhet',
    cardBadge: 'Intl AI Search',
    capabilities: ['Intl Prompts', 'Venue Audits', 'Source Checks', 'Original Content', 'AI Reporting'],
    introTitle: 'See your venue through two planning journeys',
    introDesc:
      'I’m Md Toufik Hasan, a freelance GEO specialist based in Dhaka. I work remotely with Sylhet venues and hotels to review the information relatives share across borders.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'International prompt research',
        desc: 'I compare a remote planner’s questions about packages with a local visitor’s questions about viewings and access.',
        featured: true,
      },
      {
        num: '02',
        title: 'Venue comparison audit',
        desc: 'I check how results describe each room, including layouts, capacity and services supplied by outside vendors.',
      },
      {
        num: '03',
        title: 'Source reconciliation',
        desc: 'I compare current venue pages against public directories, older brochures and booking profiles.',
      },
      {
        num: '04',
        title: 'Original content planning',
        desc: 'I turn approved floor plans and recent room photographs into useful evidence for people comparing venues.',
      },
      {
        num: '05',
        title: 'AI visibility reporting',
        desc: 'I log the wording, location settings where available, date and cited links for each sampled search.',
      },
    ],
    callout1Eyebrow: 'CAPACITY & LAYOUTS',
    callout1Title: 'Which room fits the guest list?',
    callout1Desc:
      'A venue may seat different numbers for a dinner and a ceremony. I’d publish an approved capacity table labeled by room and layout. Families can then verify a number mentioned in a search summary.',
    callout2Eyebrow: 'DOCUMENTED OBSERVATIONS',
    callout2Title: 'Compare results without guessing at the cause',
    callout2Desc:
      'I’ll identify what differed between searches and what stayed consistent. A single difference doesn’t establish that geography caused it, so the report keeps language and test conditions visible.',
    costTitle: 'How much does GEO cost in Sylhet?',
    costDesc:
      'A first project can cover one room and a few recurring planning questions. Separate language reviews and ongoing comparisons across markets add to the scope.',
    processDesc:
      'We’ll pick a package, confirm the room details and review public references. You’ll approve revisions before I check the next sample of results.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Sylhet business?',
        a: 'Ask for a comparison with documented test conditions and the actual source links. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you guarantee UK customers see the same result?',
        a: 'No. I can record sample observations and help make your own material consistent wherever someone finds it.',
      },
      {
        q: '03. Is this useful for hotels as well as venues?',
        a: 'Yes. We can compare room names, occupancy and inclusions across direct and partner listings.',
      },
      {
        q: '04. Do we need new articles every month?',
        a: 'Only when new information warrants them. Updating an outdated room description may be more useful than another general article.',
      },
    ],
    ctaTitle: 'Which venue details get lost between countries?',
    ctaDesc: 'Share a package page and a question families abroad ask before booking.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'GEO SERVICES • RANGPUR',
    breadcrumb: 'GEO Expert for Rangpur',
    seoTitle: 'Technical GEO for Rangpur | AI Citation & Source Audit',
    metaDesc:
      'Trace inaccurate AI references to outdated pages, documents or duplicate listings. Get a technical GEO review for your Rangpur website.',
    h1Lead: 'Technical GEO Expert for',
    h1Accent: 'Rangpur Businesses',
    heroDesc:
      'Your company launched a new service, but an AI-generated summary still links to the old one. I review what a visitor can verify from that link and where the trail breaks.',
    cardSub: 'GEO Consultant • Serving Rangpur',
    cardBadge: 'Technical GEO',
    capabilities: ['Citation Tracing', 'Accessibility Review', 'Duplicate Content', 'CMS Fixes', 'Retesting'],
    introTitle: 'Start with the exact result that looks wrong',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Generative Engine Optimization consultant in Dhaka serving Rangpur remotely. My CMS development work helps me investigate problems across content, templates and navigation.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'AI citation tracing',
        desc: 'I save the question, response date and visible references. I check whether each linked page actually supports the statement.',
        featured: true,
      },
      {
        num: '02',
        title: 'Source accessibility review',
        desc: 'I check redirects, public access, internal links and pages that hide essential details behind interactions.',
      },
      {
        num: '03',
        title: 'Duplicate content analysis',
        desc: 'I compare current pages with archived copies, outdated PDFs and older service descriptions.',
      },
      {
        num: '04',
        title: 'CMS implementation',
        desc: 'I can update shared components, replace broken links and organize related material around a maintained page.',
      },
      {
        num: '05',
        title: 'Retesting',
        desc: 'I repeat a defined sample and report corrected, unchanged and variable results separately.',
      },
    ],
    callout1Eyebrow: 'LEGACY DOCUMENTS',
    callout1Title: 'An old service name still appears in search',
    callout1Desc:
      'Imagine a Rangpur repair shop that stopped selling parts. Its navigation changed, but an old supplier PDF still advertises retail stock. I’d check the PDF and current page together, then suggest a correction without assuming the file caused every inaccurate result.',
    callout2Eyebrow: 'TRANSPARENT REPORTING',
    callout2Title: 'What the technical report includes',
    callout2Desc:
      'Each issue has a URL, observed evidence, a proposed fix and a verification step. When a system provides no source, the report marks the attribution as unknown.',
    costTitle: 'How much does GEO cost in Rangpur?',
    costDesc:
      'Start with a single disputed claim. I’ll estimate a sitewide audit separately if we find evidence of a template issue or a large archive of outdated material.',
    processDesc:
      'Send the exact wording and a public URL. I’ll recreate the search where possible, document the evidence and agree on changes before editing your site.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Rangpur business?',
        a: 'Ask for a finding that separates an observed website issue from a theory about an AI response. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you fix a citation on a third-party page?',
        a: 'I can prepare a documented correction request. The publisher decides whether to change the page.',
      },
      {
        q: '03. Do I need a special AI file or schema?',
        a: 'I won’t prescribe extra files by default. I start with accessible content and check whether existing markup reflects what the page says.',
      },
      {
        q: '04. When will AI search change its description?',
        a: 'I can confirm when a site fix is live. External services control when their responses change and may give different answers across tests.',
      },
    ],
    ctaTitle: 'Show me the reference you’re concerned about',
    ctaDesc: 'Send the question and a screenshot with private details removed.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'GEO SERVICES • MYMENSINGH',
    breadcrumb: 'GEO Expert for Mymensingh',
    seoTitle: 'GEO for Mymensingh | Research & Professional Profiles',
    metaDesc:
      'Help people verify your publications, professional role and affiliations. Get an AI visibility audit for your Mymensingh practice or institution.',
    h1Lead: 'GEO for Mymensingh',
    h1Accent: 'Researchers and Consultants',
    heroDesc:
      'If two professionals share a name, can a prospective collaborator tell whose work they’re reading? I review how public sources connect your name to your specialty and publications.',
    cardSub: 'GEO Consultant • Serving Mymensingh',
    cardBadge: 'Research & Profiles',
    capabilities: ['Affiliation Audits', 'Publication Review', 'Expert Profiles', 'Institutional Content', 'AI Attribution'],
    introTitle: 'Make professional credit easy to check',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Generative Engine Optimization consultant. I work remotely with Mymensingh educators, researchers and professional teams on accurate public profiles.',
    servicesTitle: 'What my GEO service covers',
    services: [
      {
        num: '01',
        title: 'Name and affiliation audit',
        desc: 'I compare initials, name variants and current roles across professional biographies and institutional pages.',
        featured: true,
      },
      {
        num: '02',
        title: 'Publication review',
        desc: 'I check source links, dates and author credits against public records supplied by your team.',
      },
      {
        num: '03',
        title: 'Expert profile writing',
        desc: 'I connect each approved specialty to a relevant project, publication or professional activity.',
      },
      {
        num: '04',
        title: 'Institutional content strategy',
        desc: 'I plan links between departments, project pages and author profiles so readers can follow the evidence.',
      },
      {
        num: '05',
        title: 'AI attribution checks',
        desc: 'I sample questions about your work and record whether the right author, institution and publication appear together.',
      },
    ],
    callout1Eyebrow: 'ROLE TIMELINES',
    callout1Title: 'A former affiliation appears as a current role',
    callout1Desc:
      'A paper may correctly list the institution where a researcher worked years ago. I’d preserve that historical credit and add a dated current role to the public profile, with links that clarify the timeline.',
    callout2Eyebrow: 'EVIDENCE RECORD',
    callout2Title: 'An evidence record for your team',
    callout2Desc:
      'You’ll get a list of names, roles, publications and source links checked. Any unresolved identity match stays open until a designated reviewer confirms it.',
    costTitle: 'How much does GEO cost in Mymensingh?',
    costDesc:
      'A single professional profile is a focused project. A department directory needs a larger sample, a shared editorial standard and time for staff approvals.',
    processDesc:
      'We’ll select public records, verify the preferred name and compare a few discovery questions. After your review, I’ll deliver revised profile copy and a checklist for future changes.',
    faqs: [
      {
        q: '01. How do I choose the best GEO expert for my Mymensingh business?',
        a: 'Ask for a profile example with verified sources and a clear process for resolving ambiguous names. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do I need to share private records?',
        a: 'No. Public biographies, publication links and approved professional details are enough for the initial review.',
      },
      {
        q: '03. Can you make an AI service credit my paper?',
        a: 'I can check attribution, improve source links and document errors. I can’t require a service to cite a paper.',
      },
      {
        q: '04. Can this work for an entire institute?',
        a: 'Yes. We can pilot one department and review the findings before extending the work to other teams.',
      },
    ],
    ctaTitle: 'Which project should people associate with your name?',
    ctaDesc: 'Send your public profile and a publication or project you want readers to verify.',
  },
};

export default function DivisionGeoExpertPage({ divisionKey, navigate }) {
  const data = GEO_DIVISION_PAGES[divisionKey] || GEO_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.geo-div-anim', {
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
            className="geo-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              <div className="geo-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="geo-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="geo-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="geo-div-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 geo-div-anim">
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
                      GEO·AI
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Citation Ready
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
          <div className="lg:col-span-5 geo-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR GEO CONSULTANT
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 geo-div-anim">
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

      {/* 03 — WHAT MY GEO SERVICE COVERS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="geo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                GENERATIVE ENGINE OPTIMIZATION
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
                className={`geo-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — TWO SCENARIO & EVIDENCE CALLOUTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CircleBox
            overlayClass="bg-volt/10"
            className="geo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
            className="geo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="geo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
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
              View My Work ↗
            </CircleButton>
          </div>

          <CircleBox
            as="article"
            overlayClass="bg-volt/10"
            className="geo-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
                  Explore my portfolio for this project spanning SEO, answer engine optimization
                  and generative engine optimization.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <CircleButton
                    type="button"
                    onClick={() => navigate('works')}
                    overlayClass="bg-volt-deep text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                  >
                    View My Work ↗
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
            className="geo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
            className="geo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
        <div className="geo-div-anim mb-8">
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
                className={`geo-div-anim rounded-2xl border transition-colors ${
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
        <div className="geo-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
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
              Discuss My Website ↗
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
