import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const SQUARESPACE_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'SQUARESPACE DEVELOPMENT • DHAKA, BANGLADESH',
    breadcrumb: 'Squarespace Developer in Dhaka',
    seoTitle: 'Squarespace Developer in Dhaka for Design Studios | TOUFIK',
    metaDesc:
      'Hire Md Toufik Hasan in Dhaka for Squarespace architecture portfolios, Figma to Squarespace development, custom CSS styling, and portfolio SEO.',
    h1Lead: 'Squarespace Developer in Dhaka for',
    h1Accent: 'Design Studios',
    heroDesc:
      'When a prospective client asks to see a similar interior, send the project itself. I build Squarespace portfolios that show the brief, the finished space and how to commission your studio.',
    cardSub: 'Squarespace Developer • Dhaka, Bangladesh',
    cardBadge: 'Design Studios',
    capabilities: ['Architecture Portfolios', 'Figma to Squarespace', 'Custom CSS', 'Project Redesign', 'Portfolio SEO'],
    introTitle: 'Let the floor plan tell part of the story',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer based in Dhaka. I work with architects, interior designers and creative teams who want to explain the thinking behind their photographs.',
    servicesTitle: 'Squarespace Website Design and Development for Dhaka',
    services: [
      {
        num: '01',
        title: 'Architecture portfolio design',
        desc: 'Give residential, retail and workplace projects distinct collections so clients can go straight to the work that interests them.',
        featured: true,
      },
      {
        num: '02',
        title: 'Figma to Squarespace',
        desc: 'I translate your design into editable sections and plan how wide spreads should read on narrow screens.',
      },
      {
        num: '03',
        title: 'Custom CSS styling',
        desc: 'I refine caption widths, spacing and typography around real images, including portrait details and panoramic interiors.',
      },
      {
        num: '04',
        title: 'Project page redesign',
        desc: 'I pair the design challenge with a drawing or detail photo, then credit collaborators and explain your scope.',
      },
      {
        num: '05',
        title: 'Portfolio SEO',
        desc: 'I give each project a descriptive title, meaningful image descriptions and links to related services.',
      },
    ],
    scenarioEyebrow: 'CASE STUDY FLOW',
    scenarioTitle: 'A residential project in Dhanmondi',
    scenarioDesc:
      'Imagine a compact apartment redesigned for a growing family. I’d open with a photograph of the shared living space, follow with the original layout and show how storage changed. A client with a similar brief can see exactly what to ask you about.',
    projectDesc:
      'I built an architectural showcase in Squarespace using custom CSS to give the work an editorial feel and a direct path for project inquiries.',
    costTitle: 'How much does a Squarespace website cost in Dhaka?',
    costDesc:
      'One reusable case study layout can cover an entire portfolio. Art direction for individual projects, drawing preparation and archive migration add work. I’ll separate those items in your estimate.',
    processDesc:
      'We’ll start with a challenging image set. Once the layout works on desktop and mobile, I’ll build the index and show your team how to publish a new commission.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Dhaka business?',
        a: 'Ask for a project walkthrough on a phone and a demonstration of how captions and credits are edited. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you work from an existing brand guide?',
        a: 'Yes. Send the typefaces, color palette and usage notes. I’ll check the available web fonts and discuss alternatives if a license is needed.',
      },
      {
        q: '03. Can I move my portfolio from another platform?',
        a: 'I can inventory the live pages, identify what needs rebuilding and map important links before the domain moves.',
      },
      {
        q: '04. Can you restyle just the project pages?',
        a: 'Yes. I’ll first check which style changes would affect the rest of your site.',
      },
    ],
    ctaTitle: 'Which project represents your studio best?',
    ctaDesc: 'Send me the images and a short brief. We’ll use that project to plan your portfolio.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'SQUARESPACE DEVELOPMENT • CHATTOGRAM',
    breadcrumb: 'Squarespace Developer for Chattogram',
    seoTitle: 'Squarespace Websites for Chattogram Companies | TOUFIK',
    metaDesc:
      'Squarespace corporate websites, capability pages, project libraries, and brochure redesigns for Chattogram suppliers and engineering firms.',
    h1Lead: 'Squarespace Websites for',
    h1Accent: 'Chattogram Companies',
    heroDesc:
      'A procurement manager checking your company after a meeting needs evidence fast. I organize your services, facilities and completed work so buyers can decide whether to request a proposal.',
    cardSub: 'Squarespace Developer • Serving Chattogram',
    cardBadge: 'B2B & Corporate',
    capabilities: ['Corporate Websites', 'Capability Pages', 'Project Libraries', 'Brochure Redesign', 'Squarespace SEO'],
    introTitle: 'Give buyers a useful follow-up to the company brochure',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer in Dhaka working remotely with Chattogram suppliers, logistics teams and engineering firms.',
    servicesTitle: 'Squarespace Website Design and Development for Chattogram',
    services: [
      {
        num: '01',
        title: 'Corporate website design',
        desc: 'Build the navigation around what buyers need to verify, from operating locations to production capacity.',
        featured: true,
      },
      {
        num: '02',
        title: 'Capability pages',
        desc: 'Show the equipment, materials and project conditions that define what your team can deliver.',
      },
      {
        num: '03',
        title: 'Project libraries',
        desc: 'Group completed work by application and identify the part of each project your company handled.',
      },
      {
        num: '04',
        title: 'Brochure redesign',
        desc: 'Bring the key figures from a company PDF onto the website and keep the full document available for download.',
      },
      {
        num: '05',
        title: 'Squarespace SEO',
        desc: 'Give each service a specific page title and link related projects directly to the relevant capability.',
      },
    ],
    scenarioEyebrow: 'PROCUREMENT REVIEW',
    scenarioTitle: 'One page for the next supplier review',
    scenarioDesc:
      'For a Chittagong engineering firm quoting a warehouse installation, I’d lead with the scope, include a comparable project and link to current documentation. Buyers can forward that page internally without rewriting the proposal.',
    projectDesc:
      'The architectural showcase uses custom CSS to organize detailed project material. For a supplier, I’d use a similar reading order to connect a finished installation with its scope.',
    costTitle: 'How much does a Squarespace website cost in Chattogram?',
    costDesc:
      'A company profile and three service pages make a practical starting point. The number of project records, documents and language versions will shape the rest of the quote.',
    processDesc:
      'We’ll compare your brochure with a recent buyer request, build the most requested service page first and check every document link before handover.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Chittagong business?',
        a: 'Ask for an example of a corporate page that explains technical work to a buyer unfamiliar with your company. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can a shipping business show separate offices?',
        a: 'Yes. Each office can list its coverage, hours and the person responsible for a particular service.',
      },
      {
        q: '03. Can we publish projects without naming clients?',
        a: 'Use approved descriptions and images. We can explain the scope and constraints without identifying the buyer.',
      },
      {
        q: '04. Can you update our current Squarespace website?',
        a: 'I can review its templates and recommend which pages to keep, combine or rebuild.',
      },
    ],
    ctaTitle: 'What do buyers request after a meeting?',
    ctaDesc: 'Send me your company profile and a common follow-up question. I’ll outline the pages your sales team can share.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'SQUARESPACE DEVELOPMENT • RAJSHAHI',
    breadcrumb: 'Squarespace Developer for Rajshahi',
    seoTitle: 'Squarespace Websites for Rajshahi Educators | TOUFIK',
    metaDesc:
      'Squarespace course websites, instructor portfolios, workshop landing pages, and Acuity Scheduling setup for Rajshahi tutors and educators.',
    h1Lead: 'Squarespace Websites for',
    h1Accent: 'Rajshahi Educators',
    heroDesc:
      'Let a prospective student try a lesson, check the schedule and decide whether the class fits before asking about admission.',
    cardSub: 'Squarespace Developer • Serving Rajshahi',
    cardBadge: 'Courses & Tutors',
    capabilities: ['Course Websites', 'Instructor Portfolios', 'Workshop Pages', 'Acuity Scheduling', 'Education SEO'],
    introTitle: 'Show what the first week feels like',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Squarespace developer serving Rajshahi remotely. I design sites for tutors, coaches and instructors who want their teaching style to come through on the page.',
    servicesTitle: 'Squarespace Website Design and Development for Rajshahi',
    services: [
      {
        num: '01',
        title: 'Course website design',
        desc: 'Explain prerequisites, weekly workload and outcomes alongside a real exercise or sample lesson.',
        featured: true,
      },
      {
        num: '02',
        title: 'Instructor portfolios',
        desc: 'Use a concise teaching biography and examples of your approach to help students choose an instructor.',
      },
      {
        num: '03',
        title: 'Workshop landing pages',
        desc: 'Bring the next session date, materials and venue together in a single mobile layout.',
      },
      {
        num: '04',
        title: 'Scheduling setup',
        desc: 'I can plan consultation slots with Acuity Scheduling when it suits your workflow and budget.',
      },
      {
        num: '05',
        title: 'Education website SEO',
        desc: 'I organize lessons by topic and link each example to the class that teaches it.',
      },
    ],
    scenarioEyebrow: 'BATCH COMPARISON',
    scenarioTitle: 'Let students compare two batches',
    scenarioDesc:
      'For a Rajshahi language tutor, I’d give weekday and weekend groups one shared syllabus with a short schedule comparison. When a batch fills, visitors can still explore the lesson and see the next intake.',
    projectDesc:
      'I used an editorial layout for this architectural project. For a teaching website, I’d bring the same attention to the sequence of an example, explanation and invitation.',
    costTitle: 'How much does a Squarespace website cost in Rajshahi?',
    costDesc:
      'A public course outline with an inquiry link is the simplest launch. Protected lessons, scheduling subscriptions and online payments require a separate scope and availability check.',
    processDesc:
      'Send one lesson and the upcoming timetable. I’ll design the student’s route through them, then test how easily staff can change a class date.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Rajshahi business?',
        a: 'Ask for a walkthrough of a sample lesson, registration step and closed enrollment period. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Do I need a full learning platform?',
        a: 'For public lessons and workshop inquiries, a few well-organized pages may be enough. We’ll review assessment and account requirements separately.',
      },
      {
        q: '03. Can I keep teaching on my current platform?',
        a: 'Yes. Your Squarespace site can introduce the course and direct enrolled students to the existing classroom.',
      },
      {
        q: '04. Can you redesign an old admissions page?',
        a: 'Yes. I’ll check previous links and preserve useful course information while replacing expired dates.',
      },
    ],
    ctaTitle: 'Give students a lesson to explore',
    ctaDesc: 'Share your syllabus and one question students ask before joining.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'SQUARESPACE DEVELOPMENT • KHULNA',
    breadcrumb: 'Squarespace Developer for Khulna',
    seoTitle: 'Squarespace Developer for Khulna Travel Businesses | TOUFIK',
    metaDesc:
      'Squarespace tour websites, photography galleries, itinerary redesigns, and destination SEO for Khulna guides and tour operators.',
    h1Lead: 'Squarespace Developer for Khulna',
    h1Accent: 'Travel Businesses',
    heroDesc:
      'Help a guest choose between two trips without searching through chat history. I build tour pages that keep the route, price basis and meeting point together.',
    cardSub: 'Squarespace Developer • Serving Khulna',
    cardBadge: 'Travel & Tours',
    capabilities: ['Tour Websites', 'Photo Galleries', 'Itinerary Redesign', 'Mobile Polish', 'Destination SEO'],
    introTitle: 'Give travelers a page they can take on the road',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer based in Dhaka. I work remotely with Khulna guides and tour operators to make trip information easy to read, share and revisit.',
    servicesTitle: 'Squarespace Website Design and Development for Khulna',
    services: [
      {
        num: '01',
        title: 'Tour website design',
        desc: 'Introduce each route with the duration, departure point and type of accommodation before the full itinerary.',
        featured: true,
      },
      {
        num: '02',
        title: 'Photography galleries',
        desc: 'Separate cabin photos from scenery so travelers know which boat and room each image shows.',
      },
      {
        num: '03',
        title: 'Itinerary redesign',
        desc: 'Turn a long brochure into short daily sections with meeting times, included meals and return details.',
      },
      {
        num: '04',
        title: 'Mobile customization',
        desc: 'I adjust spacing, image crops and text sizes so essential directions remain easy to scan on a phone.',
      },
      {
        num: '05',
        title: 'Destination SEO',
        desc: 'Connect departure guides with the relevant trip pages and replace generic titles with specific route names.',
      },
    ],
    scenarioEyebrow: 'MEETING POINTS',
    scenarioTitle: 'Khulna pickup or a Mongla departure?',
    scenarioDesc:
      'A Sundarbans trip may start with a transfer or require guests to meet at the boat. I’d put those options above the itinerary and repeat the confirmed meeting point in the instructions guests receive.',
    projectDesc:
      'The project pairs large architectural images with concise supporting text. That approach works well when a guest needs to compare cabins as closely as the scenery.',
    costTitle: 'How much does a Squarespace website cost in Khulna?',
    costDesc:
      'A shared itinerary layout keeps multiple trips affordable. Live inventory, private departures or a reservation provider can add integration work. I’ll review the provider before quoting.',
    processDesc:
      'I’ll map one trip from pickup to return, build a phone-friendly preview and ask your team to check it against the instructions they send guests.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Khulna business?',
        a: 'Ask for a tour page where the meeting point, price basis and booking status are easy to find. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can we keep our current booking provider?',
        a: 'I can review its supported links or embeds and test the handoff from a trip page.',
      },
      {
        q: '03. Can guests save the itinerary?',
        a: 'We can offer a printable download with a revision date and a link back to current departure information.',
      },
      {
        q: '04. What if weather changes a route?',
        a: 'I can add an editable notice near the itinerary. Your team should also contact booked guests directly about material changes.',
      },
    ],
    ctaTitle: 'Send the itinerary guests ask about most',
    ctaDesc: 'I’ll help you decide which details go first and which can stay in the full trip guide.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'SQUARESPACE DEVELOPMENT • BARISHAL',
    breadcrumb: 'Squarespace Developer for Barishal',
    seoTitle: 'Squarespace Developer for Barishal Small Businesses | TOUFIK',
    metaDesc:
      'Squarespace Commerce setup, product page design, custom order pages, and mobile redesign for Barishal makers and independent sellers.',
    h1Lead: 'Squarespace Developer for Barishal',
    h1Accent: 'Small Businesses',
    heroDesc:
      'A photograph shows the finish of a handmade piece. The product page should tell buyers whether it fits their space, when it can ship and how to request a different size.',
    cardSub: 'Squarespace Developer • Serving Barishal',
    cardBadge: 'Makers & Retail',
    capabilities: ['Squarespace Commerce', 'Product Pages', 'Custom Orders', 'Launch Pages', 'Mobile Redesign'],
    introTitle: 'Make a small collection easy to shop',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer based in Dhaka. I help Barishal makers and independent sellers turn product photographs into a storefront they can update remotely.',
    servicesTitle: 'Squarespace Website Design and Development for Barishal',
    services: [
      {
        num: '01',
        title: 'Squarespace Commerce setup',
        desc: 'I organize available pieces by collection and review the ordering options your business can support.',
        featured: true,
      },
      {
        num: '02',
        title: 'Product page design',
        desc: 'Keep dimensions, materials, care notes and production time close to the photographs they describe.',
      },
      {
        num: '03',
        title: 'Custom order pages',
        desc: 'Explain which finishes and measurements buyers can change, with an inquiry option for nonstandard requests.',
      },
      {
        num: '04',
        title: 'Launch landing pages',
        desc: 'Share one link to the next small batch, with a clear release date and collection instructions.',
      },
      {
        num: '05',
        title: 'Mobile redesign and SEO',
        desc: 'I refine photo crops, write descriptive page titles and connect sold pieces to available alternatives.',
      },
    ],
    scenarioEyebrow: 'ARCHIVE TO INQUIRY',
    scenarioTitle: 'A sold piece can still bring in work',
    scenarioDesc:
      'For a Barisal furniture maker, I’d keep a sold table in a finished-work gallery. A visitor can use its reference number to ask for a similar design while seeing that the original is unavailable.',
    projectDesc:
      'This architectural showcase uses custom CSS to balance large images with supporting detail. A maker can use a similar layout to show scale, texture and finish.',
    costTitle: 'How much does a Squarespace website cost in Barishal?',
    costDesc:
      'For one-off work, start with a portfolio and custom inquiry path. I’ll quote online checkout separately after checking payment provider eligibility and how you deliver orders.',
    processDesc:
      'We’ll use one ready-made item and one made-to-order example. I’ll check both paths on a phone and show you how to mark a piece as sold.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Barisal business?',
        a: 'Ask for an example of a product page that handles a variation or custom request like yours. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I start with a catalog and add payments later?',
        a: 'Yes. I’ll structure product details for browsing first. We’ll confirm provider availability before planning a live checkout.',
      },
      {
        q: '03. Can customers ask about an item through WhatsApp?',
        a: 'We can include a message link with a product reference, then test it on your audience’s devices.',
      },
      {
        q: '04. Do I need professional photos for every item?',
        a: 'Clear, consistent photos are a useful start. I’ll suggest a small set of angles and a detail shot that work across your collection.',
      },
    ],
    ctaTitle: 'Show me one piece and its options',
    ctaDesc: 'Send the photos, dimensions and lead time. I’ll suggest a layout you can reuse.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'SQUARESPACE DEVELOPMENT • SYLHET',
    breadcrumb: 'Squarespace Developer for Sylhet',
    seoTitle: 'Squarespace Websites for Sylhet Wedding Photographers | TOUFIK',
    metaDesc:
      'Squarespace photography portfolios, wedding package pages, and Acuity consultation scheduling for Sylhet photographers and wedding studios.',
    h1Lead: 'Squarespace Websites for Sylhet',
    h1Accent: 'Wedding Photographers',
    heroDesc:
      'Couples often meet your work through a single portrait. Help them see how you cover an entire celebration, from the quiet preparations to the last group photo.',
    cardSub: 'Squarespace Developer • Serving Sylhet',
    cardBadge: 'Wedding Studios',
    capabilities: ['Photography Portfolios', 'Package Pages', 'Acuity Scheduling', 'Brand Customization', 'Gallery SEO'],
    introTitle: 'Tell one wedding story at a time',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer in Dhaka working remotely with Sylhet photographers and wedding studios. I help couples find the work that matches their plans and share it with family abroad.',
    servicesTitle: 'Squarespace Website Design and Development for Sylhet',
    services: [
      {
        num: '01',
        title: 'Photography portfolio design',
        desc: 'I sequence a short opening gallery, then give visitors the option to explore a full event.',
        featured: true,
      },
      {
        num: '02',
        title: 'Wedding package pages',
        desc: 'Compare hours of coverage, team size and deliverables so couples can discuss the same options.',
      },
      {
        num: '03',
        title: 'Consultation scheduling',
        desc: 'I can set up Acuity Scheduling for introductory calls and test the time displayed for clients abroad.',
      },
      {
        num: '04',
        title: 'Brand customization',
        desc: 'I tune typography and spacing around your watermark, image proportions and preferred editing style.',
      },
      {
        num: '05',
        title: 'Gallery redesign and SEO',
        desc: 'I reduce repeated images and connect venue stories to the relevant coverage package.',
      },
    ],
    scenarioEyebrow: 'MULTI-DAY COVERAGE',
    scenarioTitle: 'Two celebrations, one planning conversation',
    scenarioDesc:
      'For a couple arranging events in Sylhet and Sreemangal, I’d show whether a package covers both days, how travel is handled and when preview photos arrive. The consultation link should make clear that a call doesn’t reserve an event date.',
    projectDesc:
      'I used image sequencing and custom styling for this architecture portfolio. A wedding story benefits from the same careful transitions between wide views and close details.',
    costTitle: 'How much does a Squarespace website cost in Sylhet?',
    costDesc:
      'The main variables are the number of full galleries, image selection and scheduling needs. Start with three complete stories if you want a smaller launch.',
    processDesc:
      'We’ll choose an opening sequence together, compare package details on a phone and test the consultation journey from another time zone.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Sylhet business?',
        a: 'Ask for a complete gallery on mobile, including the last image and inquiry link. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can I share client galleries privately?',
        a: 'We can discuss access requirements and use a dedicated delivery platform if you need client proofing or download controls.',
      },
      {
        q: '03. Can families abroad book a consultation?',
        a: 'We’ll verify the scheduling time zone and confirmation message using the locations your clients request most.',
      },
      {
        q: '04. Can I keep my journal when redesigning?',
        a: 'I can review posts and URLs, preserve important stories and map redirects where addresses change.',
      },
    ],
    ctaTitle: 'Which wedding tells your story best?',
    ctaDesc: 'Send a gallery and your current packages. I’ll plan the path from first impression to consultation.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'SQUARESPACE DEVELOPMENT • RANGPUR',
    breadcrumb: 'Squarespace Developer for Rangpur',
    seoTitle: 'Squarespace Developer for Rangpur Businesses | CSS & Speed | TOUFIK',
    metaDesc:
      'Squarespace mobile layout fixes, custom CSS repair, website speed optimization, and one-page business sites for Rangpur businesses.',
    h1Lead: 'Squarespace Developer for',
    h1Accent: 'Rangpur Businesses',
    heroDesc:
      'Your homepage looked right until you changed a photo. Now the headline covers a face and the booking button disappears on mobile. I help you find the smallest fix that lasts.',
    cardSub: 'Squarespace Developer • Serving Rangpur',
    cardBadge: 'CSS & Layout Fixes',
    capabilities: ['Mobile Fixes', 'Custom CSS Repair', 'Speed Optimization', 'One-Page Sites', 'SEO Review'],
    introTitle: 'A redesign can start with one screen',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Squarespace developer based in Dhaka. I work remotely with Rangpur business owners on individual layout fixes, campaign pages and complete redesigns.',
    servicesTitle: 'Squarespace Website Design and Development for Rangpur',
    services: [
      {
        num: '01',
        title: 'Mobile layout fixes',
        desc: 'I check the real screen width where a heading wraps, an image crops badly or a button becomes hard to reach.',
        featured: true,
      },
      {
        num: '02',
        title: 'Custom CSS repair',
        desc: 'I review styles that affect multiple sections and narrow changes to the pages that need them.',
      },
      {
        num: '03',
        title: 'Website speed optimization',
        desc: 'I compare load behavior before and after resizing large images or adjusting embedded media.',
      },
      {
        num: '04',
        title: 'One-page business websites',
        desc: 'I organize one service, evidence of your work and a contact action into a concise page you can share.',
      },
      {
        num: '05',
        title: 'SEO review',
        desc: 'I check page titles, internal links and outdated campaign addresses before publishing a redesign.',
      },
    ],
    scenarioEyebrow: 'CARD CONSISTENCY',
    scenarioTitle: 'Why does one service card break the row?',
    scenarioDesc:
      'A contractor in Rangpur may add a longer service name after launch. I’d test the shortest and longest titles side by side and fix the layout so the owner can keep editing without calling me each time.',
    projectDesc:
      'Custom CSS helped me shape this Squarespace architecture portfolio. For repair work, I use the same attention to spacing while checking how the rest of the site responds.',
    costTitle: 'How much does a Squarespace website cost in Rangpur?',
    costDesc:
      'I’ll quote a single issue separately from a larger redesign. Share the affected URL, device and screenshot so I can estimate the work without guessing at the cause.',
    processDesc:
      'I’ll reproduce the problem, explain the proposed change and compare the same page at several widths. You’ll get a short checklist for testing future edits.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Rangpur business?',
        a: 'Ask for evidence of the original problem and a repeatable way to verify the fix. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you adjust one section without changing the whole template?',
        a: 'I’ll check shared styles first. Where possible, I’ll use local layout controls before adding CSS.',
      },
      {
        q: '03. Can you guarantee a perfect mobile speed score?',
        a: 'No. I’ll report changes on comparable tests and explain how outside scripts and network conditions affect results.',
      },
      {
        q: '04. Can you help after I publish new content?',
        a: 'Yes. We can agree on a one-time check or recurring reviews of key pages and links.',
      },
    ],
    ctaTitle: 'Where does the page stop working?',
    ctaDesc: 'Send the public URL and a screenshot with any private details hidden.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'SQUARESPACE DEVELOPMENT • MYMENSINGH',
    breadcrumb: 'Squarespace Developer for Mymensingh',
    seoTitle: 'Squarespace Websites for Mymensingh Professionals | TOUFIK',
    metaDesc:
      'Squarespace personal websites, research portfolios, consulting service pages, and Acuity scheduling for Mymensingh professionals.',
    h1Lead: 'Squarespace Websites for',
    h1Accent: 'Mymensingh Professionals',
    heroDesc:
      'Someone who receives your name as a referral may know very little about your work. Give them a page that explains your specialty, the clients you help and how to arrange a first conversation.',
    cardSub: 'Squarespace Developer • Serving Mymensingh',
    cardBadge: 'Consulting & Research',
    capabilities: ['Personal Websites', 'Research Portfolios', 'Consulting Pages', 'Scheduling', 'Redesign & SEO'],
    introTitle: 'Turn a professional biography into a useful introduction',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Squarespace developer serving Mymensingh remotely. I work with consultants, researchers and independent practices that need to explain specialized work in plain language.',
    servicesTitle: 'Squarespace Website Design and Development for Mymensingh',
    services: [
      {
        num: '01',
        title: 'Personal website design',
        desc: 'I organize your background around the questions a prospective client would ask before contacting you.',
        featured: true,
      },
      {
        num: '02',
        title: 'Research portfolios',
        desc: 'Group publications by subject and give each selected paper a plain-language summary alongside the original link.',
      },
      {
        num: '03',
        title: 'Consulting service pages',
        desc: 'Explain what happens during an engagement, what the client receives and what they should prepare.',
      },
      {
        num: '04',
        title: 'Appointment scheduling',
        desc: 'I can link your existing calendar or scope an Acuity setup for introductory calls.',
      },
      {
        num: '05',
        title: 'Website redesign and SEO',
        desc: 'I combine overlapping biographies, check publication links and give each specialty a descriptive page title.',
      },
    ],
    scenarioEyebrow: 'AUDIENCE ROUTING',
    scenarioTitle: 'Two readers, two routes through the same work',
    scenarioDesc:
      'A Mymensingh agricultural consultant may hear from both growers and research collaborators. I’d guide growers toward field advisory services and give researchers a direct route to methods, publications and collaboration details.',
    projectDesc:
      'For this architecture project, I paired an editorial presentation with an inquiry path. Professional profiles can use a similar sequence to connect evidence of past work with a consultation.',
    costTitle: 'How much does a Squarespace website cost in Mymensingh?',
    costDesc:
      'A single profile with selected work and a contact link is a practical first step. Additional professionals, a publication archive and calendar setup can be priced separately.',
    processDesc:
      'Send a public CV and your three most frequent inquiries. I’ll draft the page order, build a profile and check how easily a first-time reader can find the right service.',
    faqs: [
      {
        q: '01. How do I choose the best Squarespace developer for my Mymensingh business?',
        a: 'Ask for an example of a page that explains specialist work to a reader outside the field. Before you hire me, we’ll agree on the deliverables, timeline and any recurring costs.',
      },
      {
        q: '02. Can you turn my CV into a portfolio?',
        a: 'Yes. I’ll select the most relevant experience for the website and keep a downloadable CV available for readers who need it.',
      },
      {
        q: '03. Can two consultants share a site?',
        a: 'Yes. We can give each consultant a profile and booking route, with common information on the practice page.',
      },
      {
        q: '04. Can I add a publication myself?',
        a: 'I’ll build a consistent entry layout and show you how to add a title, short summary and source link.',
      },
    ],
    ctaTitle: 'What should a referral know about you?',
    ctaDesc: 'Send a public profile and the type of consultation you want to receive.',
  },
};

