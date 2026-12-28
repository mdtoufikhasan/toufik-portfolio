import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const WIX_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'WIX DEVELOPMENT • DHAKA, BANGLADESH',
    breadcrumb: 'Wix Developer in Dhaka',
    seoTitle: 'Wix Developer in Dhaka for Creative Businesses | TOUFIK',
    metaDesc:
      'Hire Md Toufik Hasan in Dhaka for Figma to Wix Studio development, portfolio website design, Wix CMS, client booking setup, and SEO.',
    h1Lead: 'Wix Developer in Dhaka for',
    h1Accent: 'Creative Businesses',
    heroDesc:
      'A client asks, “Have you done anything like this before?” Give them a link to your most relevant project, with a way to book a conversation while it’s still fresh.',
    cardSub: 'Wix Studio Developer • Dhaka, Bangladesh',
    cardBadge: 'Creative & Studio',
    capabilities: ['Figma to Wix Studio', 'Portfolio Design', 'Wix CMS', 'Booking Setup', 'Wix SEO'],
    introTitle: 'Make every project easy to pitch',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer in Dhaka. I work with creative teams, architects and independent consultants who need their website to explain the work behind the images.',
    servicesTitle: 'Wix Website Design and Development for Dhaka',
    services: [
      {
        num: '01',
        title: 'Figma to Wix Studio',
        desc: 'I translate your design into layouts that hold up when a long project name wraps or a portrait photo replaces a landscape shot.',
        featured: true,
      },
      {
        num: '02',
        title: 'Portfolio website design',
        desc: 'Let visitors browse by industry or service, then open a case study that explains your role and the work you delivered.',
      },
      {
        num: '03',
        title: 'Wix CMS development',
        desc: 'I build a project template with editable credits, images and captions so the next launch starts with your content.',
      },
      {
        num: '04',
        title: 'Booking setup',
        desc: 'Give prospective clients a choice between a short introductory call and a more detailed project discussion.',
      },
      {
        num: '05',
        title: 'Wix redesign and SEO',
        desc: 'I review page titles, image descriptions and internal links while simplifying navigation and keeping important project URLs in view.',
      },
    ],
    scenarioEyebrow: 'SHOWREEL & PITCHING',
    scenarioTitle: 'What should go on a showreel page?',
    scenarioDesc:
      'For a production house pitching a brand in Gulshan, I’d lead with a short preview and place the client brief, production credits and final deliverables below it. A link to similar campaigns gives the buyer a useful second stop.',
    projectDesc:
      'For this commercial production portfolio, I brought project imagery, motion and client booking together in Wix Studio.',
    costTitle: 'How much does a Wix website cost in Dhaka?',
    costDesc:
      'One reusable project layout keeps the first build affordable. A bespoke layout for every campaign takes longer. I’ll quote the design work separately from uploading your back catalog.',
    processDesc:
      'We’ll start with your hardest project to lay out. I’ll test its gallery on a phone, check the booking path and show your team how to publish the next project.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Dhaka business?',
        a: 'Ask for a finished project page on mobile and a demonstration of how your team will edit it. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I keep my existing Wix site while we redesign?',
        a: 'I’ll review your current editor and custom features first, then agree on a preview and publishing plan with you.',
      },
      {
        q: '03. Can I show different projects to different clients?',
        a: 'Yes. We can build selected-work pages for specific pitches. If a brief is confidential, we’ll discuss access restrictions before uploading it.',
      },
      {
        q: '04. What if I only have a PDF portfolio?',
        a: 'Send it with your original images. I’ll identify the strongest projects for web pages and keep the full PDF as an optional download.',
      },
    ],
    ctaTitle: 'Which project wins you the most calls?',
    ctaDesc: 'Send me that project and the type of client you want to reach next.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'WIX DEVELOPMENT • CHATTOGRAM',
    breadcrumb: 'Wix Developer for Chattogram',
    seoTitle: 'Wix Website Development for Chattogram Suppliers | TOUFIK',
    metaDesc:
      'Remote Wix and Wix Studio development for Chattogram suppliers. Build searchable CMS catalogs, custom Velo filters, and wholesale quote requests.',
    h1Lead: 'Wix Website Development for',
    h1Accent: 'Chattogram Suppliers',
    heroDesc:
      'When a buyer asks about a specific grade, model or pack size, send a product link that carries those details into the quote request.',
    cardSub: 'Wix Studio Developer • Serving Chattogram',
    cardBadge: 'B2B Catalogs',
    capabilities: ['Corporate Design', 'Wix CMS Catalogs', 'Velo Search', 'Wholesale Quotes', 'Redesign & SEO'],
    introTitle: 'A catalog your sales team can use during a call',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer based in Dhaka. I work remotely with businesses across Chattogram Division to turn technical sheets and trade brochures into pages customers can search and share.',
    servicesTitle: 'Wix Website Design and Development for Chattogram',
    services: [
      {
        num: '01',
        title: 'Corporate website design',
        desc: 'Introduce your facilities and services, then connect each capability to a product example or buyer document.',
        featured: true,
      },
      {
        num: '02',
        title: 'Wix CMS catalogs',
        desc: 'I structure model numbers, dimensions and materials as separate fields so buyers can compare products consistently.',
      },
      {
        num: '03',
        title: 'Custom Wix functionality',
        desc: 'For unusual search rules, I’ll assess whether a small Velo customization is needed to narrow results by model and application.',
      },
      {
        num: '04',
        title: 'Wholesale quote requests',
        desc: 'Pass the selected item code along with the required quantity and destination so the buyer can skip retyping product details.',
      },
      {
        num: '05',
        title: 'Redesign and SEO',
        desc: 'I replace vague category names with buyer terminology and map links from older pages to the correct products.',
      },
    ],
    scenarioEyebrow: 'PORT & SPARE PARTS',
    scenarioTitle: 'A spare parts inquiry from the port',
    scenarioDesc:
      'A Chittagong supplier may stock three seals that look identical. On mobile, I’d show the part number and diameter before the gallery. The buyer can check fit, open a drawing and request a price for the correct quantity.',
    projectDesc:
      'My Wix Studio work on this production portfolio connects a selected project with a booking action. A supplier site can use the same idea to connect a part with a quote.',
    costTitle: 'How much does a Wix website cost in Chattogram?',
    costDesc:
      'The main cost drivers are the condition of your product data and how many ways buyers need to filter it. Start with one product family and add more once the layout is proven.',
    processDesc:
      'Send two similar products and an actual buyer question. I’ll build a sample comparison, test the inquiry with your team and show staff how to add a new size.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Chittagong business?',
        a: 'Ask for a demonstration using two products that differ by a single specification. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I publish a catalog without public prices?',
        a: 'Yes. Product pages can show specifications and a quote action while your team handles trade terms directly.',
      },
      {
        q: '03. Can we keep the original documents?',
        a: 'Yes. I’ll put key figures on the page and link to the full technical sheet for procurement teams.',
      },
      {
        q: '04. Will our sales team need to edit the design?',
        a: 'For routine changes, staff can update the catalog records. I’ll show them where to change a specification or replace a file.',
      },
    ],
    ctaTitle: 'Send me two products buyers often mix up',
    ctaDesc: 'I’ll suggest what the page needs to show before someone requests a quote.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'WIX DEVELOPMENT • RAJSHAHI',
    breadcrumb: 'Wix Developer for Rajshahi',
    seoTitle: 'Wix Developer for Rajshahi Training Centers | TOUFIK',
    metaDesc:
      'Wix and Wix Studio development for Rajshahi training centers and small businesses. Course directories, admissions landing pages, and Wix CMS setup.',
    h1Lead: 'Wix Developer for',
    h1Accent: 'Rajshahi Training Centers',
    heroDesc:
      'A student who lands on last term’s announcement should still find the next class. I build course pages that keep schedules, fees and enrollment steps together.',
    cardSub: 'Wix Studio Developer • Serving Rajshahi',
    cardBadge: 'Training & Courses',
    capabilities: ['Landing Pages', 'Course Directories', 'Figma to Wix Studio', 'Wix CMS Setup', 'Redesign & SEO'],
    introTitle: 'Keep the course page useful between intakes',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer based in Dhaka. I work remotely with educators and small businesses in Rajshahi to turn recurring announcements into a website staff can maintain.',
    servicesTitle: 'Wix Website Design and Development for Rajshahi',
    services: [
      {
        num: '01',
        title: 'Wix landing page design',
        desc: 'Give an admissions campaign one focused page with the start date, format, fee and next step visible on a phone.',
        featured: true,
      },
      {
        num: '02',
        title: 'Course directory development',
        desc: 'Organize classes by level and subject so prospective students can narrow their options quickly.',
      },
      {
        num: '03',
        title: 'Figma to Wix Studio',
        desc: 'I adapt campaign artwork into responsive sections that leave space for longer course names and schedule changes.',
      },
      {
        num: '04',
        title: 'Wix CMS setup',
        desc: 'Keep permanent syllabus details separate from batch dates, instructor assignments and enrollment status.',
      },
      {
        num: '05',
        title: 'Website redesign and SEO',
        desc: 'I review old campaign URLs and add useful routes from past announcements to the current course.',
      },
    ],
    scenarioEyebrow: 'BATCH & INTAKE FLOW',
    scenarioTitle: 'A weekend class fills up. What happens next?',
    scenarioDesc:
      'For a Rajshahi coaching center, I’d keep the full batch visible with its status, offer the next open date and invite students to request an update. That makes an older shared link useful after admissions close.',
    projectDesc:
      'I designed this Wix Studio portfolio around work samples and a booking option. For a course site, a trial lesson can play the same role.',
    costTitle: 'How much does a Wix website cost in Rajshahi?',
    costDesc:
      'A single course page with one intake is a lean first release. Multiple branches, batch filters and separate registration steps increase the scope. I’ll price those additions individually.',
    processDesc:
      'We’ll build the next intake first, preview a closed batch and have a staff member publish a date change before the campaign starts.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Rajshahi business?',
        a: 'Ask for a walkthrough of what happens to an admissions link after the deadline. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can students compare weekday and weekend batches?',
        a: 'Yes. We can show class times, duration and fees together, with a separate enrollment action for each open option.',
      },
      {
        q: '03. Can you improve a page we already advertise?',
        a: 'Send the ad and landing page. I’ll compare their offer, date and wording and check how quickly a phone user can reach registration.',
      },
      {
        q: '04. Can I reuse the site for a short workshop?',
        a: 'Yes. A workshop can use the same course layout with a single date and a shorter signup path.',
      },
    ],
    ctaTitle: 'When does your next batch start?',
    ctaDesc: 'Send a current notice and the most common question students ask before joining.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'WIX DEVELOPMENT • KHULNA',
    breadcrumb: 'Wix Developer for Khulna',
    seoTitle: 'Wix Website Design for Khulna Tour Operators | TOUFIK',
    metaDesc:
      'Wix and Wix Studio website design for Khulna tour operators and travel businesses. Itinerary layouts, departure guides, and booking inquiries.',
    h1Lead: 'Wix Website Design for',
    h1Accent: 'Khulna Tour Operators',
    heroDesc:
      'Show guests exactly where a trip starts, what the fare covers and which dates they can request. I build Wix websites for travelers planning from a phone.',
    cardSub: 'Wix Studio Developer • Serving Khulna',
    cardBadge: 'Tours & Travel',
    capabilities: ['Travel Websites', 'Itinerary Layouts', 'Booking Inquiries', 'Mobile Galleries', 'Local SEO'],
    introTitle: 'Give each trip one dependable link',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer in Dhaka working remotely with Khulna businesses. I organize itineraries around the practical questions guests ask before reserving a place.',
    servicesTitle: 'Wix Website Design and Development for Khulna',
    services: [
      {
        num: '01',
        title: 'Travel agency websites',
        desc: 'Separate private and group departures so visitors can choose the right trip before reviewing the itinerary.',
        featured: true,
      },
      {
        num: '02',
        title: 'Itinerary page design',
        desc: 'Show meeting points, overnight arrangements and return details in a day-by-day layout.',
      },
      {
        num: '03',
        title: 'Wix booking inquiries',
        desc: 'Collect preferred dates and group size. Use a request label when staff still need to confirm capacity.',
      },
      {
        num: '04',
        title: 'Mobile gallery optimization',
        desc: 'I prioritize the most useful photos and size images so guests can read the schedule without waiting for a full gallery.',
      },
      {
        num: '05',
        title: 'Local SEO and redesign',
        desc: 'Connect trip descriptions to departure details, route information and relevant destination pages.',
      },
    ],
    scenarioEyebrow: 'DEPARTURE CLARITY',
    scenarioTitle: 'Do guests meet in Khulna or Mongla?',
    scenarioDesc:
      'A guest staying in Khulna may assume pickup is included. If the boat leaves from Mongla, I’d put the meeting point and transfer options beside the departure time and repeat them in the confirmation instructions.',
    projectDesc:
      'This Wix Studio production portfolio uses motion and client booking. The relevant lesson for a trip page is to keep the action close to the visual preview.',
    costTitle: 'How much does a Wix website cost in Khulna?',
    costDesc:
      'An itinerary with a date inquiry is a practical starting point. Live seat counts, deposits and connections to an existing reservation platform need a separate compatibility review.',
    processDesc:
      'I’ll map a sample trip from departure to return, build its mobile page and test an inquiry for a group larger than the published capacity.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Khulna business?',
        a: 'Ask for a mobile itinerary that clearly distinguishes a requested date from a confirmed booking. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I use the same layout for different boats?',
        a: 'Yes. I can separate shared trip details from boat-specific photos, cabin types and capacity.',
      },
      {
        q: '03. Can visitors pay a deposit?',
        a: 'I’ll check which payment options your business can use and how reservations are confirmed before including deposits in the project.',
      },
      {
        q: '04. Can my team change departure instructions quickly?',
        a: 'I can give staff one editable meeting-point entry for trips that use the same location, then test that it updates everywhere intended.',
      },
    ],
    ctaTitle: 'Start with your most requested itinerary',
    ctaDesc: 'Send your trip outline and a guest question. I’ll map the details that belong next to the booking action.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'WIX DEVELOPMENT • BARISHAL',
    breadcrumb: 'Wix Developer for Barishal',
    seoTitle: 'Wix Developer for Barishal Shops and Small Businesses | TOUFIK',
    metaDesc:
      'Wix Stores and mobile website design for Barishal shops and small businesses. Product options, pickup cutoffs, and promotional landing pages.',
    h1Lead: 'Wix Developer for Barishal',
    h1Accent: 'Shops and Small Businesses',
    heroDesc:
      'A photo can bring someone to your shop. A page with the price, available options and pickup time can help them place the order.',
    cardSub: 'Wix Studio Developer • Serving Barishal',
    cardBadge: 'Shops & Stores',
    capabilities: ['Wix Stores Setup', 'Mobile Design', 'Pickup & Delivery', 'Promo Pages', 'Wix SEO'],
    introTitle: 'Make one product link answer the daily questions',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Wix developer serving Barishal remotely. I help sellers who take orders through messages turn their most popular posts into a manageable online shop.',
    servicesTitle: 'Wix Website Design and Development for Barishal',
    services: [
      {
        num: '01',
        title: 'Wix Stores setup',
        desc: 'I organize the first collection and build product pages around how customers choose a size, color or pack.',
        featured: true,
      },
      {
        num: '02',
        title: 'Mobile website design',
        desc: 'Keep price and availability near the photo, with an order action that’s easy to reach on a small screen.',
      },
      {
        num: '03',
        title: 'Pickup and delivery options',
        desc: 'I review where you deliver, what it costs and which orders require advance notice.',
      },
      {
        num: '04',
        title: 'Landing pages for promotions',
        desc: 'Share a direct link to a seasonal offer with the cutoff time and available choices in one place.',
      },
      {
        num: '05',
        title: 'Wix redesign and SEO',
        desc: 'I simplify category names and replace outdated promotions with links to products you still sell.',
      },
    ],
    scenarioEyebrow: 'PICKUP & CUTOFFS',
    scenarioTitle: 'A Friday pickup order in Barisal',
    scenarioDesc:
      'For a bakery offering weekend boxes, I’d show the order deadline before the flavor choices. After the cutoff, customers should see the next pickup date and know whether they can still request a custom order.',
    projectDesc:
      'Mayberry Media is a Wix Studio portfolio I built with client booking. It shows how I pair a visual offer with one clear next step.',
    costTitle: 'How much does a Wix website cost in Barishal?',
    costDesc:
      'For a small range, I’d quote a single collection and a reusable product page first. If you take every order by phone, we can also compare the cost of a simple catalog with a full online store.',
    processDesc:
      'Send your five most popular items. I’ll set up the options, test pickup instructions and show you how to add item six without changing the layout.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Barisal business?',
        a: 'Ask for a test order on a phone, including the pickup instructions a customer receives. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I keep using messages for custom orders?',
        a: 'Yes. Ready-made products can follow one order path while a separate message link handles custom requests.',
      },
      {
        q: '03. Can customers pay when collecting an order?',
        a: 'We’ll check your order workflow and the payment options available for your business before offering payment at collection.',
      },
      {
        q: '04. Can you update my existing Wix shop?',
        a: 'Yes. I’ll review the product page and cart first so we can focus on the parts that cause confusion.',
      },
    ],
    ctaTitle: 'Which product gets the most questions?',
    ctaDesc: 'Send a photo, price and pickup details. I’ll propose a practical first page.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'WIX DEVELOPMENT • SYLHET',
    breadcrumb: 'Wix Developer for Sylhet',
    seoTitle: 'Wix Developer for Sylhet Venues and Event Teams | TOUFIK',
    metaDesc:
      'Wix and Wix Studio design for Sylhet venues, photographers, and event planners. Pro Gallery layouts, package comparisons, and Wix Bookings.',
    h1Lead: 'Wix Developer for Sylhet',
    h1Accent: 'Venues and Event Teams',
    heroDesc:
      'Make it easy for a family in Sylhet and relatives abroad to compare the same room, guest capacity and package before choosing a date.',
    cardSub: 'Wix Studio Developer • Serving Sylhet',
    cardBadge: 'Venues & Events',
    capabilities: ['Venue Design', 'Wix Pro Gallery', 'Package Comparisons', 'Wix Bookings', 'Redesign & SEO'],
    introTitle: 'Help everyone plan from the same page',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer based in Dhaka. I work remotely with Sylhet venues, photographers and event planners to organize galleries around the decisions families make together.',
    servicesTitle: 'Wix Website Design and Development for Sylhet',
    services: [
      {
        num: '01',
        title: 'Venue website design',
        desc: 'Give each room a shareable page with seated capacity, layout options and access information.',
        featured: true,
      },
      {
        num: '02',
        title: 'Wix Pro Gallery layouts',
        desc: 'Group photos by room and event style so visitors can tell which space they’re looking at.',
      },
      {
        num: '03',
        title: 'Package comparison pages',
        desc: 'Show the difference between venue hire, catering and decoration packages, including items charged separately.',
      },
      {
        num: '04',
        title: 'Wix Bookings setup',
        desc: 'Offer available times for a venue tour and explain how a separate event date is confirmed.',
      },
      {
        num: '05',
        title: 'Website redesign and SEO',
        desc: 'I review old gallery links and give each room a useful title and a direct route to the right contact.',
      },
    ],
    scenarioEyebrow: 'TOURS VS BOOKINGS',
    scenarioTitle: 'A viewing appointment and a wedding date are different',
    scenarioDesc:
      'A family might want to visit on Friday and hold an event in December. I’d label those actions separately so a viewing confirmation can’t be mistaken for a reserved wedding date.',
    projectDesc:
      'I built the Mayberry Media production portfolio in Wix Studio with motion and client booking. It’s a useful example of how a visual portfolio can lead into a scheduled conversation.',
    costTitle: 'How much does a Wix website cost in Sylhet?',
    costDesc:
      'The number of rooms, gallery sizes and package variations shape the design cost. Starting with one room and a tour request can keep the first release affordable.',
    processDesc:
      'We’ll compare two packages, label the photos by room and test a tour request. I’ll also check what a relative sees when someone shares the page link.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Sylhet business?',
        a: 'Ask for a shared venue page that still makes sense when a visitor skips the homepage. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can an owner abroad work with staff in Sylhet?',
        a: 'We can agree on who publishes package changes and who handles tour requests, then review the access each person needs.',
      },
      {
        q: '03. Can you build a photographer’s portfolio instead?',
        a: 'Yes. I’d group complete events by style and include availability inquiries alongside the galleries.',
      },
      {
        q: '04. Will a large gallery slow down the site?',
        a: 'Large files can delay a page. I’ll test a curated opening selection on mobile and keep the full event gallery one click away.',
      },
    ],
    ctaTitle: 'Show me the room you want to fill',
    ctaDesc: 'Send two packages and a gallery. I’ll suggest how families can compare them and book a tour.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'WIX DEVELOPMENT • RANGPUR',
    breadcrumb: 'Wix Developer for Rangpur',
    seoTitle: 'Wix Developer for Rangpur Businesses | Repairs & Speed | TOUFIK',
    metaDesc:
      'Wix mobile fixes, speed optimization, Velo repairs, and Wix Studio redesigns for Rangpur businesses by Md Toufik Hasan.',
    h1Lead: 'Wix Developer for',
    h1Accent: 'Rangpur Businesses',
    heroDesc:
      'If your desktop site looks fine but phone visitors can’t open a menu or tap a button, send me the page. I’ll trace the problem and scope the fix.',
    cardSub: 'Wix Studio Developer • Serving Rangpur',
    cardBadge: 'Repairs & Speed',
    capabilities: ['Mobile Fixes', 'Speed Optimization', 'Velo Repairs', 'Wix Studio Redesign', 'SEO & Maintenance'],
    introTitle: 'Start where the visitor gets stuck',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer in Dhaka working remotely with Rangpur business owners. I handle individual page repairs and wider redesigns when a problem appears across the site.',
    servicesTitle: 'Wix Website Design and Development for Rangpur',
    services: [
      {
        num: '01',
        title: 'Wix mobile fixes',
        desc: 'I test overlapping sections, cropped headings and menus that hide the next action on narrow screens.',
        featured: true,
      },
      {
        num: '02',
        title: 'Wix speed optimization',
        desc: 'I compare the first useful view before and after changing heavy images, animation or third-party widgets.',
      },
      {
        num: '03',
        title: 'Custom Wix development',
        desc: 'If an existing Velo interaction fails, I’ll review its expected behavior and confirm what can be repaired within scope.',
      },
      {
        num: '04',
        title: 'Wix Studio redesign',
        desc: 'I rebuild repeated layouts with shared components so the same spacing issue doesn’t need a separate fix on every page.',
      },
      {
        num: '05',
        title: 'SEO and maintenance',
        desc: 'I check page titles, broken links and important actions after edits and document what your team should retest.',
      },
    ],
    scenarioEyebrow: 'RESPONSIVE LAYOUTS',
    scenarioTitle: 'When one long name breaks a whole row',
    scenarioDesc:
      'Imagine a Rangpur service directory where one long title pushes the call button below the card. I’d test both the shortest and longest entries across phone widths and adjust the shared layout to accommodate both.',
    projectDesc:
      'The Mayberry Media project combines motion with client booking in Wix Studio. It’s an example of a site where an interactive layout still needs a clear booking action.',
    costTitle: 'How much does a Wix website cost in Rangpur?',
    costDesc:
      'One reproducible issue can be priced as a focused repair. If several pages share the same underlying problem, I’ll explain the cost of fixing the template before suggesting a larger rebuild.',
    processDesc:
      'Share a public link and the device you used. I’ll reproduce the issue, show the proposed change and repeat the same task after publication.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Rangpur business?',
        a: 'Ask for a clear explanation of how they’ll reproduce your issue and confirm it’s fixed. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you fix one broken button?',
        a: 'Yes. I’ll check the destination, the mobile layout and any connected behavior before recommending a change.',
      },
      {
        q: '03. Will I need to move to Wix Studio?',
        a: 'I’ll review your current editor and layout first. If a repair there meets your needs, I’ll include that option in the quote.',
      },
      {
        q: '04. Can you guarantee a perfect speed score?',
        a: 'No. I’ll show you comparable measurements for the same page and explain which changes matter to visitors.',
      },
    ],
    ctaTitle: 'Show me what went wrong',
    ctaDesc: 'Send the link, what you tapped and what you expected. A screenshot with private details hidden helps.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'WIX DEVELOPMENT • MYMENSINGH',
    breadcrumb: 'Wix Developer for Mymensingh',
    seoTitle: 'Wix Website Development for Mymensingh Organizations | TOUFIK',
    metaDesc:
      'Wix CMS directories, dynamic profile pages, and appointment inquiries for clinics, institutes, and organizations in Mymensingh.',
    h1Lead: 'Wix Website Development for',
    h1Accent: 'Mymensingh Organizations',
    heroDesc:
      'When a doctor changes visiting hours or a class moves rooms, your team should only have to enter the change once.',
    cardSub: 'Wix Studio Developer • Serving Mymensingh',
    cardBadge: 'Clinics & Institutes',
    capabilities: ['Wix CMS', 'Dynamic Profiles', 'Directories', 'Appointment Inquiries', 'Redesign & SEO'],
    introTitle: 'Keep schedules consistent across the website',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Wix developer based in Dhaka. I work remotely with clinics, institutes and service teams in Mymensingh that publish frequent updates.',
    servicesTitle: 'Wix Website Design and Development for Mymensingh',
    services: [
      {
        num: '01',
        title: 'Wix CMS development',
        desc: 'I structure names, departments, days and locations as editable records so a schedule can appear in several views.',
        featured: true,
      },
      {
        num: '02',
        title: 'Dynamic profile pages',
        desc: 'Give each practitioner or instructor a shareable page with current hours, location details and a contact route.',
      },
      {
        num: '03',
        title: 'Directory website design',
        desc: 'Help visitors narrow long lists by department or day and give them a useful next step if nothing matches.',
      },
      {
        num: '04',
        title: 'Appointment inquiries',
        desc: 'Link to the appropriate appointment desk or existing scheduling system and explain how a slot is confirmed.',
      },
      {
        num: '05',
        title: 'Wix redesign and SEO',
        desc: 'I separate current notices from archives, review old links and give departments descriptive page titles.',
      },
    ],
    scenarioEyebrow: 'SINGLE-SOURCE SCHEDULES',
    scenarioTitle: 'What happens when a visiting day changes?',
    scenarioDesc:
      'For a Mymensingh clinic, I’d use one schedule record for both a doctor’s profile and the weekly roster. A staff member can change Tuesday to Thursday and check both views without retyping the entry.',
    projectDesc:
      'My Wix Studio project for Mayberry Media includes a client booking path. For a directory, I’d adapt the idea so visitors first choose the appropriate department.',
    costTitle: 'How much does a Wix website cost in Mymensingh?',
    costDesc:
      'A directory with a shared contact number typically takes less work than a live appointment system. I’ll quote the public pages, initial data entry and any integration separately.',
    processDesc:
      'Send a public timetable with sample entries. I’ll build the list and profile together, then ask a staff member to change one entry and check the result on a phone.',
    faqs: [
      {
        q: '01. How do I choose the best Wix developer for my Mymensingh business?',
        a: 'Ask for a staff editing demonstration using a timetable similar to yours. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you adapt the directory for a training institute?',
        a: 'Yes. A course can link to its instructor, class dates and enrollment information using the same structure.',
      },
      {
        q: '03. Can we show a phone number instead of taking bookings online?',
        a: 'Yes. The action can call the relevant desk and show when staff can answer.',
      },
      {
        q: '04. What if we have two branches?',
        a: 'We can store branch-specific hours separately and label each location clearly wherever a profile appears.',
      },
    ],
    ctaTitle: 'What information changes every week?',
    ctaDesc: 'Send a public schedule or directory link. I’ll outline a simpler way to maintain it.',
  },
};

