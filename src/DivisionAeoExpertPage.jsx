import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const AEO_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'AEO SERVICES • DHAKA, BANGLADESH',
    breadcrumb: 'AEO Expert in Dhaka',
    seoTitle: 'AEO Expert in Dhaka | Ecommerce & Local Search',
    metaDesc:
      'Hire Md Toufik Hasan for Answer Engine Optimization in Dhaka. Give shoppers clear answers about product options, availability, delivery and returns.',
    h1Lead: 'AEO Expert in Dhaka for',
    h1Accent: 'Ecommerce Brands',
    heroDesc:
      'Can I exchange this size at your store? If your product page says one thing and your return policy says another, both shoppers and search tools have to guess.',
    cardSub: 'AEO Consultant • Dhaka, Bangladesh',
    cardBadge: 'Ecommerce & Local',
    capabilities: ['Question Research', 'Product Page AEO', 'Shopify & Woo', 'Structured Data', 'AI Search Checks'],
    introTitle: 'Start with the questions that delay a purchase',
    introDesc:
      'I’m Md Toufik Hasan, a freelance AEO consultant based in Dhaka. I use Answer Engine Optimization to make your product facts easy to find, understand and verify, from the first search to the final order.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Customer question research',
        desc: 'I group public reviews and anonymized support questions by purchase decision, including fit, stock and delivery.',
        featured: true,
      },
      {
        num: '02',
        title: 'Product page optimization',
        desc: 'I put the short answer beside the relevant choice and link to the full policy where exceptions matter.',
      },
      {
        num: '03',
        title: 'Shopify and WooCommerce audits',
        desc: 'I compare what customers see on products, collections and help pages, including mobile views.',
      },
      {
        num: '04',
        title: 'Structured data review',
        desc: 'I check whether existing product markup matches the visible price, currency and availability.',
      },
      {
        num: '05',
        title: 'AI search visibility checks',
        desc: 'I record how selected questions appear in Google AI Overviews and ChatGPT search when available, including any incorrect answers.',
      },
    ],
    callout1Eyebrow: 'EXCHANGE & BRANCH POLICY',
    callout1Title: 'Can I exchange an online order in Dhanmondi?',
    callout1Desc:
      'For a retailer that allows it, a useful answer names the eligible branch, exchange window, proof of purchase and exclusions. I’d confirm those details with the owner and reuse one policy across product pages.',
    callout2Eyebrow: 'DELIVERABLES & VERIFICATION',
    callout2Title: 'What you’ll be able to check',
    callout2Desc:
      'You’ll receive a question list, revised product copy and a record of conflicting statements. We can compare repeat support questions and organic purchases alongside sampled AI mentions.',
    costTitle: 'How much does AEO cost in Dhaka?',
    costDesc:
      'Start with one category and its return policy. I’ll quote shared template fixes separately from rewriting individual products so you can see where the budget goes.',
    processDesc:
      'We’ll select the products generating the most questions, agree on the policy wording and check the live pages. I’ll repeat the same sample searches after publication and note what changed.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Dhaka business?',
        a: 'Ask for a product-page example that shows the original question, verified answer and how they measured it. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Is AEO different from ecommerce SEO?',
        a: 'They overlap. SEO helps people discover the product. My AEO work focuses on whether the page answers a precise buying question accurately.',
      },
      {
        q: '03. Can you guarantee a Google AI Overview citation?',
        a: 'No. I can improve the source page and record whether it appears in a defined sample of searches. Google decides what it displays.',
      },
      {
        q: '04. Do you need access to customer conversations?',
        a: 'A short list of recurring questions with identifying details removed is enough to begin.',
      },
    ],
    ctaTitle: 'Which question keeps interrupting checkout?',
    ctaDesc: 'Send a product link and the question your team answers every day.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'AEO SERVICES • CHATTOGRAM',
    breadcrumb: 'AEO Expert for Chattogram',
    seoTitle: 'AEO for Chattogram | Freight & B2B Search',
    metaDesc:
      'Work with Md Toufik Hasan on AEO for Chattogram logistics and supply businesses. Clarify service coverage, quote requirements and product specifications.',
    h1Lead: 'AEO Consultant for Chattogram',
    h1Accent: 'Suppliers and Freight Teams',
    heroDesc:
      'What does your quote include? A buyer comparing three suppliers needs to see the limits of each offer before sending shipment details.',
    cardSub: 'AEO Specialist • Serving Chattogram',
    cardBadge: 'Freight & B2B',
    capabilities: ['B2B Questions', 'Freight Content', 'Spec Tables', 'Identity Review', 'AI Answer Audits'],
    introTitle: 'Make scope clear before the quote',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based Answer Engine Optimization specialist working remotely with Chattogram businesses. I turn technical sales material into web answers your sales team can stand behind.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'B2B question research',
        desc: 'I organize questions by buyer role so a procurement officer and a first-time shipper can each find the right details.',
        featured: true,
      },
      {
        num: '02',
        title: 'Freight service content',
        desc: 'I separate transport, handling and optional services and identify the information needed to price each job.',
      },
      {
        num: '03',
        title: 'Specification tables',
        desc: 'I bring model numbers, grades and units into readable tables with links to approved technical sheets.',
      },
      {
        num: '04',
        title: 'Business identity review',
        desc: 'I compare the names and service descriptions on your website, brochures and public profiles.',
      },
      {
        num: '05',
        title: 'AI answer audits',
        desc: 'I check whether sampled search answers confuse your sales office with a warehouse or imply coverage you don’t provide.',
      },
    ],
    callout1Eyebrow: 'ROUTE BOUNDARIES',
    callout1Title: 'Does the quote cover delivery beyond Chittagong?',
    callout1Desc:
      'An effective answer explains where the included route ends, which destinations require a separate price and what the buyer should send. I’d place it next to the route details and link to the quotation process.',
    callout2Eyebrow: 'VERIFIED BOUNDARIES',
    callout2Title: 'A sales-ready answer library',
    callout2Desc:
      'Your team gets a list of verified service boundaries and revised page sections. We’ll review whether incoming requests include the route, cargo and volume your sales team needs.',
    costTitle: 'How much does AEO cost in Chattogram?',
    costDesc:
      'One service line can be reviewed on its own. A multilingual catalog or multiple routes require additional research and sign-off from your operations team.',
    processDesc:
      'We’ll review a redacted proposal, identify what customers misunderstand and draft the first service page. Your team approves the terms before I check the published wording.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Chittagong business?',
        a: 'Ask for a before-and-after example of a complex service explained without losing its exclusions. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Should we publish all our rates?',
        a: 'No. When prices vary, explain what affects the estimate and what a buyer needs to provide for a quote.',
      },
      {
        q: '03. Can you help with both Chattogram and Chittagong searches?',
        a: 'Yes. I’ll test both spellings and keep the underlying business details consistent on one authoritative page.',
      },
      {
        q: '04. Can an AI system still get a service area wrong?',
        a: 'Yes. I’ll track the specific error and look for public sources that may be contributing to it.',
      },
    ],
    ctaTitle: 'What do you have to clarify after every quote?',
    ctaDesc: 'Share one public service page and a recurring buyer question.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'AEO SERVICES • RAJSHAHI',
    breadcrumb: 'AEO Expert for Rajshahi',
    seoTitle: 'AEO Services for Rajshahi | Education & Admissions',
    metaDesc:
      'Keep admission dates, fees and course requirements easy to verify. Get an AEO content review for your Rajshahi institute from Md Toufik Hasan.',
    h1Lead: 'Answer Engine Optimization for',
    h1Accent: 'Rajshahi Educators',
    heroDesc:
      'A search for the next intake can lead a student to a notice from last year. I help institutes make the current answer clear even when an older link is still circulating.',
    cardSub: 'AEO Consultant • Serving Rajshahi',
    cardBadge: 'Edu & Admissions',
    capabilities: ['Student Questions', 'Course Comparisons', 'Notice Updates', 'Answer Writing', 'AI Result Checks'],
    introTitle: 'One course, several batches, one current answer',
    introDesc:
      'I’m Md Toufik Hasan, a freelance AEO consultant in Dhaka serving Rajshahi remotely. I plan course content around the decisions students make before registering.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Student question research',
        desc: 'I group inquiries about eligibility, fees, timetables and deadlines by course and intake.',
        featured: true,
      },
      {
        num: '02',
        title: 'Course comparison pages',
        desc: 'I pair the differences students ask about most, such as class hours, teaching format and assessments.',
      },
      {
        num: '03',
        title: 'Admission notice updates',
        desc: 'I add visible publication dates, label closed intakes and link earlier announcements to the current schedule.',
      },
      {
        num: '04',
        title: 'On-page answer writing',
        desc: 'I give each important question a short, staff-approved response followed by the conditions students need.',
      },
      {
        num: '05',
        title: 'AI result checks',
        desc: 'I test date-specific searches and record when a result refers to an expired intake.',
      },
    ],
    callout1Eyebrow: 'BATCH DEADLINES',
    callout1Title: 'Can I join the weekend batch after classes start?',
    callout1Desc:
      'The answer may depend on the course. I’d state the approved joining deadline beside the batch name and explain who can confirm an exception. A general FAQ should point back to that schedule.',
    callout2Eyebrow: 'ENROLLMENT ACCURACY',
    callout2Title: 'Check accuracy across an enrollment cycle',
    callout2Desc:
      'I’ll compare sampled answers before and after the deadline, then flag pages that still invite applications for a closed intake.',
    costTitle: 'How much does AEO cost in Rajshahi?',
    costDesc:
      'A single intake review can start with one course and its announcements. Multiple departments need additional time to reconcile dates and confirm who approves updates.',
    processDesc:
      'We’ll map the next intake, check older search results and publish revised answers. Before enrollment closes, your staff will have a checklist for retiring the offer.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Rajshahi business?',
        a: 'Ask for a plan for keeping a course answer accurate after a deadline passes. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Should we delete old admission notices?',
        a: 'Only after checking their purpose. Useful historical records can stay with a prominent year, closed status and link to current admissions.',
      },
      {
        q: '03. Can we begin with our existing PDF?',
        a: 'Yes. I’ll extract key facts for the public page and keep the approved document accessible for anyone who needs the full notice.',
      },
      {
        q: '04. Can you measure applications from AI answers?',
        a: 'We can review identifiable referrals and application data where available. A mention alone can’t establish that an application came from it.',
      },
    ],
    ctaTitle: 'When is the next admission deadline?',
    ctaDesc:
      'Send the course page and latest public notice. I’ll show you where a student might see conflicting dates.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'AEO SERVICES • KHULNA',
    breadcrumb: 'AEO Expert for Khulna',
    seoTitle: 'AEO Consultant for Khulna | Tourism & Local Search',
    metaDesc:
      'Help visitors verify tour departures, transfers and fares. Md Toufik Hasan reviews itinerary content and AI search answers for Khulna travel businesses.',
    h1Lead: 'AEO for Khulna',
    h1Accent: 'Travel and Tour Businesses',
    heroDesc:
      'A guest can choose the right trip and still turn up at the wrong place. I make departure details, pickup options and fare conditions easier to verify before booking.',
    cardSub: 'AEO Consultant • Serving Khulna',
    cardBadge: 'Tourism & Travel',
    capabilities: ['Travel Queries', 'Itinerary AEO', 'Local Checks', 'Package Clarity', 'AI Search Review'],
    introTitle: 'Write for the traveler comparing two trips',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Answer Engine Optimization consultant based in Dhaka. I support Khulna operators remotely by checking itineraries against the questions travelers actually ask.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Travel query research',
        desc: 'I separate planning questions about duration and price from departure-day questions about directions and timing.',
        featured: true,
      },
      {
        num: '02',
        title: 'Itinerary optimization',
        desc: 'I connect each time, meeting point and transfer fee to the departure it belongs to.',
      },
      {
        num: '03',
        title: 'Local information checks',
        desc: 'I compare office locations, pickup points and embarkation details across public pages.',
      },
      {
        num: '04',
        title: 'Package comparisons',
        desc: 'I make private and group pricing easy to distinguish and keep optional extras beside the advertised fare.',
      },
      {
        num: '05',
        title: 'AI search review',
        desc: 'I sample questions about trip inclusions and compare any displayed answers with the current itinerary.',
      },
    ],
    callout1Eyebrow: 'TRANSFER & PICKUP',
    callout1Title: 'Is the transfer from Khulna to Mongla included?',
    callout1Desc:
      'If only some packages include a transfer, I’d name those packages in the first sentence. A table below can show pickup points and the separate cost for other guests once your team confirms it.',
    callout2Eyebrow: 'MAINTAINABLE GUIDES',
    callout2Title: 'A departure guide your team can maintain',
    callout2Desc:
      'You’ll receive a set of revised answers and a list of the pages that reference each departure detail. That gives staff a starting point whenever a schedule changes.',
    costTitle: 'How much does AEO cost in Khulna?',
    costDesc:
      'A single tour and its pickup guide can form the first phase. Additional routes, languages and booking providers affect the review time.',
    processDesc:
      'We’ll compare an itinerary with the confirmation instructions, agree on accurate wording and test a traveler’s questions from the search page through to booking.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Khulna business?',
        a: 'Ask for a real example of handling two packages with different inclusions. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you help with voice-style questions?',
        a: 'Yes. I’ll test natural questions such as “Where do I board?” and make the answer specific to the trip rather than the company address.',
      },
      {
        q: '03. Do we need a separate FAQ page?',
        a: 'Only if several trips share the same answer. Trip-specific details are usually easiest to find beside the itinerary.',
      },
      {
        q: '04. What happens when a departure changes at short notice?',
        a: 'Update the main itinerary and notify booked guests directly. Search results may still show earlier information.',
      },
    ],
    ctaTitle: 'Which trip detail causes the most confusion?',
    ctaDesc: 'Send your itinerary and the question your guide heard most recently.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'AEO SERVICES • BARISHAL',
    breadcrumb: 'AEO Expert for Barishal',
    seoTitle: 'Local AEO for Barishal | Business Information Audit',
    metaDesc:
      'Help customers verify opening hours, delivery areas and service options. Get a local AEO review for your Barishal shop from Md Toufik Hasan.',
    h1Lead: 'Local AEO Services for',
    h1Accent: 'Barishal Businesses',
    heroDesc:
      'Your shop closes at eight. Do you also accept pickup orders until eight? I help customers find the difference before they travel.',
    cardSub: 'AEO Consultant • Serving Barishal',
    cardBadge: 'Local Audit',
    capabilities: ['Local Questions', 'Profile Checks', 'Service Areas', 'Voice Search', 'AI Answer Review'],
    introTitle: 'Small details decide whether someone makes the trip',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Answer Engine Optimization consultant based in Dhaka. I work remotely with Barishal businesses to resolve conflicting information across websites and public listings.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Local question research',
        desc: 'I group the questions staff hear about opening hours, appointments, pickup and service areas.',
        featured: true,
      },
      {
        num: '02',
        title: 'Business profile checks',
        desc: 'I compare public listing details with your approved contact information and operating schedule.',
      },
      {
        num: '03',
        title: 'Service area content',
        desc: 'I explain where you travel, when a charge applies and how customers can check an address.',
      },
      {
        num: '04',
        title: 'Voice search content',
        desc: 'I write direct answers to conversational questions and put exceptions in the same paragraph.',
      },
      {
        num: '05',
        title: 'Local AI answer review',
        desc: 'I check a sample of public results for old addresses, incorrect opening days or confusion between branches.',
      },
    ],
    callout1Eyebrow: 'PICKUP WINDOWS',
    callout1Title: 'Can I pick up an order after work?',
    callout1Desc:
      'A Barisal bakery might stay open after its order desk closes. I’d publish the last order time, collection window and holiday exceptions separately, using the times the owner confirms.',
    callout2Eyebrow: 'CONFLICT LOG',
    callout2Title: 'A practical record of what needs updating',
    callout2Desc:
      'You’ll receive a list of conflicting details, where each one appeared and who can correct it. We can then review whether staff still get calls about the same issue.',
    costTitle: 'How much does AEO cost in Barishal?',
    costDesc:
      'Start with one location and the five questions that cause the most confusion. Extra branches or old listings can be scoped separately.',
    processDesc:
      'We’ll verify your hours and service rules, update the pages you control and flag external listings that require a correction request.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Barisal business?',
        a: 'Ask for a comparison of your website, business profile and current service terms. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do you cover both Barishal and Barisal searches?',
        a: 'Yes. I’ll sample both spellings and use your preferred business name consistently across the site.',
      },
      {
        q: '03. Can you correct an AI answer directly?',
        a: 'I can revise the information you control and flag other sources. I can’t dictate when an external system updates its answer.',
      },
      {
        q: '04. Is this useful for a home service business?',
        a: 'Yes. Customers may care more about coverage, visit charges and appointment windows than a storefront address.',
      },
    ],
    ctaTitle: 'What do people ask before they leave home?',
    ctaDesc: 'Send your public listing and the detail customers keep getting wrong.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'AEO SERVICES • SYLHET',
    breadcrumb: 'AEO Expert for Sylhet',
    seoTitle: 'AEO Expert for Sylhet | Local & Overseas Search',
    metaDesc:
      'Make venue packages, booking terms and consultation times clear to families in Sylhet and abroad. Get an AEO content audit from Md Toufik Hasan.',
    h1Lead: 'AEO for Sylhet Businesses Serving',
    h1Accent: 'Customers Abroad',
    heroDesc:
      'A family planning from two countries needs one answer about the deposit, the date and what the package includes. I help you publish terms everyone can check.',
    cardSub: 'AEO Consultant • Serving Sylhet',
    cardBadge: 'Local & Diaspora',
    capabilities: ['Intl Questions', 'Package Audits', 'Booking Policies', 'Bilingual Review', 'AI Visibility'],
    introTitle: 'Write answers people can forward',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based Answer Engine Optimization consultant working remotely with Sylhet businesses. I plan content for the person comparing options abroad and the relative confirming details locally.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'International question research',
        desc: 'I compare the questions remote planners ask with the concerns visitors raise during an in-person viewing.',
        featured: true,
      },
      {
        num: '02',
        title: 'Package content audits',
        desc: 'I check whether guest limits, optional extras and price units appear together on each offer.',
      },
      {
        num: '03',
        title: 'Booking policy writing',
        desc: 'I separate a request, a temporary hold and a confirmed reservation using your actual terms.',
      },
      {
        num: '04',
        title: 'Bilingual content review',
        desc: 'Where you provide approved translations, I compare amounts, dates and conditions across language versions.',
      },
      {
        num: '05',
        title: 'AI visibility checks',
        desc: 'I test a consistent set of questions and note any differences in answers, cited sources and booking details.',
      },
    ],
    callout1Eyebrow: 'VIEWINGS VS DEPOSITS',
    callout1Title: 'Does a venue viewing hold the wedding date?',
    callout1Desc:
      'If your policy requires a separate deposit, the viewing page should say so beside the appointment button. I’d link to the full terms and explain which confirmation the family should expect.',
    callout2Eyebrow: 'ACCURACY CHECKS',
    callout2Title: 'See which terms are being lost',
    callout2Desc:
      'I’ll give you a comparison of the published policy, sampled answers and the questions still coming through to staff. We’ll prioritize mistakes that change a booking decision.',
    costTitle: 'How much does AEO cost in Sylhet?',
    costDesc:
      'A review of one venue package can be a focused project. Multiple markets, languages or separate booking platforms require more checks.',
    processDesc:
      'We’ll use one recent booking journey with private details removed. I’ll check the package, calendar and confirmation language, then draft consistent wording for your approval.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Sylhet business?',
        a: 'Ask for an example of keeping a booking condition accurate when an answer is read out of context. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you optimize for UK-based customers?',
        a: 'I can research questions from that audience and test representative wording. Search results vary by location, account and timing.',
      },
      {
        q: '03. Can you help with time zones?',
        a: 'Yes. I’ll label the time zone used for deadlines and check whether scheduling instructions explain which time a guest sees.',
      },
      {
        q: '04. How do we know whether an AI mention helped?',
        a: 'We can compare referrals, booking inquiries and customer-reported discovery where available. I’ll keep unverified mentions separate.',
      },
    ],
    ctaTitle: 'Which booking term needs a clearer answer?',
    ctaDesc: 'Send the package and the question that keeps coming back from overseas.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'AEO SERVICES • RANGPUR',
    breadcrumb: 'AEO Expert for Rangpur',
    seoTitle: 'AEO Audit for Rangpur | Technical SEO & AI Visibility',
    metaDesc:
      'Find missing, outdated or hard-to-read answers on your Rangpur business website. Get a prioritized AEO audit and a practical list of fixes.',
    h1Lead: 'Technical AEO Consultant for',
    h1Accent: 'Rangpur Businesses',
    heroDesc:
      'Your team updated a product specification, but search results still show the old figure. I investigate which public pages carry it and what your team can fix.',
    cardSub: 'AEO Specialist • Serving Rangpur',
    cardBadge: 'Technical AEO',
    capabilities: ['Visibility Audits', 'Technical SEO', 'Consistency Review', 'Structured Data', 'WordPress Fixes'],
    introTitle: 'Trace the answer back to its source',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Answer Engine Optimization specialist in Dhaka serving Rangpur remotely. My CMS development background helps me check both the wording and how the website publishes it.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Answer visibility audit',
        desc: 'I record a sample of questions, results, dates and cited pages so we have a baseline to revisit.',
        featured: true,
      },
      {
        num: '02',
        title: 'Technical SEO checks',
        desc: 'I review page access, canonical links and internal navigation on the URLs that should answer those questions.',
      },
      {
        num: '03',
        title: 'Content consistency review',
        desc: 'I compare visible copy, old downloads and duplicate listings to locate competing versions of a fact.',
      },
      {
        num: '04',
        title: 'Structured data audit',
        desc: 'I flag markup that describes a different product or offer from the one the visitor sees.',
      },
      {
        num: '05',
        title: 'WordPress implementation',
        desc: 'I can revise shared templates so a corrected detail appears consistently across relevant views.',
      },
    ],
    callout1Eyebrow: 'VERSION & PDF CONFLICTS',
    callout1Title: 'Which pump model has the updated capacity?',
    callout1Desc:
      'For a Rangpur equipment dealer, I’d check whether an older PDF uses a similar model name. I’d show the exact model code beside the verified figure and label the older sheet with its applicable version.',
    callout2Eyebrow: 'REPRODUCIBLE FIX LIST',
    callout2Title: 'A fix list your developer can reproduce',
    callout2Desc:
      'Each finding includes a public URL, the conflicting answer, the proposed correction and a retest. I’ll separate verified website issues from possible explanations for an external answer.',
    costTitle: 'How much does AEO cost in Rangpur?',
    costDesc:
      'A single product investigation can start with a handful of URLs. Sitewide templates and large catalogs need a broader sample. I can price implementation separately from diagnosis.',
    processDesc:
      'Send the question and the result you saw. I’ll verify the source material, review competing pages and repeat the check after the approved correction goes live.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Rangpur business?',
        a: 'Ask for a sample issue that includes evidence, a proposed fix and a retest. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Does adding schema guarantee a citation?',
        a: 'No. I use relevant structured data to describe visible content accurately. No markup guarantees inclusion.',
      },
      {
        q: '03. Do you need admin access to start?',
        a: 'A public URL and screenshot with private information hidden are enough for a first review. Implementation may require appropriate access later.',
      },
      {
        q: '04. How quickly can the answer change?',
        a: 'I can verify the live page after a fix. External systems decide when to revisit it and what to display.',
      },
    ],
    ctaTitle: 'Show me the answer you want investigated',
    ctaDesc: 'Share the public source and the incorrect detail. I’ll identify the first place to check.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'AEO SERVICES • MYMENSINGH',
    breadcrumb: 'AEO Expert for Mymensingh',
    seoTitle: 'AEO for Mymensingh | Clinic & Education Directories',
    metaDesc:
      'Make public schedules, office contacts and admission notices easier to verify. Get an AEO review for your Mymensingh clinic or institute.',
    h1Lead: 'AEO Services for Mymensingh',
    h1Accent: 'Clinics and Institutes',
    heroDesc:
      'A clinic can be open on Thursday even when a particular specialist is away. I organize public schedules so readers can see which information applies to their visit.',
    cardSub: 'AEO Consultant • Serving Mymensingh',
    cardBadge: 'Clinics & Edu',
    capabilities: ['Directory Audits', 'Location Content', 'Education Updates', 'CMS Templates', 'AI Monitoring'],
    introTitle: 'Keep a change in one place from becoming three different answers',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Answer Engine Optimization consultant. I work remotely with Mymensingh teams to make frequently updated public information easier to check.',
    servicesTitle: 'What My AEO Service Covers',
    services: [
      {
        num: '01',
        title: 'Directory audits',
        desc: 'I compare department listings with individual profiles and flag different hours or contact numbers.',
        featured: true,
      },
      {
        num: '02',
        title: 'Location-specific content',
        desc: 'I put the branch, day and appointment channel together so a copied answer still identifies the right location.',
      },
      {
        num: '03',
        title: 'Education content updates',
        desc: 'I label notices by intake and link older material to the current admission instructions.',
      },
      {
        num: '04',
        title: 'CMS template review',
        desc: 'I identify fields that can be maintained centrally instead of being retyped across multiple pages.',
      },
      {
        num: '05',
        title: 'AI answer monitoring',
        desc: 'I compare sampled public answers with staff-approved schedules and note which source each result cites, if any.',
      },
    ],
    callout1Eyebrow: 'BRANCH & DESK CLARITY',
    callout1Title: 'Which number should a visitor call on Thursday?',
    callout1Desc:
      'For a visiting specialist at two branches, I’d list each day beside the applicable branch and desk number. A visible verification date tells staff when the information was last checked.',
    callout2Eyebrow: 'PRIVACY-SAFE CHECKS',
    callout2Title: 'Measure accuracy without collecting private records',
    callout2Desc:
      'We can track mismatches across public pages and count how many sample questions lead to the correct desk. No patient files or student records are needed for this review.',
    costTitle: 'How much does AEO cost in Mymensingh?',
    costDesc:
      'Begin with one department and its busiest public profiles. If the issue repeats across branches, I’ll estimate a shared template change separately from manual edits.',
    processDesc:
      'Choose a staff member to confirm public details. I’ll trace one update across the site, recommend a reliable source for each field and leave a review checklist for future changes.',
    faqs: [
      {
        q: '01. How do I choose the best AEO expert for my Mymensingh business?',
        a: 'Ask for a demonstration of how one timetable change will be checked across every relevant page. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do you write medical advice?',
        a: 'This service covers public administrative information such as schedules, locations and contact details. Clinical content should come from an appropriately qualified reviewer.',
      },
      {
        q: '03. Can you keep an archive of past admission notices?',
        a: 'Yes. I can organize notices by year and add clear links to current requirements without erasing historical records.',
      },
      {
        q: '04. Can you check answers on more than one search platform?',
        a: 'Yes. We’ll agree on the questions and platforms first. I’ll date each observation and mark cases where no answer appeared.',
      },
    ],
    ctaTitle: 'Which update is hardest to keep consistent?',
    ctaDesc: 'Send a public profile or schedule. I’ll map where its details appear and how they can stay aligned.',
  },
};

export default function DivisionAeoExpertPage({ divisionKey, navigate }) {
  const data = AEO_DIVISION_PAGES[divisionKey] || AEO_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.aeo-div-anim', {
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
            className="aeo-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              <div className="aeo-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="aeo-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="aeo-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="aeo-div-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 aeo-div-anim">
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
                      AEO·GEO
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Answer Ready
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
          <div className="lg:col-span-5 aeo-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR AEO CONSULTANT
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 aeo-div-anim">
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

      {/* 03 — WHAT MY AEO SERVICE COVERS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="aeo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                ANSWER ENGINE OPTIMIZATION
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
                className={`aeo-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — TWO SCENARIO & VERIFICATION CALLOUTS */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CircleBox
            overlayClass="bg-volt/10"
            className="aeo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
            className="aeo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
          <div className="aeo-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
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
            className="aeo-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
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
                  My portfolio includes NeuralPath Search Growth, a project covering search engine
                  optimization (SEO), answer engine optimization (AEO) and generative engine
                  optimization (GEO).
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
            className="aeo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
            className="aeo-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
        <div className="aeo-div-anim mb-8">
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
                className={`aeo-div-anim rounded-2xl border transition-colors ${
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
        <div className="aeo-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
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
