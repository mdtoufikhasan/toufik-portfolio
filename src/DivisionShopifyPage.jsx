import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CircleButton, CircleBox } from './app.jsx';

export const SHOPIFY_DIVISION_PAGES = {
  dhaka: {
    city: 'Dhaka',
    badge: 'SHOPIFY DEVELOPMENT • DHAKA, BANGLADESH',
    breadcrumb: 'Shopify Developer in Dhaka',
    seoTitle: 'Shopify Developer in Dhaka | Fashion Stores & Liquid',
    metaDesc:
      'Hire Md Toufik Hasan in Dhaka to turn a Figma design into a Shopify store with editable lookbooks, color swatches and mobile shopping pages.',
    h1Lead: 'Shopify Developer in Dhaka for',
    h1Accent: 'Fashion Brands',
    heroDesc:
      'A customer taps a jacket in your lookbook. Can they find that exact color and check their size? I build Shopify stores that take shoppers from the outfit they liked to the item they can buy.',
    cardSub: 'Shopify Developer • Dhaka, Bangladesh',
    cardBadge: 'Fashion & Liquid',
    capabilities: ['Figma to Shopify', 'Custom Liquid', 'Color Swatches', 'Lookbooks', 'Mobile UX'],
    introTitle: 'Start with your next collection',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer in Dhaka. I work with founders and design teams on the details that make a collection easy to shop, from the first campaign image to the size shown in the cart.',
    servicesTitle: 'Shopify Website Design and Development for Dhaka',
    services: [
      {
        num: '01',
        title: 'Figma to Shopify development',
        desc: 'I turn approved desktop and mobile layouts into reusable sections, including the states a mockup can miss, like a sold-out size.',
        featured: true,
      },
      {
        num: '02',
        title: 'Custom Liquid sections',
        desc: 'Pair a campaign photo with links to the exact pieces in the shot. Your team can change the featured products for the next release.',
      },
      {
        num: '03',
        title: 'Fashion store setup',
        desc: 'I organize color and size combinations so shoppers can see what’s available without opening several product pages.',
      },
      {
        num: '04',
        title: 'Mobile product page design',
        desc: 'Keep fabric details, fit notes and the size guide close to the selection they explain.',
      },
      {
        num: '05',
        title: 'Shopify theme upgrades',
        desc: 'I compare custom sections with the new theme version and test your best-selling products in a preview before switching.',
      },
    ],
    scenarioEyebrow: 'COLLECTION LONGEVITY',
    scenarioTitle: 'Give a new arrival a permanent home',
    scenarioDesc:
      'For a Dhaka label releasing a limited collection, I’d keep the product URL stable when a campaign ends. Returning shoppers can still find the piece, see sold-out colors and explore related styles.',
    projectTitle: 'Amare The Label',
    projectIndustry: 'Fashion & Editorial',
    projectDesc:
      'The storefront pairs editorial lookbooks with color swatches so shoppers can explore a collection by style and shade.',
    projectImage: '/assets/amare-the-label.jpg',
    projectUrl: 'https://amarethelabel.nl/',
    costTitle: 'How much does Shopify website development cost in Dhaka?',
    costDesc:
      'A starter theme with a few custom sections can cover a first drop. A fully custom collection grid, multiple regional catalogs or a large migration change the estimate. Send your Figma file and one representative product for a scoped quote.',
    processDesc:
      'We’ll review one product on a phone first. Once the fit guide, color changes and cart details work together, I’ll apply the layout across the collection and show your team how to publish the next drop.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Dhaka business?',
        a: 'Ask to see how they’d handle a product with several sizes and colors. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Do I need finished Figma screens?',
        a: 'No. Send your brand guidelines, photography and two examples of layouts you like. We can agree on one product page before designing the rest.',
      },
      {
        q: '03. Can my team change a lookbook without code?',
        a: 'Yes. I can expose the image, caption and product links in the theme editor and walk your team through a new collection.',
      },
      {
        q: '04. How do we handle products that sell out in one size?',
        a: 'We can show unavailable combinations clearly and keep other sizes open for purchase. A restock alert can be added if your email tools support it.',
      },
    ],
    ctaTitle: 'Plan your next collection launch',
    ctaDesc:
      'Send your lookbook, a product link or a Figma frame. Tell me when the collection goes live.',
  },

  chattogram: {
    city: 'Chattogram',
    badge: 'SHOPIFY DEVELOPMENT • CHATTOGRAM',
    breadcrumb: 'Shopify Developer for Chattogram',
    seoTitle: 'Shopify Developer for Chattogram | Retail & Wholesale',
    metaDesc:
      'Build a Shopify store for retail and wholesale buyers in Chattogram. Get help with product catalogs, pack sizes, shipping rules and trade inquiries.',
    h1Lead: 'Shopify Development for Chattogram',
    h1Accent: 'Retailers and Suppliers',
    heroDesc:
      'A shopper needs one piece. A reseller wants the carton price. I build Shopify storefronts where both buyers can find the right quantity and know how to order.',
    cardSub: 'Shopify Developer • Serving Chattogram',
    cardBadge: 'Retail & Wholesale',
    capabilities: ['Product Catalogs', 'Wholesale Quotes', 'Shipping Rules', 'Pack Sizes', 'Dropshipping'],
    introTitle: 'What do your buyers mean by “one unit”?',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer based in Dhaka. I work remotely with Chattogram sellers to turn supplier sheets and trade terms into product pages a first-time buyer can understand.',
    servicesTitle: 'Shopify Website Design and Development for Chattogram',
    services: [
      {
        num: '01',
        title: 'Product catalog setup',
        desc: 'I organize item codes, pack counts, dimensions and materials so a customer can distinguish similar products.',
        featured: true,
      },
      {
        num: '02',
        title: 'Wholesale inquiries',
        desc: 'Let buyers share an item code, carton count and destination with your sales team before negotiating a price.',
      },
      {
        num: '03',
        title: 'Retail store design',
        desc: 'Keep the unit price, minimum quantity and available options together so customers know what will arrive.',
      },
      {
        num: '04',
        title: 'Shipping setup',
        desc: 'I review pickup, local delivery and shipment rules against sample orders from the areas you cover.',
      },
      {
        num: '05',
        title: 'Dropshipping store setup',
        desc: 'Separate supplier dispatch estimates from delivery times and make split shipments clear when items come from different sources.',
      },
    ],
    scenarioEyebrow: 'B2B & RETAIL FLOW',
    scenarioTitle: 'One catalog for two types of orders',
    scenarioDesc:
      'A Chittagong home goods importer might sell a single lamp online and quote separately for a hotel order. I’d show the retail price and carton dimensions on one page, with a dedicated link for project quantities.',
    projectTitle: 'Grace Street Candle Co.',
    projectIndustry: 'Retail & Home Goods',
    projectDesc:
      'Candles, room sprays and body oils share a single Shopify catalog. The product categories give shoppers a starting point even when they know only the format they want.',
    projectImage: '/assets/grace-street-candle.jpg',
    projectUrl: 'https://gracestreetcandleco.com/',
    costTitle: 'How much does Shopify website development cost in Chattogram?',
    costDesc:
      'A retail catalog with trade inquiries is a practical starting point. If you need buyer-specific pricing or account approvals, I’ll check your Shopify plan and app options before quoting those features.',
    processDesc:
      'Send your product sheet and two typical orders. I’ll build a sample category, confirm the sales units with you and test an order for collection as well as one for delivery.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Chittagong business?',
        a: 'Ask to see how they’d handle a wholesale inquiry and a retail order. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can wholesale buyers see separate prices?',
        a: 'That depends on the store setup. We can review account-based pricing options or keep negotiated prices in a direct quote process.',
      },
      {
        q: '03. Can we migrate a spreadsheet of products?',
        a: 'Yes. I’ll check a small sample for duplicate codes, image links and inconsistent units before importing the rest.',
      },
      {
        q: '04. Can customers order products with different lead times?',
        a: 'We can explain dispatch dates on each product and agree on how mixed baskets should be handled before launch.',
      },
    ],
    ctaTitle: 'Bring me your most complicated order',
    ctaDesc:
      'Send one product sheet and a typical buyer question. I’ll suggest how your store can answer it.',
  },

  rajshahi: {
    city: 'Rajshahi',
    badge: 'SHOPIFY DEVELOPMENT • RAJSHAHI',
    breadcrumb: 'Shopify Developer for Rajshahi',
    seoTitle: 'Shopify Developer for Rajshahi | Preorders & Campaigns',
    metaDesc:
      'Launch a Shopify campaign for your Rajshahi business. Get mobile landing pages, preorder setup and editable product sections for each new batch.',
    h1Lead: 'Shopify Developer for',
    h1Accent: 'Rajshahi Businesses',
    heroDesc:
      'When the next batch is ready, your customers need three details fast. What can they order, how much will they receive and when will it ship?',
    cardSub: 'Shopify Developer • Serving Rajshahi',
    cardBadge: 'Preorders & Campaigns',
    capabilities: ['Shopify Landing Pages', 'Preorder Setup', 'Product Variants', 'Figma to Shopify', 'Seasonal Redesign'],
    introTitle: 'A storefront that follows your harvest calendar',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer in Dhaka serving Rajshahi remotely. I build campaign pages that your team can update from early interest through the final dispatch.',
    servicesTitle: 'Shopify Website Design and Development for Rajshahi',
    services: [
      {
        num: '01',
        title: 'Shopify landing pages',
        desc: 'Match the product, price and photo in your ad to the first screen a shopper sees.',
        featured: true,
      },
      {
        num: '02',
        title: 'Preorder setup',
        desc: 'I’ll review compatible preorder tools and help you display an estimated dispatch window before customers commit.',
      },
      {
        num: '03',
        title: 'Product variants',
        desc: 'Organize varieties and box weights so customers can compare options without guessing which price applies.',
      },
      {
        num: '04',
        title: 'Figma to Shopify',
        desc: 'Turn a campaign design into editable sections for batch notices, photos and frequently asked questions.',
      },
      {
        num: '05',
        title: 'Seasonal store redesign',
        desc: 'Replace expired promotions with an update or a signup option while keeping useful product details available.',
      },
    ],
    scenarioEyebrow: 'BATCH MANAGEMENT',
    scenarioTitle: 'What happens when the last box sells?',
    scenarioDesc:
      'For a mango seller in Rajshahi or Chapainawabganj, I’d keep a sold-out variety visible with the next expected update. Customers who arrive from an older post can find another batch or opt into news about the next one.',
    projectTitle: 'The Velvet Embrace',
    projectIndustry: 'Seasonal Gifts & Subscriptions',
    projectDesc:
      'Seasonal gift boxes and subscription options share a storefront. The collection pages show how recurring gifts can sit alongside individual offers.',
    projectImage: '/assets/the-velvet-embrace.jpg',
    projectUrl: 'https://thevelvetembrace.com/',
    costTitle: 'How much does Shopify website development cost in Rajshahi?',
    costDesc:
      'If you’re testing one offer, I’d quote one landing page and a product template first. Batch limits, deposits or multiple fulfillment windows need extra setup and may involve an app fee.',
    processDesc:
      'We’ll map each selling stage, preview one box size on a phone and test the change from available to sold out. I’ll show your team where to update dispatch dates.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Rajshahi business?',
        a: 'Ask to see how they’d handle a preorder that reaches its limit. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can we collect interest before the harvest date is certain?',
        a: 'Yes. We can start with a notification signup and open orders once you confirm dates and quantities.',
      },
      {
        q: '03. Will I need a new page for each batch?',
        a: 'Usually the same product template works. Separate pages make sense when varieties have different uses, photos or shipping terms.',
      },
      {
        q: '04. What if the dispatch date changes?',
        a: 'I’ll give you a place to update the public notice. Customers with existing orders also need a direct update through your order or email system.',
      },
    ],
    ctaTitle: 'Set a date for your next campaign',
    ctaDesc: 'Share the offer, box sizes and expected dispatch window. We’ll work back from opening day.',
  },

  khulna: {
    city: 'Khulna',
    badge: 'SHOPIFY DEVELOPMENT • KHULNA',
    breadcrumb: 'Shopify Developer for Khulna',
    seoTitle: 'Shopify Developer for Khulna | Catalogs & Delivery',
    metaDesc:
      'Build a Shopify store for your Khulna business with clear pack sizes, delivery areas and pickup options. Get theme customization and migration support.',
    h1Lead: 'Shopify Store Development for',
    h1Accent: 'Khulna Businesses',
    heroDesc:
      'Some products can ship nationwide. Others are available only for local pickup. I make those differences clear while shoppers are still choosing what to buy.',
    cardSub: 'Shopify Developer • Serving Khulna',
    cardBadge: 'Catalogs & Delivery',
    capabilities: ['Product Customization', 'Local Pickup', 'Delivery Rules', 'Theme Customization', 'Store Migration'],
    introTitle: 'Give delivery details a place on the product page',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer based in Dhaka. I work remotely with Khulna merchants to build stores around the way orders are packed, collected and delivered.',
    servicesTitle: 'Shopify Website Design and Development for Khulna',
    services: [
      {
        num: '01',
        title: 'Product page customization',
        desc: 'Show net weight, pack quantity and handling notes alongside the product option the customer selects.',
        featured: true,
      },
      {
        num: '02',
        title: 'Local pickup setup',
        desc: 'Make collection points and pickup instructions easy to review before an order is placed.',
      },
      {
        num: '03',
        title: 'Delivery rules',
        desc: 'I map your actual delivery areas to available shipping settings and identify exceptions that need a different approach.',
      },
      {
        num: '04',
        title: 'Theme customization',
        desc: 'Create reusable labels for made-to-order products, pickup-only items and order cutoffs.',
      },
      {
        num: '05',
        title: 'Store migration',
        desc: 'I sample product records, check weight units and map old product links to the new catalog.',
      },
    ],
    scenarioEyebrow: 'DELIVERY RESTRICTIONS',
    scenarioTitle: 'Can everything in this basket travel together?',
    scenarioDesc:
      'A Khulna producer might offer a chilled package locally and a shelf-stable gift box for wider delivery. I’d test each separately and together, then make any restrictions visible before checkout.',
    projectTitle: 'Alexander Marie Parfums',
    projectIndustry: 'Fragrance & Discovery',
    projectDesc:
      'The fragrance catalog presents discovery sets alongside full-size products, giving shoppers two ways to explore a scent.',
    projectImage: '/assets/alexander-marie.jpg',
    projectUrl: 'https://shopalexandermarieparfums.com/',
    costTitle: 'How much does Shopify website development cost in Khulna?',
    costDesc:
      'A small catalog with one pickup point is relatively simple to scope. Product-specific delivery limits, multiple pickup locations or a large import take more testing. I’ll separate that work in the quote.',
    processDesc:
      'We’ll start with a delivery table. I’ll build the product template and check sample addresses inside and outside your delivery area, then review the order confirmation with you.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Khulna business?',
        a: 'Ask to see how they’d handle an order that includes different delivery rules. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can we limit delivery for certain products?',
        a: 'We can review product groups, shipping profiles and compatible apps against your rules. I’ll flag any limits before we commit to the setup.',
      },
      {
        q: '03. Can trade buyers request larger packs?',
        a: 'Yes. A trade inquiry can include the product name, preferred pack size and quantity so your team can confirm availability.',
      },
      {
        q: '04. Can you keep our existing photography?',
        a: 'Yes. I’ll check image quality, crop consistency and file sizes, then reuse suitable photos across the new catalog.',
      },
    ],
    ctaTitle: 'Map your delivery options',
    ctaDesc: 'Send the products you sell, the places you deliver and one order that needs special handling.',
  },

  sylhet: {
    city: 'Sylhet',
    badge: 'SHOPIFY DEVELOPMENT • SYLHET',
    breadcrumb: 'Shopify Developer for Sylhet',
    seoTitle: 'Shopify Developer for Sylhet | Gifts & Store Migration',
    metaDesc:
      'Sell gift boxes online with a Shopify store built for Sylhet businesses. Get custom themes, gift options and help moving an existing store.',
    h1Lead: 'Shopify Developer for Sylhet',
    h1Accent: 'Gift and Retail Brands',
    heroDesc:
      'One person chooses the gift. Someone else receives it. I build stores that make the recipient, delivery details and gift message clear from the product page onward.',
    cardSub: 'Shopify Developer • Serving Sylhet',
    cardBadge: 'Gifts & Migration',
    capabilities: ['Gift Store Design', 'Custom Themes', 'Gift Messages', 'Store Migration', 'Shopify Redesign'],
    introTitle: 'Think about both sides of a gift order',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Shopify developer serving Sylhet remotely. I help owners and local fulfillment teams agree on the details they need to prepare each order.',
    servicesTitle: 'Shopify Website Design and Development for Sylhet',
    services: [
      {
        num: '01',
        title: 'Gift store design',
        desc: 'Show exactly what’s in each box, how it’s wrapped and which items customers can change.',
        featured: true,
      },
      {
        num: '02',
        title: 'Custom Shopify theme development',
        desc: 'I build editable layouts for occasions, recipient guides and limited collections so you can reuse them across seasons.',
      },
      {
        num: '03',
        title: 'Gift message setup',
        desc: 'Collect a note with the relevant item and check that the packing team can find it on the order.',
      },
      {
        num: '04',
        title: 'Store migration',
        desc: 'I map product and collection links, check customer records and identify any accounts or subscriptions that need special handling.',
      },
      {
        num: '05',
        title: 'Shopify redesign',
        desc: 'Bring delivery dates, gift options and product contents closer to the buy button on mobile.',
      },
    ],
    scenarioEyebrow: 'CROSS-BORDER GIFTING',
    scenarioTitle: 'Ordering from abroad for a family in Sylhet',
    scenarioDesc:
      'A shopper overseas may need to pay with their own details while a relative in Sylhet receives the parcel. We’ll check supported payments, delivery coverage and which contact gets each message before advertising that option.',
    projectTitle: 'The Velvet Embrace',
    projectIndustry: 'Gifts & Subscriptions',
    projectDesc:
      'Seasonal gift boxes and subscription options share a storefront. The collection pages show how recurring gifts can sit alongside individual offers.',
    projectImage: '/assets/the-velvet-embrace.jpg',
    projectUrl: 'https://thevelvetembrace.com/',
    costTitle: 'How much does Shopify website development cost in Sylhet?',
    costDesc:
      'Start with a few fixed gift boxes and a simple note field. Build-your-own bundles, date selection and recurring gifts need additional testing. I’ll flag app subscriptions separately.',
    processDesc:
      'I’ll follow one gift from selection to packing. We’ll check the buyer receipt, recipient details and what happens when a requested item is unavailable.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Sylhet business?',
        a: 'Ask to see how they’d handle a complete order placed from a shared link. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can I manage the store from overseas?',
        a: 'Yes. We can map staff responsibilities and configure available account permissions for the people managing products and orders.',
      },
      {
        q: '03. Can we keep our existing domain?',
        a: 'Usually. I’ll check access and plan the switch, including redirects for important pages that change address.',
      },
      {
        q: '04. Can I sell recurring gift boxes?',
        a: 'I’ll check the available subscription tools and payment provider first. If recurring billing isn’t supported, we can offer a prepaid set of deliveries.',
      },
    ],
    ctaTitle: 'Walk me through a gift order',
    ctaDesc: 'Tell me who places it, who receives it and what your team needs to prepare the parcel.',
  },

  barishal: {
    city: 'Barishal',
    badge: 'SHOPIFY DEVELOPMENT • BARISHAL',
    breadcrumb: 'Shopify Developer for Barishal',
    seoTitle: 'Shopify Developer for Barishal | First Online Stores',
    metaDesc:
      'Move from chat orders to a Shopify store for your Barishal business. Start with a small catalog, clear prices and delivery options customers can check.',
    h1Lead: 'Shopify Developer for Small Businesses in',
    h1Accent: 'Barishal',
    heroDesc:
      'If your inbox fills up with “Price?” and “Is this available?”, give every product a link that answers both questions and lets customers order.',
    cardSub: 'Shopify Developer • Serving Barishal',
    cardBadge: 'First Online Stores',
    capabilities: ['First Store Setup', 'Theme Customization', 'Product Uploads', 'Mobile Landing Pages', 'Order Support'],
    introTitle: 'Keep the conversation for questions that need you',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer based in Dhaka. I work remotely with Barishal sellers who are ready to organize their first online catalog while keeping the personal service customers know.',
    servicesTitle: 'Shopify Website Design and Development for Barishal',
    services: [
      {
        num: '01',
        title: 'First store setup',
        desc: 'I’ll configure the storefront, navigation and contact details around the first products you want to sell.',
        featured: true,
      },
      {
        num: '02',
        title: 'Shopify theme customization',
        desc: 'Use your own colors and photography on a theme that fits your catalog and is easy to edit.',
      },
      {
        num: '03',
        title: 'Product uploads',
        desc: 'I organize product names, photos, sizes and stock so each shared link shows the right offer.',
      },
      {
        num: '04',
        title: 'Mobile landing pages',
        desc: 'Give a featured product its own page with price, options, delivery details and a visible order button.',
      },
      {
        num: '05',
        title: 'Order support',
        desc: 'I walk you through a sample order, a cancellation and a stock update so you can run the shop after launch.',
      },
    ],
    scenarioEyebrow: 'SOCIAL TO STOREFRONT',
    scenarioTitle: 'From a Facebook post to a confirmed order',
    scenarioDesc:
      'A Barisal clothing seller can share a link to the exact design in a post. Shoppers select the available size and color themselves. Your team receives those choices with the order and can follow up if needed.',
    projectTitle: 'Amare The Label',
    projectIndustry: 'Fashion & Lookbooks',
    projectDesc:
      'The storefront pairs editorial lookbooks with color swatches so shoppers can explore a collection by style and shade.',
    projectImage: '/assets/amare-the-label.jpg',
    projectUrl: 'https://amarethelabel.nl/',
    costTitle: 'How much does Shopify website development cost in Barishal?',
    costDesc:
      'For a first store, I’d use an existing theme and put the budget toward accurate product listings and a tested ordering process. We can price a custom design later if you outgrow the theme.',
    processDesc:
      'Choose five representative items. I’ll set them up, test the shopping experience on a phone and teach you how to add the sixth item yourself.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Barisal business?',
        a: 'Ask to see how they’d handle a gift order with a separate delivery address. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can I keep taking questions by message?',
        a: 'Yes. We can add a contact option near the product so shoppers can ask about fit or availability before buying.',
      },
      {
        q: '03. Can I offer cash on delivery?',
        a: 'We’ll review your courier process and configure an available manual payment option where appropriate. I’ll show you how to distinguish unpaid orders.',
      },
      {
        q: '04. What do I need before starting?',
        a: 'Send product photos, prices, available options, delivery charges and your return policy. A simple spreadsheet is fine.',
      },
    ],
    ctaTitle: 'Launch with your best sellers',
    ctaDesc: 'Send me the products customers ask about most. I’ll outline a first store you can manage yourself.',
  },

  rangpur: {
    city: 'Rangpur',
    badge: 'SHOPIFY DEVELOPMENT • RANGPUR',
    breadcrumb: 'Shopify Developer for Rangpur',
    seoTitle: 'Shopify Developer for Rangpur | Speed & Theme Fixes',
    metaDesc:
      'Get a slow Shopify store or broken theme reviewed. I help Rangpur merchants fix mobile product pages, improve speed and prepare for campaigns.',
    h1Lead: 'Shopify Developer for',
    h1Accent: 'Rangpur Online Stores',
    heroDesc:
      'Your ad opens the right page, but the size selector freezes or the cart shows the wrong item. I follow the same steps as your customer to find where the order breaks down.',
    cardSub: 'Shopify Developer • Serving Rangpur',
    cardBadge: 'Speed & Theme Fixes',
    capabilities: ['Speed Optimization', 'Liquid Bug Fixes', 'Custom Themes', 'Landing Redesign', 'Shopify Maintenance'],
    introTitle: 'Bring me the problem you can show on your phone',
    introDesc:
      'I’m Md Toufik Hasan, a Dhaka-based freelance Shopify developer helping Rangpur businesses remotely. I take on individual theme fixes as well as complete storefront builds.',
    servicesTitle: 'Shopify Website Design and Development for Rangpur',
    services: [
      {
        num: '01',
        title: 'Shopify speed optimization',
        desc: 'I compare a landing page, a collection and a product page to identify which images, apps or scripts slow each one down.',
        featured: true,
      },
      {
        num: '02',
        title: 'Liquid bug fixes',
        desc: 'I trace problems with option selectors, inventory messages and cart updates in a duplicate theme where possible.',
      },
      {
        num: '03',
        title: 'Custom Shopify themes',
        desc: 'I build editable sections for offers, customer questions and product details your team changes often.',
      },
      {
        num: '04',
        title: 'Landing page redesign',
        desc: 'I match the page to the campaign and keep important options visible when shoppers open the link on mobile.',
      },
      {
        num: '05',
        title: 'Shopify maintenance',
        desc: 'After a theme change, I retest navigation, product selection and the handoff to checkout.',
      },
    ],
    scenarioEyebrow: 'PERFORMANCE AUDIT',
    scenarioTitle: 'What a useful speed review looks like',
    scenarioDesc:
      'For a Rangpur shop running ads for a winter collection, I’d start with the exact link in the ad. I compare the same page before and after changes and report what improved, what stayed slow and which app still needs attention.',
    projectTitle: 'BILLYUNAYR',
    projectIndustry: 'Streetwear & Editorial',
    projectDesc:
      'An editorial Shopify storefront for streetwear releases, with lookbooks that introduce each drop and link the collection to the products.',
    projectImage: '/assets/billyunayr.jpg',
    projectUrl: 'https://billyunayr.com/',
    costTitle: 'How much does Shopify website development cost in Rangpur?',
    costDesc:
      'A reproducible bug may need only a focused repair. I’ll quote that separately from a larger theme rebuild and explain which changes are essential before your next campaign.',
    processDesc:
      'Share a public link, phone model and steps to reproduce the issue. I’ll test the fix in preview, ask you to check it and repeat the original steps after publishing.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Rangpur business?',
        a: 'Ask to see how they’d handle a before-and-after test on the same device. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Will you remove my Shopify apps?',
        a: 'I’ll identify what each app contributes and discuss any removal with you. A slower widget may still be important to customers.',
      },
      {
        q: '03. Can you guarantee a perfect speed score?',
        a: 'No. Device, network and third-party scripts affect results. I’ll compare the same pages under similar conditions and show you the difference.',
      },
      {
        q: '04. Can you fix a cart issue without redesigning the store?',
        a: 'Often, yes. I’ll check theme behavior and app interactions first, then scope the smallest change that resolves it.',
      },
    ],
    ctaTitle: 'Send the link that’s giving you trouble',
    ctaDesc:
      'Tell me which button you tapped and what happened next. A screenshot with private details hidden helps.',
  },

  mymensingh: {
    city: 'Mymensingh',
    badge: 'SHOPIFY DEVELOPMENT • MYMENSINGH',
    breadcrumb: 'Shopify Developer for Mymensingh',
    seoTitle: 'Shopify Developer for Mymensingh | Product Catalogs',
    metaDesc:
      'Organize your Shopify catalog with clear product options, supplier details and collections. Remote store setup and redesign for Mymensingh sellers.',
    h1Lead: 'Shopify Store Development for',
    h1Accent: 'Mymensingh Sellers',
    heroDesc:
      'Help shoppers choose the right edition, pack or model the first time. I design catalogs where customers can see the differences before they add an item to the cart.',
    cardSub: 'Shopify Developer • Serving Mymensingh',
    cardBadge: 'Product Catalogs',
    capabilities: ['Store Setup', 'Collection Design', 'Data Migration', 'Dropshipping', 'Theme Redesign'],
    introTitle: 'A useful catalog starts with how people ask for things',
    introDesc:
      'I’m Md Toufik Hasan, a freelance Shopify developer based in Dhaka. I work remotely with Mymensingh sellers to turn supplier descriptions and inventory sheets into language their customers recognize.',
    servicesTitle: 'Shopify Website Design and Development for Mymensingh',
    services: [
      {
        num: '01',
        title: 'Shopify store setup',
        desc: 'Group products by how customers shop, whether that’s by course, use or compatible equipment.',
        featured: true,
      },
      {
        num: '02',
        title: 'Collection design',
        desc: 'Create category pages with filters that help customers narrow a long list to a few relevant choices.',
      },
      {
        num: '03',
        title: 'Product data migration',
        desc: 'I review supplier codes, titles and duplicates before importing products and checking the results against your original sheet.',
      },
      {
        num: '04',
        title: 'Dropshipping store development',
        desc: 'Display supplier-specific dispatch windows, explain split deliveries and check what happens when stock runs out.',
      },
      {
        num: '05',
        title: 'Theme redesign',
        desc: 'I bring compatibility notes, pack quantities and version details closer to the selection controls on small screens.',
      },
    ],
    scenarioEyebrow: 'CATALOG PRECISION',
    scenarioTitle: 'How do you prevent an order for the wrong edition?',
    scenarioDesc:
      'For a Mymensingh bookshop, I’d let students browse by course, then check the author, edition and cover on the product page. A bundle can list each included title so buyers can spot what they already own.',
    projectTitle: 'Alexander Marie Parfums',
    projectIndustry: 'Fragrance & Discovery',
    projectDesc:
      'The fragrance catalog presents discovery sets alongside full-size products, giving shoppers two ways to explore a scent.',
    projectImage: '/assets/alexander-marie.jpg',
    projectUrl: 'https://shopalexandermarieparfums.com/',
    costTitle: 'How much does Shopify website development cost in Mymensingh?',
    costDesc:
      'The condition of your product sheet matters as much as the number of items. I’ll separate catalog cleanup, theme work and supplier integration so you can choose what to handle in-house.',
    processDesc:
      'We’ll review a sample of ten products, agree on naming and filters, then test search results with the phrases customers actually use. After import, I’ll show staff how to keep the catalog consistent.',
    faqs: [
      {
        q: '01. How do I choose the best Shopify developer for my Mymensingh business?',
        a: 'Ask to see how they’d handle a search for two nearly identical items. Before you hire me, we’ll agree on what I’ll build, how we’ll test it and what your team will manage.',
      },
      {
        q: '02. Can we sell individual items and sets?',
        a: 'Yes. I’ll review how stock should change when someone orders a set and whether a compatible bundle tool is needed.',
      },
      {
        q: '03. Can you connect a dropshipping supplier?',
        a: 'I’ll review the supplier’s available app or feed and test a sample item before quoting automatic updates.',
      },
      {
        q: '04. Can you redesign the store without changing product links?',
        a: 'I’ll retain working product handles where possible and prepare redirects for any addresses that have to change.',
      },
    ],
    ctaTitle: 'Start with a sample of your inventory',
    ctaDesc:
      'Send a few product rows and the question customers ask most. I’ll suggest a clearer way to organize your store.',
  },
};