export default function DivisionWixPage({ divisionKey, navigate }) {
  const data = WIX_DIVISION_PAGES[divisionKey] || WIX_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.wix-div-anim', {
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
            className="wix-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              <div className="wix-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="wix-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="wix-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="wix-div-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 wix-div-anim">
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
                      100%
                    </div>
                    <div className="text-[11px] text-charcoal/65 dark:text-white/65">
                      Mobile-Ready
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
          <div className="lg:col-span-5 wix-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 wix-div-anim">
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

      {/* 03 — SERVICES SECTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="wix-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                MY EXPERTISE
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
                className={`wix-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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

      {/* 04 — SCENARIO CALLOUT */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 wix-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              {data.scenarioEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.scenarioTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 wix-div-anim">
            <CircleBox
              overlayClass="bg-volt/10"
              className="rounded-3xl p-7 sm:p-9 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
            >
              <p className="text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80">
                {data.scenarioDesc}
              </p>
            </CircleBox>
          </div>
        </div>
      </section>

      {/* 05 — SELECTED WIX STUDIO PROJECT — MAYBERRY MEDIA */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="wix-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED WIX STUDIO PROJECT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected Wix Studio Project — Mayberry Media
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
            className="wix-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div
                className="lg:col-span-6 relative aspect-[16/10] w-full h-full flex flex-col justify-between p-7 sm:p-10 text-white"
                style={{ background: 'linear-gradient(135deg, #212523 0%, #101311 100%)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-[0.16em] text-[#CAFB3D]">
                    WIX STUDIO
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/50">
                    MAYBERRYMEDIA.CO
                  </span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-[1.05] text-white mb-2">
                    EDITORIAL VISUAL STUDIO
                  </div>
                  <div className="text-xs sm:text-sm text-white/70">
                    Cinema-grade showcase &amp; client booking
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                  Mayberry Media
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-7">
                  {data.projectDesc}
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
            className="wix-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
            className="wix-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
        <div className="wix-div-anim mb-8">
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
                className={`wix-div-anim rounded-2xl border transition-colors ${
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
        <div className="wix-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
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
              Discuss Your Project ↗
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