export default function DivisionSquarespacePage({ divisionKey, navigate }) {
  const data = SQUARESPACE_DIVISION_PAGES[divisionKey] || SQUARESPACE_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.sq-div-anim', {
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
            className="sq-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              <div className="sq-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="sq-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="sq-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="sq-div-anim flex flex-wrap items-center gap-4">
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
            <div className="lg:col-span-5 sq-div-anim">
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
          <div className="lg:col-span-5 sq-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 sq-div-anim">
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
          <div className="sq-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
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
                className={`sq-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
          <div className="lg:col-span-5 sq-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              {data.scenarioEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.scenarioTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 sq-div-anim">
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

      {/* 05 — SELECTED SQUARESPACE PROJECT — PEDESTAL DESIGN */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="sq-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED SQUARESPACE PROJECT
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected Squarespace Project — Pedestal Design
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
            className="sq-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div
                className="lg:col-span-6 relative aspect-[16/10] w-full h-full flex flex-col justify-between p-7 sm:p-10 text-white"
                style={{ background: 'linear-gradient(135deg, #1d2420 0%, #111513 100%)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-[0.16em] text-[#CAFB3D]">
                    SQUARESPACE
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/50">
                    PEDESTAL.DESIGN
                  </span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-[1.05] text-white mb-2">
                    SPATIAL DESIGN MONOGRAPH
                  </div>
                  <div className="text-xs sm:text-sm text-white/70">
                    Minimalist editorial grid &amp; inquiry flow
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                  Pedestal Design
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
            className="sq-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
            className="sq-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
        <div className="sq-div-anim mb-8">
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
                className={`sq-div-anim rounded-2xl border transition-colors ${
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
        <div className="sq-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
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