export default function DivisionShopifyPage({ divisionKey, navigate }) {
  const data = SHOPIFY_DIVISION_PAGES[divisionKey] || SHOPIFY_DIVISION_PAGES.dhaka;
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.shp-div-anim', {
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
            className="shp-div-anim text-[11px] font-bold tracking-[0.16em] uppercase opacity-65 mb-8 flex flex-wrap gap-2"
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
              <div className="shp-div-anim inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-charcoal/15 dark:border-white/15 bg-white/70 dark:bg-charcoal-card/80 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-5">
                <span className="w-2 h-2 rounded-full bg-volt-light dark:bg-volt animate-pulse" />
                {data.badge}
              </div>

              <h1 className="shp-div-anim text-[clamp(2.2rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.035em] mb-6">
                {data.h1Lead}{' '}
                <span className="text-volt-light dark:text-volt">{data.h1Accent}</span>
              </h1>

              <p className="shp-div-anim text-base sm:text-lg leading-relaxed text-charcoal/75 dark:text-white/75 max-w-2xl mb-8">
                {data.heroDesc}
              </p>

              <div className="shp-div-anim flex flex-wrap items-center gap-4">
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
                  Explore My Work ↗
                </CircleButton>
              </div>
            </div>

            {/* Glassmorphic Snapshot Card */}
            <div className="lg:col-span-5 shp-div-anim">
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
          <div className="lg:col-span-5 shp-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              MEET YOUR DEVELOPER
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.introTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 shp-div-anim">
            <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-charcoal/80 dark:text-white/80 mb-6">
              <p>{data.introDesc}</p>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('about')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              More About Me ↗
            </CircleButton>
          </div>
        </div>
      </section>

      {/* 03 — SERVICES SECTION */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="shp-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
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
                className={`shp-div-anim relative overflow-hidden rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${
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
          <div className="lg:col-span-5 shp-div-anim">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
              {data.scenarioEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              {data.scenarioTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 shp-div-anim">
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

      {/* 05 — SELECTED SHOPIFY WORK */}
      <section className="w-full border-b border-charcoal/12 dark:border-white/10">
        <div className="w-full max-w-[1520px] mx-auto px-[clamp(16px,3vw,40px)] py-[clamp(48px,6vw,88px)]">
          <div className="shp-div-anim flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-volt-light dark:text-volt mb-2.5">
                SELECTED SHOPIFY WORK
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Selected Shopify Work — {data.projectTitle}
              </h2>
            </div>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-volt text-charcoal-ink"
              className="px-6 py-3 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              All Projects ↗
            </CircleButton>
          </div>

          <CircleBox
            as="article"
            overlayClass="bg-volt/10"
            className="shp-div-anim rounded-3xl overflow-hidden bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] w-full h-full overflow-hidden bg-paper-alt dark:bg-charcoal-ink">
                <img
                  src={data.projectImage}
                  alt={data.projectTitle}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-charcoal/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                  {data.projectIndustry}
                </span>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
                  {data.projectTitle}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 dark:text-white/75 mb-7">
                  {data.projectDesc}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <CircleButton
                    as="a"
                    href={data.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    overlayClass="bg-volt-deep text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] border border-charcoal dark:border-volt"
                  >
                    View Project ↗
                  </CircleButton>
                  <CircleButton
                    type="button"
                    onClick={() => navigate('works')}
                    overlayClass="bg-volt text-charcoal-ink"
                    className="px-6 py-3.5 rounded-full border border-charcoal/25 dark:border-white/25 text-xs font-extrabold uppercase tracking-[0.14em]"
                  >
                    All Projects ↗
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
            className="shp-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
                Request a Quote ↗
              </CircleButton>
            </div>
          </CircleBox>

          <CircleBox
            overlayClass="bg-volt/12"
            className="shp-div-anim rounded-3xl p-7 sm:p-10 bg-white dark:bg-charcoal-card border border-charcoal/12 dark:border-white/10 flex flex-col justify-between"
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
        <div className="shp-div-anim mb-8">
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
                className={`shp-div-anim rounded-2xl border transition-colors ${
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
        <div className="shp-div-anim w-full bg-volt text-charcoal-ink px-6 sm:px-12 py-14 sm:py-16 text-center">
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
              Discuss Your Store ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              overlayClass="bg-charcoal-ink text-white"
              className="px-8 py-3.5 rounded-full border border-charcoal-ink/40 text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em]"
            >
              View My Work ↗
            </CircleButton>
          </div>
        </div>
      </section>
    </main>
  );
}
