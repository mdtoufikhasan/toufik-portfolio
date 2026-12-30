import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UsaDirectoryPage, UsStateLandingPage, STATE_PAGES_DATA } from './usaStates.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import BlogArticleView from './BlogArticleView.jsx';
import WordPressDevelopmentPage from './WordPressDevelopmentPage.jsx';
import AlabamaWordPressPage from './AlabamaWordPressPage.jsx';
import AlaskaWordPressPage from './AlaskaWordPressPage.jsx';
import ArizonaWordPressPage from './ArizonaWordPressPage.jsx';
import ArkansasWordPressPage from './ArkansasWordPressPage.jsx';
import CaliforniaWordPressPage from './CaliforniaWordPressPage.jsx';
import ColoradoWordPressPage from './ColoradoWordPressPage.jsx';
import ConnecticutWordPressPage from './ConnecticutWordPressPage.jsx';
import DelawareWordPressPage from './DelawareWordPressPage.jsx';
import FloridaWordPressPage from './FloridaWordPressPage.jsx';
import GeorgiaWordPressPage from './GeorgiaWordPressPage.jsx';
import HawaiiWordPressPage from './HawaiiWordPressPage.jsx';
import IdahoWordPressPage from './IdahoWordPressPage.jsx';
import IllinoisWordPressPage from './IllinoisWordPressPage.jsx';
import IndianaWordPressPage from './IndianaWordPressPage.jsx';
import IowaWordPressPage from './IowaWordPressPage.jsx';
import KansasWordPressPage from './KansasWordPressPage.jsx';
import KentuckyWordPressPage from './KentuckyWordPressPage.jsx';
import LouisianaWordPressPage from './LouisianaWordPressPage.jsx';
import MaineWordPressPage from './MaineWordPressPage.jsx';
import MarylandWordPressPage from './MarylandWordPressPage.jsx';
import MassachusettsWordPressPage from './MassachusettsWordPressPage.jsx';
import MichiganWordPressPage from './MichiganWordPressPage.jsx';
import MinnesotaWordPressPage from './MinnesotaWordPressPage.jsx';
import MississippiWordPressPage from './MississippiWordPressPage.jsx';
import MissouriWordPressPage from './MissouriWordPressPage.jsx';
import MontanaWordPressPage from './MontanaWordPressPage.jsx';
import NebraskaWordPressPage from './NebraskaWordPressPage.jsx';
import NevadaWordPressPage from './NevadaWordPressPage.jsx';
import NewHampshireWordPressPage from './NewHampshireWordPressPage.jsx';
import NewJerseyWordPressPage from './NewJerseyWordPressPage.jsx';
import NewMexicoWordPressPage from './NewMexicoWordPressPage.jsx';
import NewYorkWordPressPage from './NewYorkWordPressPage.jsx';
import NorthCarolinaWordPressPage from './NorthCarolinaWordPressPage.jsx';
import NorthDakotaWordPressPage from './NorthDakotaWordPressPage.jsx';
import OhioWordPressPage from './OhioWordPressPage.jsx';
import OklahomaWordPressPage from './OklahomaWordPressPage.jsx';
import OregonWordPressPage from './OregonWordPressPage.jsx';
import PennsylvaniaWordPressPage from './PennsylvaniaWordPressPage.jsx';
import RhodeIslandWordPressPage from './RhodeIslandWordPressPage.jsx';
import SouthCarolinaWordPressPage from './SouthCarolinaWordPressPage.jsx';
import SouthDakotaWordPressPage from './SouthDakotaWordPressPage.jsx';
import TennesseeWordPressPage from './TennesseeWordPressPage.jsx';
import TexasWordPressPage from './TexasWordPressPage.jsx';
import UtahWordPressPage from './UtahWordPressPage.jsx';
import VermontWordPressPage from './VermontWordPressPage.jsx';
import VirginiaWordPressPage from './VirginiaWordPressPage.jsx';
import WashingtonWordPressPage from './WashingtonWordPressPage.jsx';
import WestVirginiaWordPressPage from './WestVirginiaWordPressPage.jsx';
import WisconsinWordPressPage from './WisconsinWordPressPage.jsx';
import WyomingWordPressPage from './WyomingWordPressPage.jsx';
import DhakaWordPressPage from './DhakaWordPressPage.jsx';
import ChattogramWordPressPage from './ChattogramWordPressPage.jsx';
import RajshahiWordPressPage from './RajshahiWordPressPage.jsx';
import KhulnaWordPressPage from './KhulnaWordPressPage.jsx';
import SylhetWordPressPage from './SylhetWordPressPage.jsx';
import BarishalWordPressPage from './BarishalWordPressPage.jsx';
import RangpurWordPressPage from './RangpurWordPressPage.jsx';
import MymensinghWordPressPage from './MymensinghWordPressPage.jsx';
import DivisionShopifyPage, { SHOPIFY_DIVISION_PAGES } from './DivisionShopifyPage.jsx';
import DivisionWixPage, { WIX_DIVISION_PAGES } from './DivisionWixPage.jsx';
import DivisionSquarespacePage, { SQUARESPACE_DIVISION_PAGES } from './DivisionSquarespacePage.jsx';
import DivisionSeoExpertPage, { SEO_DIVISION_PAGES } from './DivisionSeoExpertPage.jsx';
import DivisionAeoExpertPage, { AEO_DIVISION_PAGES } from './DivisionAeoExpertPage.jsx';
import DivisionGeoExpertPage, { GEO_DIVISION_PAGES } from './DivisionGeoExpertPage.jsx';
import AlabamaShopifyPage from './AlabamaShopifyPage.jsx';
import AlaskaShopifyPage from './AlaskaShopifyPage.jsx';
import ArizonaShopifyPage from './ArizonaShopifyPage.jsx';
import ArkansasShopifyPage from './ArkansasShopifyPage.jsx';
import CaliforniaShopifyPage from './CaliforniaShopifyPage.jsx';
import ColoradoShopifyPage from './ColoradoShopifyPage.jsx';
import ConnecticutShopifyPage from './ConnecticutShopifyPage.jsx';
import DelawareShopifyPage from './DelawareShopifyPage.jsx';
import FloridaShopifyPage from './FloridaShopifyPage.jsx';
import GeorgiaShopifyPage from './GeorgiaShopifyPage.jsx';
import HawaiiShopifyPage from './HawaiiShopifyPage.jsx';
import IdahoShopifyPage from './IdahoShopifyPage.jsx';
import IllinoisShopifyPage from './IllinoisShopifyPage.jsx';
import IndianaShopifyPage from './IndianaShopifyPage.jsx';
import IowaShopifyPage from './IowaShopifyPage.jsx';
import KansasShopifyPage from './KansasShopifyPage.jsx';
import KentuckyShopifyPage from './KentuckyShopifyPage.jsx';
import LouisianaShopifyPage from './LouisianaShopifyPage.jsx';
import MaineShopifyPage from './MaineShopifyPage.jsx';
import MarylandShopifyPage from './MarylandShopifyPage.jsx';
import MassachusettsShopifyPage from './MassachusettsShopifyPage.jsx';
import MichiganShopifyPage from './MichiganShopifyPage.jsx';
import MinnesotaShopifyPage from './MinnesotaShopifyPage.jsx';
import MississippiShopifyPage from './MississippiShopifyPage.jsx';

gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   DATA — TOUFIK (CMS DEVELOPER & DIGITAL MARKETING: SEO, AEO, GEO)
   ========================================================================== */
const CAPABILITIES = [
  {
    slug: 'wordpress',
    code: 'CMS SYSTEMS // 01',
    title: 'WORDPRESS DEVELOPMENT',
    tabName: 'WORDPRESS',
    desc: 'Custom WordPress websites, Elementor & WooCommerce builds, ACF architectures, and Core Web Vitals tuning engineered for effortless management and rapid scaling.',
    tags: ['WORDPRESS', 'WOOCOMMERCE', 'ELEMENTOR', 'ACF PRO', 'SPEED TUNING'],
    num: '01',
  },
  {
    slug: 'shopify',
    code: 'E-COMMERCE // 02',
    title: 'SHOPIFY STORES',
    tabName: 'SHOPIFY STORES',
    desc: 'Conversion-engineered Shopify storefronts, custom Liquid sections, high-AOV product funnels, payment integrations, and mobile-first shopping experiences.',
    tags: ['SHOPIFY', 'LIQUID', 'THEME DESIGN', 'CRO', 'STORE SETUP'],
    num: '02',
  },
  {
    slug: 'wix-squarespace',
    code: 'WEB PLATFORMS // 03',
    title: 'WIX & SQUARESPACE',
    tabName: 'WIX & SQUARESPACE',
    desc: 'Pixel-precise Wix, Wix Studio, and Squarespace websites crafted with custom CSS/JS enhancements, brand polish, and easy client self-editing.',
    tags: ['WIX', 'WIX STUDIO', 'SQUARESPACE', 'CUSTOM CSS', 'BRAND UI'],
    num: '03',
  },
  {
    slug: 'seo-aeo-geo',
    code: 'DIGITAL MARKETING // 04',
    title: 'SEO · AEO · GEO GROWTH',
    tabName: 'DIGITAL MARKETING',
    desc: 'Future-proof search marketing combining traditional SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) to capture top rankings across Google, ChatGPT, Perplexity & AI Overviews.',
    tags: ['SEO', 'AEO', 'GEO', 'SCHEMA MARKUP', 'AI SEARCH', 'ANALYTICS'],
    num: '04',
  },
];

const DEDICATED_SERVICES = {
  wordpress: {
    slug: 'wordpress',
    title: 'WordPress & WooCommerce Development',
    eyebrow: 'SERVICE // 01 — WORDPRESS',
    summary: 'Custom WordPress websites, Elementor & ACF Pro architectures, and high-converting WooCommerce stores engineered for 95+ Core Web Vitals speed.',
    deliverables: ['Custom Responsive WordPress Design', 'Elementor / ACF Pro / CPT UI Setup', 'WooCommerce Store & Payment Integration', 'Technical On-Page SEO & Speed Optimization', 'Security Hardening & Backup Setup'],
    tools: ['WordPress', 'WooCommerce', 'Elementor', 'ACF Pro', 'CPT UI', 'Cloudflare'],
    timeline: '7 – 14 Days',
    price: 'Starting at $250',
    bestFit: 'Service businesses, agencies, healthcare clinics, B2B portals, and WooCommerce brands.',
    faqs: [
      { q: 'What is your WordPress development workflow?', a: 'We start with a discovery audit, wireframe approval, staging build with clean Elementor/ACF structure, speed & SEO tuning, and final launch with training.' },
      { q: 'What pricing model do you use?', a: 'Fixed-price project packages starting at $250 for business sites, or custom quotes for complex WooCommerce and multi-page portals.' },
      { q: 'How many revisions are included?', a: 'Up to 3 rounds of design and layout revisions are included before final launch.' },
      { q: 'What is your current availability?', a: 'Available immediately for new projects from Dhaka, Bangladesh and remotely worldwide (GMT+6).' },
    ],
  },
  shopify: {
    slug: 'shopify',
    title: 'Shopify D2C Store Development',
    eyebrow: 'SERVICE // 02 — SHOPIFY',
    summary: 'Conversion-engineered Shopify storefronts, custom Liquid sections, subscription flows, and mobile-first checkout experiences built for D2C growth.',
    deliverables: ['Full Shopify Store Setup & Theme Customization', 'Custom Liquid Sections & Product Swatches', 'Slide-Out Cart Drawer & Upsell Funnels', 'Payment, Shipping & Shop Pay Configuration', 'Mobile Speed & Conversion Rate Optimization'],
    tools: ['Shopify', 'Liquid', 'Shop Pay', 'Recharge', 'GA4', 'Klaviyo'],
    timeline: '7 – 14 Days',
    price: 'Starting at $300',
    bestFit: 'D2C fashion, beauty, fragrance, streetwear, and subscription box e-commerce brands.',
    faqs: [
      { q: 'How do you approach a Shopify build?', a: 'I audit your product catalog and target buyers, customize a lean Liquid theme with zero app bloat, configure checkout/payments, and test mobile speed.' },
      { q: 'What is the pricing model?', a: 'Fixed project milestones starting at $300 depending on catalog size and custom Liquid requirements.' },
      { q: 'Are revisions included?', a: 'Yes, 3 revision rounds on layout, product pages, and cart flow are included.' },
      { q: 'Are you available for ongoing store support?', a: 'Yes, available for both one-time launches and monthly CRO/maintenance retainers.' },
    ],
  },
  'wix-squarespace': {
    slug: 'wix-squarespace',
    title: 'Wix Studio & Squarespace Design',
    eyebrow: 'SERVICE // 03 — WIX & SQUARESPACE',
    summary: 'Pixel-precise Wix, Wix Studio, and Squarespace websites crafted with custom CSS/JS enhancements, brand polish, and effortless client self-editing.',
    deliverables: ['Custom Wix Studio or Squarespace Design', 'Custom CSS & Micro-Interaction Polish', 'Dynamic CMS Collections & Booking Flows', 'Mobile Breakpoint Optimization', 'On-Page SEO & Domain/SSL Setup'],
    tools: ['Wix Studio', 'Wix CMS', 'Squarespace', 'Custom CSS', 'Figma'],
    timeline: '5 – 10 Days',
    price: 'Starting at $200',
    bestFit: 'Creative studios, consultants, hospitality brands, portfolios, and boutique shops.',
    faqs: [
      { q: 'Why choose Wix Studio or Squarespace?', a: 'Both platforms offer rock-solid hosting, zero plugin maintenance, and easy day-to-day editing for founders and small teams.' },
      { q: 'What is the starting price?', a: 'Packages start at $200 for clean, responsive multi-page brand websites.' },
      { q: 'How many revisions do I get?', a: 'Up to 3 rounds of revisions are included so every section matches your brand.' },
      { q: 'When can we start?', a: 'Available immediately for remote collaboration worldwide.' },
    ],
  },
  'seo-aeo-geo': {
    slug: 'seo-aeo-geo',
    title: 'Digital Marketing — SEO, AEO & GEO',
    eyebrow: 'SERVICE // 04 — SEARCH & AI GROWTH',
    summary: 'Future-proof search marketing combining Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for Google & AI Search.',
    deliverables: ['Full Technical & On-Page SEO Audit', 'AEO Structure for Google AI Overviews', 'GEO Citations, JSON-LD Schema & llms.txt', 'Keyword & Entity Content Architecture', 'GA4 & Google Search Console Tracking'],
    tools: ['Google Search Console', 'GA4', 'Ahrefs', 'SEMrush', 'JSON-LD Schema', 'Microsoft Clarity'],
    timeline: '14 – 30 Days (Sprint / Monthly)',
    price: 'Starting at $200',
    bestFit: 'Businesses, SaaS startups, and e-commerce brands wanting #1 Google & AI search visibility.',
    faqs: [
      { q: 'What is the difference between SEO, AEO, and GEO?', a: 'SEO ranks your pages in traditional Google Search; AEO optimizes direct answers for Google AI Overviews; GEO ensures ChatGPT, Perplexity, and Claude cite your brand.' },
      { q: 'What is your pricing model?', a: 'One-time technical SEO/AEO/GEO setup sprints start at $200, with optional monthly growth retainers.' },
      { q: 'How do you report progress?', a: 'Transparent tracking via Google Search Console, GA4, and Microsoft Clarity.' },
      { q: 'Are you available for global clients?', a: 'Yes, serving local Bangladesh businesses and international clients remotely.' },
    ],
  },
};

const STACK_ROWS = [
  {
    category: 'CMS PLATFORMS',
    items: ['WordPress', 'Shopify', 'Wix', 'Wix Studio', 'Squarespace', 'WooCommerce', 'Elementor', 'ACF Pro'],
  },
  {
    category: 'SEO · AEO · GEO',
    items: ['Technical SEO', 'On-Page SEO', 'AEO Optimization', 'GEO Strategy', 'Schema Markup', 'AI Overview Rank', 'Local SEO', 'Content Architecture'],
  },
  {
    category: 'DIGITAL MARKETING',
    items: ['Google Analytics 4', 'Search Console', 'Ahrefs', 'SEMrush', 'Meta Ads', 'Google Ads', 'Conversion Tracking', 'CRO'],
  },
  {
    category: 'WEB & SPEED CORE',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Liquid', 'Cloudflare', 'Core Web Vitals', 'PageSpeed 95+', 'GitHub'],
  },
];

// NEWEST FIRST: Always add new projects at the top so they appear #1 on Home ("Selected Works") & Works page.
const ARCHIVE_PROJECTS = [
  { title: 'Endless Zen', domain: 'ENDLESS-ZEN.MYSHOPIFY.COM', cat: 'SHOPIFY', badge: 'BOTANICAL WELLNESS', url: 'https://endless-zen.myshopify.com/', image: '/assets/endless-zen.jpg', headline: 'ROOTED IN NATURE,\nUNLIMITED IN YOU.', sub: 'Organic botanical wellness & recovery Shopify D2C store', desc: 'Doctor-founded botanical wellness Shopify storefront featuring curated recovery rituals, massage oils, pain balms, customer reviews, and smooth D2C checkout.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #232d21 0%, #111610 100%)' },
  { title: 'Amare The Label', domain: 'AMARETHELABEL.NL', cat: 'SHOPIFY', badge: 'E-COMMERCE', url: 'https://amarethelabel.nl/', image: '/assets/amare-the-label.jpg', headline: 'THE INSTANT\nCOLLECTION', sub: 'Luxury modest fashion D2C Shopify store', desc: 'Bespoke Shopify D2C modest fashion storefront featuring editorial lookbooks, color swatch collections, and seamless EU checkout.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #1a2420 0%, #0f1412 100%)' },
  { title: 'The Velvet Embrace', domain: 'THEVELVETEMBRACE.COM', cat: 'SHOPIFY', badge: 'SUBSCRIPTION', url: 'https://thevelvetembrace.com/', image: '/assets/the-velvet-embrace.jpg', headline: 'A LITTLE LUXURY.\nA LOT OF LOVE.', sub: 'Seasonal luxury gifting & subscription box store', desc: 'Conversion-focused Shopify subscription & gifting storefront featuring The Velvet Circle membership, seasonal collections, and Shop Pay.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #211c1f 0%, #110e10 100%)' },
  { title: 'BILLYUNAYR', domain: 'BILLYUNAYR.COM', cat: 'SHOPIFY', badge: 'STREETWEAR', url: 'https://billyunayr.com/', image: '/assets/billyunayr.jpg', headline: 'QUIET MONEY.\nHEAVY FLEECE.', sub: 'Luxury heavyweight streetwear Shopify D2C store', desc: 'Editorial luxury streetwear Shopify storefront featuring seasonal runway drops, category lookbooks, and high-converting product pages.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #161817 0%, #0a0c0b 100%)' },
  { title: 'Evolutionary Catalyst', domain: 'EVOLUTIONARYCATALYST.NET', cat: 'WORDPRESS', badge: 'NONPROFIT', url: 'https://evolutionarycatalyst.net/', image: '/assets/evolutionary-catalyst.jpg', headline: 'EVOLUTIONARY\nCATALYST', sub: 'Community advocacy & resource hub on WordPress', desc: 'Content-rich WordPress community platform featuring structured resource libraries, dialogue guides, and newsletter onboarding.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #281e12 0%, #140f09 100%)' },
  { title: 'Car Express Transport', domain: 'CAREXPRESSTRANSPORT.COM', cat: 'WORDPRESS', badge: 'LOGISTICS', url: 'https://carexpresstransport.com/', image: '/assets/car-express-transport.jpg', headline: 'NATIONWIDE AUTO\nTRANSPORT', sub: 'Instant vehicle shipping quote & lead engine', desc: 'High-converting WordPress nationwide auto transport platform with multi-step quote calculator, route guides, and local SEO.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #102636 0%, #09151f 100%)' },
  { title: 'Alexander Marie Parfums', domain: 'SHOPALEXANDERMARIEPARFUMS.COM', cat: 'SHOPIFY', badge: 'LUXURY D2C', url: 'https://shopalexandermarieparfums.com/', image: '/assets/alexander-marie.jpg', headline: 'LUXURY. DESIRE.\nIDENTITY.', sub: 'Black & gold luxury fragrance Shopify flagship', desc: 'High-end luxury fragrance Shopify storefront featuring bespoke editorial sections, discovery sets, Shop Pay, and interactive product cards.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #1c1810 0%, #0c0a07 100%)' },
  { title: 'Grace Street Candle Co.', domain: 'GRACESTREETCANDLECO.COM', cat: 'SHOPIFY', badge: 'HOME FRAGRANCE', url: 'https://gracestreetcandleco.com/', image: '/assets/grace-street-candle.jpg', headline: 'WHERE GRACE\nMEETS THE STREET', sub: 'Artisan luxury candle & home fragrance Shopify store', desc: 'Bespoke Shopify lifestyle & fragrance storefront featuring signature candle collections, room sprays, body oils, and showroom booking.', tags: ['SHOPIFY', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #241e19 0%, #120f0c 100%)' },
  { title: 'First Choice Tax Pros', domain: 'YOURFIRSTCHOICETAXPROS.COM', cat: 'WORDPRESS', badge: 'FINANCE', url: 'https://yourfirstchoicetaxpros.com/', image: '/assets/first-choice-tax-pros.jpg', headline: 'YOUR TAXES.\nOUR PRIORITY.', sub: 'Nationwide US tax advisory & appointment platform', desc: 'High-trust dark emerald & gold WordPress site for a 50-state US tax firm featuring appointment booking, Google reviews, and service funnels.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #0c2414 0%, #06120a 100%)' },
  { title: 'Landmark Homecare LLC', domain: 'LANDMARKHOMECARE.ORG', cat: 'WORDPRESS', badge: 'HEALTHCARE', url: 'https://landmarkhomecare.org/', image: '/assets/landmark-homecare.jpg', headline: 'COMPASSIONATE\nHOME CARE', sub: 'Personalized non-medical homecare & consultation hub', desc: 'Warm, accessible WordPress healthcare website featuring service plans, consultation scheduling, client testimonials, and local SEO.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #241e0c 0%, #120f06 100%)' },
  { title: 'Pinnacle Impact', domain: 'PINNACLEIMPACT.CO', cat: 'WORDPRESS', badge: 'CONSULTING', url: 'https://pinnacleimpact.co/', image: '/assets/pinnacle-impact.jpg', headline: 'RISK TO RESILIENCE\nADVISORY', sub: 'ESG, climate finance & institutional advisory platform', desc: 'Enterprise WordPress advisory website for climate & ESG institutions featuring capability briefs, sector hubs, and discovery call funnels.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #0d2b3e 0%, #071722 100%)' },
  { title: 'Hidalgos Movers', domain: 'HIDALGOSMOVERS.VERCEL.APP', cat: 'WORDPRESS', badge: 'MOVING & LOGISTICS', url: 'https://hidalgosmovers.vercel.app/', image: '/assets/hidalgos-movers.jpg', headline: 'DEPENDABLE MOVERS\nFOR ANY DISTANCE', sub: 'Local & long-distance moving quote & service platform', desc: 'Conversion-focused WordPress moving & logistics website featuring instant quote forms, packing/storage service showcases, FAQ accordion, and local SEO.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #0f2147 0%, #071024 100%)' },
  { title: 'RightMoving', domain: 'RIGHT-MOVING.VERCEL.APP', cat: 'WORDPRESS', badge: 'UK & EUROPE REMOVALS', url: 'https://right-moving.vercel.app/', image: '/assets/right-moving.jpg', headline: 'FREE NO-OBLIGATION\nREMOVAL QUOTE', sub: 'UK & Europe home removals, packing & managed storage platform', desc: 'High-converting removals & relocation website featuring instant quote capture, managed storage tiers, transparent pricing, and local SEO.', tags: ['WORDPRESS', 'SEO', 'AEO', 'GEO'], grad: 'linear-gradient(135deg, #1f1914 0%, #0d0b09 100%)' },
  { title: 'Mayberry Media', domain: 'MAYBERRYMEDIA.CO', cat: 'WIX', badge: 'WIX STUDIO', headline: 'EDITORIAL VISUAL\nSTUDIO', sub: 'Cinema-grade showcase & client booking', desc: 'Responsive Wix Studio portfolio built for a commercial production studio featuring smooth motion and live scheduling.', tags: ['WIX STUDIO', 'BOOKING'], grad: 'linear-gradient(135deg, #212523 0%, #101311 100%)' },
  { title: 'Pedestal Design', domain: 'PEDESTAL.DESIGN', cat: 'SQUARESPACE', badge: 'SQUARESPACE', headline: 'SPATIAL DESIGN\nMONOGRAPH', sub: 'Minimalist editorial grid & inquiry flow', desc: 'Refined Squarespace architecture showcase enhanced with custom CSS styling, crisp typography, and lead capture.', tags: ['SQUARESPACE', 'CUSTOM CSS'], grad: 'linear-gradient(135deg, #1d2420 0%, #111513 100%)' },
  { title: 'NeuralPath Search Growth', domain: 'NEURALPATH.IO', cat: 'SEO · AEO · GEO', badge: 'SEO · AEO · GEO', headline: 'AI SEARCH & SEO\nGROWTH ENGINE', sub: '+250% organic traffic & AI citation visibility', desc: 'Full-funnel Technical SEO, AEO, and GEO strategy securing top rankings in Google Search and AI Overviews.', tags: ['SEO', 'AEO · GEO'], grad: 'linear-gradient(135deg, #172b20 0%, #0c1611 100%)' },
  { title: 'Lumen Botanicals', domain: 'LUMENBOTANICALS.CO', cat: 'SEO · AEO · GEO', badge: 'AI VISIBILITY', headline: 'GENERATIVE ENGINE\nDOMINANCE', sub: 'Entity schema & LLM recommendation lift', desc: 'Structured GEO & AEO content architecture that positioned the brand as a top cited recommendation across AI assistants.', tags: ['GEO', 'SCHEMA'], grad: 'linear-gradient(135deg, #162b1f 0%, #0b1610 100%)' },
  { title: 'Kova Architecture', domain: 'KOVA.STUDIO', cat: 'WIX', badge: 'ARCHITECTURE', headline: 'BRUTALIST FIRM\nSHOWCASE', sub: 'Full-bleed case studies & dynamic CMS', desc: 'Wix Studio CMS-driven portfolio with fluid breakpoints, project filtering, and minimalist architectural grids.', tags: ['WIX CMS', 'UI/UX'], grad: 'linear-gradient(135deg, #1c221f 0%, #0e1210 100%)' },
  { title: 'Atelier Ceramics', domain: 'ATELIERCERAMICS.CO', cat: 'SQUARESPACE', badge: 'COMMERCE', headline: 'HANDCRAFTED\nGALLERY SHOP', sub: 'Editorial product stories & studio bookings', desc: 'Squarespace commerce and workshop booking site with tailored CSS micro-interactions and gallery layouts.', tags: ['SQUARESPACE', 'SHOP'], grad: 'linear-gradient(135deg, #212420 0%, #111310 100%)' },
  { title: 'Solstice Events', domain: 'SOLSTICEEVENTS.IO', cat: 'WIX', badge: 'HOSPITALITY', headline: 'LUXURY EVENT\nPRODUCTION', sub: 'Interactive venue galleries & inquiry portal', desc: 'Custom Wix website with dynamic event galleries, RSVP workflows, and mobile-first booking experience.', tags: ['WIX', 'EVENTS'], grad: 'linear-gradient(135deg, #202422 0%, #101311 100%)' },
  { title: 'FinEdge SaaS', domain: 'FINEDGE.AI', cat: 'SEO · AEO · GEO', badge: 'ORGANIC SCALE', headline: 'TECHNICAL SEO &\nAEO PIPELINE', sub: '180+ Page-1 keywords & AI Overview wins', desc: 'End-to-end technical SEO overhaul, programmatic landing architecture, and AEO optimization for B2B fintech.', tags: ['TECHNICAL SEO', 'AEO'], grad: 'linear-gradient(135deg, #162920 0%, #0b1510 100%)' },
];

const TESTIMONIALS = [
  { node: '01 // SECURE_FEEDBACK_NODE', quote: '“Toufik completely transformed our legacy WordPress stack into a razor-sharp, sub-second platform. His architectural discipline and SEO/GEO strategy doubled our qualified leads.”', avatar: 'M', name: 'MARCUS ELLIS', role: 'CTO // NEURALPATH INC.' },
  { node: '02 // SECURE_FEEDBACK_NODE', quote: '“Rarely do you find a Shopify developer who understands both custom Liquid performance and conversion-focused hierarchy. Our checkout conversion jumped 38% within three weeks.”', avatar: 'P', name: 'PRIYA NAIR', role: 'FOUNDER // EQUILIBRIA LABS' },
  { node: '03 // SECURE_FEEDBACK_NODE', quote: '“From our Wix Studio build to our AEO & GEO search optimization, milestones were delivered ahead of schedule and our brand now appears directly in AI Overview recommendations.”', avatar: 'L', name: 'LUCAS MOREAU', role: 'HEAD OF DIGITAL // PEDESTAL STUDIO' },
  { node: '04 // SECURE_FEEDBACK_NODE', quote: '“From discovery wireframes to final production deployment, every detail felt intentional. The site loads instantaneously on mobile and outperforms every competitor in our space.”', avatar: 'D', name: 'DANIEL VANCE', role: 'DIRECTOR // SASHCO DIGITAL' },
  { node: '05 // SECURE_FEEDBACK_NODE', quote: '“Toufik rebuilt our Elementor Pro & WooCommerce store from scratch. PageSpeed jumped from 42 to 96 on mobile, and our organic product traffic grew 3x in two months.”', avatar: 'S', name: 'SOPHIA BENNETT', role: 'FOUNDER // VELVET BOTANICALS' },
  { node: '06 // SECURE_FEEDBACK_NODE', quote: '“Our moving company needed a high-converting WordPress quote funnel and local SEO. Within six weeks we were ranking in the top 3 map pack across our primary service cities.”', avatar: 'C', name: 'CARLOS HIDALGO', role: 'OWNER // HIDALGOS MOVERS' },
  { node: '07 // SECURE_FEEDBACK_NODE', quote: '“Working with Toufik on our Shopify D2C flagship was effortless. Custom Liquid sections, clean collection filtering, and Shop Pay integration lifted our AOV immediately.”', avatar: 'E', name: 'ELENA ROSTOVA', role: 'BRAND LEAD // AMARE ATELIER' },
  { node: '08 // SECURE_FEEDBACK_NODE', quote: '“His AEO and GEO schema implementation got our SaaS brand cited directly in ChatGPT and Perplexity answers. Easily the highest-ROI technical SEO engagement we have run.”', avatar: 'J', name: 'JASON KOWALSKI', role: 'VP GROWTH // FINEDGE SYSTEMS' },
  { node: '09 // SECURE_FEEDBACK_NODE', quote: '“We migrated from a bloated theme to a custom Squarespace Fluid Engine layout. Toufik nailed the editorial typography, booking flow, and mobile responsiveness.”', avatar: 'H', name: 'HANNAH ALVAREZ', role: 'CREATIVE DIRECTOR // STUDIO KOVA' },
  { node: '10 // SECURE_FEEDBACK_NODE', quote: '“Communication across time zones was seamless. Every WordPress milestone, ACF field group, and speed optimization was documented and delivered right on time.”', avatar: 'R', name: 'RYAN GALLAGHER', role: 'MANAGING PARTNER // TAXPROS US' },
  { node: '11 // SECURE_FEEDBACK_NODE', quote: '“Toufik turned our Wix Studio site into a fast, lead-generating machine. Dynamic CMS collections and clean technical SEO helped us double inbound consultation requests.”', avatar: 'N', name: 'NINA PATEL', role: 'CO-FOUNDER // SOLSTICE EVENTS' },
  { node: '12 // SECURE_FEEDBACK_NODE', quote: '“Our removals platform needed instant quote capture and multi-region local SEO. Toufik delivered a rock-solid WordPress architecture that converts traffic every single day.”', avatar: 'O', name: 'OLIVER WRIGHT', role: 'OPERATIONS // RIGHTMOVING UK' },
  { node: '13 // SECURE_FEEDBACK_NODE', quote: '“From Core Web Vitals cleanup to structured JSON-LD across 50+ pages, Toufik fixed indexing issues our previous agency missed for months.”', avatar: 'A', name: 'AMINA HASSAN', role: 'HEAD OF MARKETING // PINNACLE ADVISORY' },
  { node: '14 // SECURE_FEEDBACK_NODE', quote: '“Reliable, detail-obsessed, and genuinely invested in business outcomes. Our Shopify candle store now feels like a true luxury flagship and converts smoothly on mobile.”', avatar: 'T', name: 'TYLER BROOKS', role: 'FOUNDER // GRACE STREET CO.' },
];

const EXPERIENCE = [
  { date: 'JAN 2026 — PRESENT', current: true, badge: 'CURRENT', title: 'WordPress Website & Plugin Developer', org: 'Kodevio Ltd. · Dhaka', desc: 'Developing and customizing WordPress websites using Elementor, ACF, CPT UI, custom themes, and plugins based on client requirements while optimizing performance.', tags: ['WORDPRESS', 'ACF / CPT UI', 'CUSTOM PLUGINS'] },
  { date: 'NOV 2023 — DEC 2025', current: false, title: 'Website Developer', org: 'SIHA Bag Factory · Dhaka', desc: 'Developed and maintained company e-commerce websites (sihabagfactorybd.com, sihamart.com, sihabd.com), managed product catalogs, and executed on-page SEO & speed audits.', tags: ['WORDPRESS', 'WOOCOMMERCE', 'ON-PAGE SEO'] },
  { date: 'FEB 2023 — OCT 2023', current: false, title: 'Website Developer & Digital Marketer', org: 'Oronno Mart · Dhaka', desc: 'Managed and maintained responsive e-commerce website performance alongside social media marketing, content strategy, SEO, and audience growth.', tags: ['WEB DEV', 'DIGITAL MARKETING', 'SEO'] },
];

const EDUCATION = [
  { date: '2023 — PRESENT', current: true, badge: 'ACTIVE', title: 'BBA in Management', org: 'National University · Bangladesh', desc: 'Undergraduate business management degree complementing hands-on digital commerce, client strategy, and web growth engineering.', tags: ['MANAGEMENT', 'BUSINESS'] },
  { date: '2023', current: false, title: 'HSC (Business Studies)', org: 'New Govt. Degree College · GPA: 3.75 / 5.00', desc: 'Higher Secondary Certificate with a strong foundation in business studies, commerce, and organizational strategy.', tags: ['BUSINESS STUDIES', 'GPA 3.75'] },
  { date: '2020', current: false, title: 'SSC (Science)', org: 'Pirijpur High School · GPA: 4.94 / 5.00', desc: 'Secondary School Certificate in Science with top academic distinction.', tags: ['SCIENCE', 'GPA 4.94'] },
];

const METHODOLOGY = [
  { num: '01', title: 'DISCOVERY', icon: 'search', desc: 'Deep audit of business goals, audience friction points, and search opportunities before a single block is built.' },
  { num: '02', title: 'ARCHITECTURE', icon: 'square', desc: 'Grid-first layout blueprints, CMS data structures, and conversion hierarchy engineered to scale cleanly.' },
  { num: '03', title: 'ENGINEERING', icon: 'code', desc: 'Bespoke WordPress, Shopify, Wix, and Squarespace builds with clean custom code and fluid GSAP motion.' },
  { num: '04', title: 'OPTIMIZATION', icon: 'zap', desc: 'Relentless Core Web Vitals tuning, Technical SEO, AEO & GEO schema, and post-launch growth telemetry.' },
];

const UPLINK_STEPS = [
  { label: '01_IDENTIFICATION', placeholder: 'Full Name', type: 'text', key: 'name' },
  { label: '02_FREQUENCY', placeholder: 'Email Address', type: 'email', key: 'email' },
  { label: '03_TRANSMISSION', placeholder: 'Brief about your project...', type: 'text', key: 'message' },
];

/* ==========================================================================
   GSAP CURSOR-TRACKING CIRCULAR CLIP-PATH BUTTON & BOX
   ========================================================================== */
export function CircleButton({
  as = 'button',
  children,
  className = '',
  overlayClass = 'bg-volt text-charcoal-ink dark:bg-volt dark:text-charcoal-ink',
  lift = true,
  onClick,
  ...props
}) {
  const elRef = useRef(null);
  const overlayRef = useRef(null);

  const getCoords = (e) => {
    const rect = elRef.current.getBoundingClientRect();
    return { x: `${e.clientX - rect.left}px`, y: `${e.clientY - rect.top}px` };
  };

  const handleEnter = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.killTweensOf(overlayRef.current);
    gsap.set(overlayRef.current, { clipPath: `circle(0% at ${x} ${y})` });
    gsap.to(overlayRef.current, { clipPath: `circle(150% at ${x} ${y})`, duration: 0.65, ease: 'power3.out' });
    if (lift) gsap.to(elRef.current, { y: -3, duration: 0.45, ease: 'power3.out' });
  };

  const handleMove = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.to(overlayRef.current, { clipPath: `circle(150% at ${x} ${y})`, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
  };

  const handleLeave = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.to(overlayRef.current, { clipPath: `circle(0% at ${x} ${y})`, duration: 0.55, ease: 'power3.out', overwrite: true });
    if (lift) gsap.to(elRef.current, { y: 0, duration: 0.45, ease: 'power3.out' });
  };

  const Tag = as;
  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Tag
      ref={elRef}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden transition-colors duration-300 ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full h-full">
        {children}
      </span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        style={{ clipPath: 'circle(0% at 50% 50%)', padding: 'inherit' }}
        className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-2 will-change-[clip-path] ${overlayClass}`}
      >
        {children}
      </span>
    </Tag>
  );
}

export function CircleBox({
  as = 'div',
  children,
  className = '',
  overlayClass = 'bg-volt/15 dark:bg-volt/15',
  lift = true,
  ...props
}) {
  const boxRef = useRef(null);
  const overlayRef = useRef(null);

  const getCoords = (e) => {
    const rect = boxRef.current.getBoundingClientRect();
    return { x: `${e.clientX - rect.left}px`, y: `${e.clientY - rect.top}px` };
  };

  const handleEnter = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.killTweensOf(overlayRef.current);
    gsap.set(overlayRef.current, { clipPath: `circle(0% at ${x} ${y})` });
    gsap.to(overlayRef.current, { clipPath: `circle(150% at ${x} ${y})`, duration: 0.65, ease: 'power3.out' });
    if (lift) gsap.to(boxRef.current, { y: -3, duration: 0.45, ease: 'power3.out' });
  };

  const handleMove = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.to(overlayRef.current, { clipPath: `circle(150% at ${x} ${y})`, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
  };

  const handleLeave = (e) => {
    if (!overlayRef.current) return;
    const { x, y } = getCoords(e);
    gsap.to(overlayRef.current, { clipPath: `circle(0% at ${x} ${y})`, duration: 0.55, ease: 'power3.out', overwrite: true });
    if (lift) gsap.to(boxRef.current, { y: 0, duration: 0.45, ease: 'power3.out' });
  };

  const Tag = as;
  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Tag
      ref={boxRef}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden transition-colors duration-300 ${className}`}
      {...props}
    >
      <span
        ref={overlayRef}
        aria-hidden="true"
        style={{ clipPath: 'circle(0% at 50% 50%)' }}
        className={`pointer-events-none absolute -inset-px z-0 will-change-[clip-path] ${overlayClass}`}
      />
      <div className="relative z-10 h-full w-full flex flex-col">
        {children}
      </div>
    </Tag>
  );
}

/* ==========================================================================
   GSAP 50/50 SPLIT-CURTAIN PRELOADER
   ========================================================================== */
function Preloader() {
  const [count, setCount] = useState('00');
  const [hidden, setHidden] = useState(false);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const numLeftRef = useRef(null);
  const numRightRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const counter = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        setHidden(true);
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.35,
      ease: 'power3.out',
      onUpdate: () => {
        const v = Math.round(counter.val);
        setCount(v < 10 ? `0${v}` : String(v));
      },
    })
      .to([numLeftRef.current, numRightRef.current], { opacity: 0, duration: 0.1, ease: 'power2.out' })
      .to(leftRef.current, { xPercent: -100, duration: 0.38, ease: 'power4.inOut' }, '-=0.02')
      .to(rightRef.current, { xPercent: 100, duration: 0.38, ease: 'power4.inOut' }, '<');

    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, []);

  if (hidden) return null;

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-[9999] flex overflow-hidden" aria-label="Loading page">
      <div ref={leftRef} className="relative w-1/2 h-full overflow-hidden bg-volt text-charcoal-ink">
        <span className="absolute top-7 left-5 sm:left-10 text-[10px] font-bold tracking-[0.22em] uppercase opacity-75">
          MD TOUFIK HASAN
        </span>
        <div aria-hidden="true" className="absolute top-1/2 left-0 -translate-y-1/2 w-screen flex justify-center items-center overflow-hidden h-[clamp(6.5rem,16vw,13.5rem)]">
          <span ref={numLeftRef} className="text-[clamp(6rem,15vw,13rem)] font-light leading-none tracking-[0.04em] tabular-nums select-none">
            {count}
          </span>
        </div>
      </div>
      <div ref={rightRef} className="relative w-1/2 h-full overflow-hidden bg-charcoal text-[#F3F6F4]">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-screen flex justify-center items-center overflow-hidden h-[clamp(6.5rem,16vw,13.5rem)]">
          <span ref={numRightRef} className="text-[clamp(6rem,15vw,13rem)] font-light leading-none tracking-[0.04em] tabular-nums select-none">
            {count}
          </span>
        </div>
        <span className="absolute bottom-7 right-5 sm:right-10 text-[10px] font-bold tracking-[0.22em] uppercase opacity-55">
          LOADING
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   HEADER & SLIDE-OUT DRAWER
   ========================================================================== */
function Header({ page, navigate, dark, toggleTheme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (page === 'home') {
        const hero = document.getElementById('home');
        if (hero) {
          const headerH = window.innerWidth >= 1024 ? 90 : 64;
          setScrolled(hero.getBoundingClientRect().bottom <= headerH);
          return;
        }
      }
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [page]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    window.addEventListener('keydown', onKey);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const handleNav = (targetPage, hash) => {
    setDrawerOpen(false);
    navigate(targetPage, hash);
  };

  const navItems = [
    { num: '01', label: 'Home', page: 'home', path: '/' },
    { num: '02', label: 'My Works', page: 'works', path: '/works' },
    { num: '03', label: 'About', page: 'about', path: '/about' },
    { num: '04', label: 'Skills', page: 'skills', path: '/skills' },
    { num: '05', label: 'Blog', page: 'blog', path: '/blog' },
    { num: '06', label: 'Contact', page: 'contact', path: '/contact' },
  ];

  const overDarkHero = !scrolled && page === 'home';

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-16 lg:h-[90px] z-[600] transition-all duration-300 ${
          scrolled
            ? 'bg-paper/85 dark:bg-charcoal/85 backdrop-blur-md border-b border-charcoal/15 dark:border-[#F3F6F4]/10'
            : `bg-transparent border-b border-transparent ${overDarkHero ? 'text-[#F3F6F4]' : ''}`
        }`}
      >
        <div className="w-full h-full px-[clamp(16px,3vw,40px)] flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); handleNav('home'); }}
            className="inline-flex items-center gap-3.5 text-left"
            aria-label="TOUFIK Home"
          >
            <span className="w-7 h-7 inline-flex items-center justify-center" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <path d="M5 23L15 5H21L11 23H5Z" className={overDarkHero ? 'fill-volt' : 'fill-volt-light dark:fill-volt'} />
                <path d="M14 23L20 12H24L18 23H14Z" className={overDarkHero ? 'fill-[#F3F6F4]' : 'fill-charcoal dark:fill-[#F3F6F4]'} opacity="0.85" />
              </svg>
            </span>
            <span className={`w-px h-[22px] ${overDarkHero ? 'bg-[#F3F6F4]/30' : 'bg-charcoal/30 dark:bg-[#F3F6F4]/25'}`} />
            <span className="text-base font-extrabold tracking-[0.14em] uppercase">TOUFIK</span>
          </a>

          <div className="flex items-center gap-4">
            <CircleButton
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark Theme"
              title="Toggle Theme"
              className={`w-10 h-10 rounded-full border inline-flex items-center justify-center ${
                overDarkHero ? 'border-[#F3F6F4]/35 text-[#F3F6F4]' : 'border-charcoal/30 dark:border-[#F3F6F4]/30'
              }`}
            >
              {dark ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </CircleButton>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              className="group inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] py-2 px-1"
            >
              <span>{drawerOpen ? 'Close' : 'Menu'}</span>
              <span aria-hidden="true" className="grid grid-cols-2 gap-1 transition-transform duration-300 group-hover:rotate-45">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`w-1 h-1 rounded-full transition-colors ${
                      overDarkHero
                        ? 'bg-[#F3F6F4] group-hover:bg-volt'
                        : 'bg-charcoal dark:bg-[#F3F6F4] group-hover:bg-volt-light dark:group-hover:bg-volt'
                    }`}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[540] transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-hidden={!drawerOpen}
        className={`fixed top-0 right-0 w-[min(440px,100vw)] h-screen bg-paper dark:bg-charcoal border-l border-charcoal/15 dark:border-[#F3F6F4]/10 z-[560] pt-[calc(90px+2rem)] px-10 pb-10 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col gap-3.5" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = item.page === page;
            const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
              <a
                key={item.num}
                href={item.path}
                onClick={(e) => { e.preventDefault(); handleNav(item.page); }}
                className={`flex items-baseline gap-4 text-[clamp(1.75rem,3vw,2.3rem)] font-bold uppercase tracking-[-0.02em] py-1.5 text-left transition-all duration-200 hover:translate-x-2 hover:text-volt-light dark:hover:text-volt ${
                  isActive ? 'text-volt-light dark:text-volt' : ''
                }`}
              >
                <span className="text-xs font-bold tracking-[0.16em] opacity-55">{item.num}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="border-t border-charcoal/15 dark:border-[#F3F6F4]/10 pt-6 flex flex-col gap-5">
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] opacity-50 mb-2.5">SOCIALS</div>
            <div className="flex gap-5 text-sm font-semibold">
              <a href="https://www.facebook.com/people/Grow-With-SEO-by-Toufik/61575416415131/" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">Facebook</a>
              <a href="https://www.linkedin.com/in/md-toufik-hasan-210903326/" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">LinkedIn</a>
              <a href="https://github.com/mdtoufikhasan" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">GitHub</a>
            </div>
          </div>

          <CircleButton
            as="a"
            href="/Md-Toufik-Hasan-CV.pdf"
            download="Md-Toufik-Hasan-CV.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => setDrawerOpen(false)}
            className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
          >
            DOWNLOAD CV
          </CircleButton>
        </div>
      </aside>
    </>
  );
}

/* ==========================================================================
   ICON HELPER FOR METHODOLOGY
   ========================================================================== */
function MethodIcon({ type }) {
  if (type === 'search') {
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
      <svg className="w-5 h-5 opacity-55 group-hover:opacity-100 group-hover:text-charcoal-ink transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
    );
  }
  if (type === 'square') {
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
      <svg className="w-5 h-5 opacity-55 group-hover:opacity-100 group-hover:text-charcoal-ink transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="1" />
      </svg>
    );
  }
  if (type === 'code') {
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
      <svg className="w-5 h-5 opacity-55 group-hover:opacity-100 group-hover:text-charcoal-ink transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <svg className="w-5 h-5 opacity-55 group-hover:opacity-100 group-hover:text-charcoal-ink transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

/* ==========================================================================
   PROJECT CARD (SHARED BETWEEN HOME & WORKS ARCHIVE)
   ========================================================================== */
function ProjectCard({ p, onClick, extraClass = '' }) {
  const handleCardClick = () => {
    if (p.url) {
      window.open(p.url, '_blank', 'noopener,noreferrer');
    } else if (onClick) {
      onClick();
    }
  };

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CircleBox
      as="article"
      overlayClass="bg-volt/15"
      onClick={handleCardClick}
      className={`group border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt hover:border-volt-light dark:hover:border-volt cursor-pointer ${extraClass}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-charcoal/15 dark:border-[#F3F6F4]/10 bg-[#141414]">
        <span className="absolute top-3 right-3 z-10 bg-volt text-charcoal-ink text-[9px] font-extrabold tracking-[0.16em] uppercase px-2.5 py-1">
          {p.badge}
        </span>
        {p.image ? (
          <img
            src={p.image}
            alt={`${p.title} — ${p.cat} Website Preview`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top group-hover:object-bottom transition-[object-position] duration-[5500ms] ease-in-out"
          />
        ) : (
          <div
            className="w-full h-full p-4 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105"
            style={{ background: p.grad }}
          >
            <div className="flex items-center gap-2.5 pr-28 text-[9px] tracking-[0.16em] uppercase text-white/55">
              <span className="flex gap-1">
                <i className="w-1.5 h-1.5 rounded-full bg-white/25 block" />
                <i className="w-1.5 h-1.5 rounded-full bg-white/25 block" />
                <i className="w-1.5 h-1.5 rounded-full bg-white/25 block" />
              </span>
              <span>{p.domain}</span>
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-[-0.02em] uppercase text-[#F3F6F4] leading-[1.05] whitespace-pre-line">
                {p.headline}
              </div>
              <div className="text-[11px] text-[#F3F6F4]/65 mt-1.5">{p.sub}</div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 flex-1">
        <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">
          {p.cat}
        </div>
        <h3 className="text-[21px] font-extrabold tracking-[-0.01em] mb-2.5">{p.title}</h3>
        <p className="text-sm opacity-75 leading-relaxed">{p.desc}</p>
      </div>

      <div className="px-6 py-3.5 border-t border-charcoal/15 dark:border-[#F3F6F4]/10 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-1 border border-charcoal/15 dark:border-[#F3F6F4]/15 opacity-75">
              {t}
            </span>
          ))}
        </div>
        <span className="text-lg font-bold text-volt-light dark:text-volt transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          ↗
        </span>
      </div>
    </CircleBox>
  );
}

/* ==========================================================================
   SOJOURNER-INSPIRED THREE.JS HOLOGRAPHIC RINGED PLANET (CHARCOAL + #CAFB3D)
   ========================================================================== */
function HeroThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanupFn = null;

    const bootThree = async () => {
      const THREE = await import('three');
      if (cancelled || !container) return;

      const isMobile = window.innerWidth < 768;
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 560;

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
      camera.position.set(0, 0.1, 6.4);

      const renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x0c0e0d, 1);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const planetSystem = new THREE.Group();
      planetSystem.rotation.z = -0.32;
      scene.add(planetSystem);

      const updatePlanetLayout = (w) => {
        if (w >= 1024) {
          planetSystem.position.x = 1.65;
          planetSystem.scale.setScalar(1.08);
        } else {
          planetSystem.position.x = 0.25;
          planetSystem.scale.setScalar(0.86);
        }
      };
      updatePlanetLayout(width);

      const sunDir = new THREE.Vector3(0.82, 0.35, 0.48).normalize();

      // 1. Soft Radial Phosphor Bloom Halo
      const haloCanvas = document.createElement('canvas');
      haloCanvas.width = 128;
      haloCanvas.height = 128;
      const hCtx = haloCanvas.getContext('2d');
      const hGrad = hCtx.createRadialGradient(64, 64, 6, 64, 64, 64);
      hGrad.addColorStop(0, 'rgba(202, 251, 61, 0.34)');
      hGrad.addColorStop(0.38, 'rgba(202, 251, 61, 0.13)');
      hGrad.addColorStop(0.72, 'rgba(130, 180, 30, 0.03)');
      hGrad.addColorStop(1, 'rgba(12, 14, 13, 0)');
      hCtx.fillStyle = hGrad;
      hCtx.fillRect(0, 0, 128, 128);
      const haloTex = new THREE.CanvasTexture(haloCanvas);
      const haloMat = new THREE.SpriteMaterial({
        map: haloTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const haloSprite = new THREE.Sprite(haloMat);
      haloSprite.scale.set(6.0, 6.0, 1);
      haloSprite.position.set(width >= 1024 ? 1.9 : 0.3, 0.15, -0.8);
      scene.add(haloSprite);

      // 2. Core Dark Occluder Sphere with Custom Fresnel + Terminator Shader
      const sphereSegs = isMobile ? 28 : 36;
      const coreGeo = new THREE.SphereGeometry(1.42, sphereSegs, sphereSegs);
      const coreMat = new THREE.ShaderMaterial({
        uniforms: {
          uSunDir: { value: sunDir },
          uAccent: { value: new THREE.Color(0xcafb3d) },
          uHot: { value: new THREE.Color(0xf4ffd0) },
          uDark: { value: new THREE.Color(0x0c0e0d) },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPos.xyz;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uSunDir;
          uniform vec3 uAccent;
          uniform vec3 uHot;
          uniform vec3 uDark;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 N = normalize(vNormal);
            vec3 V = normalize(vViewPos);
            float ndl = max(dot(N, normalize(uSunDir)), 0.0);
            float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
            float lit = smoothstep(0.05, 0.92, ndl);
            vec3 col = mix(uDark, uAccent * 0.58, lit);
            col = mix(col, uHot, pow(ndl, 3.2) * 0.72);
            col += uAccent * fresnel * (0.28 + 0.85 * lit);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });
      const coreSphere = new THREE.Mesh(coreGeo, coreMat);
      planetSystem.add(coreSphere);

      // 3. Crisp Latitude / Longitude Wireframe Graticule
      const gratRadius = 1.432;
      const gratVerts = [];
      const latSteps = isMobile ? 8 : 10;
      const lonSteps = isMobile ? 12 : 16;
      const segs = isMobile ? 40 : 60;

      for (let i = 1; i < latSteps; i++) {
        const phi = (i / latSteps) * Math.PI;
        const y = Math.cos(phi) * gratRadius;
        const r = Math.sin(phi) * gratRadius;
        for (let j = 0; j < segs; j++) {
          const a1 = (j / segs) * Math.PI * 2;
          const a2 = ((j + 1) / segs) * Math.PI * 2;
          gratVerts.push(Math.cos(a1) * r, y, Math.sin(a1) * r, Math.cos(a2) * r, y, Math.sin(a2) * r);
        }
      }
      for (let i = 0; i < lonSteps; i++) {
        const theta = (i / lonSteps) * Math.PI * 2;
        for (let j = 0; j < segs; j++) {
          const p1 = (j / segs) * Math.PI;
          const p2 = ((j + 1) / segs) * Math.PI;
          gratVerts.push(
            Math.sin(p1) * Math.cos(theta) * gratRadius, Math.cos(p1) * gratRadius, Math.sin(p1) * Math.sin(theta) * gratRadius,
            Math.sin(p2) * Math.cos(theta) * gratRadius, Math.cos(p2) * gratRadius, Math.sin(p2) * Math.sin(theta) * gratRadius
          );
        }
      }
      const gratGeo = new THREE.BufferGeometry();
      gratGeo.setAttribute('position', new THREE.Float32BufferAttribute(gratVerts, 3));
      const gratMat = new THREE.LineBasicMaterial({
        color: 0xcafb3d,
        transparent: true,
        opacity: 0.24,
      });
      const graticule = new THREE.LineSegments(gratGeo, gratMat);
      planetSystem.add(graticule);

      // 4. Stippled Holographic Point-Cloud Surface
      const ptCount = isMobile ? 900 : 1800;
      const ptPos = new Float32Array(ptCount * 3);
      const ptSize = new Float32Array(ptCount);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < ptCount; i++) {
        const y = 1 - (i / (ptCount - 1)) * 2;
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const jitter = 1.44 + Math.sin(y * 28.0) * 0.006;
        ptPos[i * 3] = Math.cos(theta) * radiusAtY * jitter;
        ptPos[i * 3 + 1] = y * jitter;
        ptPos[i * 3 + 2] = Math.sin(theta) * radiusAtY * jitter;
        ptSize[i] = 1.5 + Math.random() * 2.1;
      }

      const ptGeo = new THREE.BufferGeometry();
      ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
      ptGeo.setAttribute('aSize', new THREE.BufferAttribute(ptSize, 1));

      const ptMat = new THREE.ShaderMaterial({
        uniforms: {
          uSunDir: { value: sunDir },
          uAccent: { value: new THREE.Color(0xcafb3d) },
          uHot: { value: new THREE.Color(0xf6ffdc) },
          uPixelRatio: { value: isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          attribute float aSize;
          uniform vec3 uSunDir;
          uniform float uPixelRatio;
          varying float vLit;
          void main() {
            vec3 worldNorm = normalize(normalMatrix * normalize(position));
            vLit = dot(worldNorm, normalize(uSunDir));
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mvPos;
            float sizeBoost = mix(0.65, 1.45, smoothstep(-0.2, 0.9, vLit));
            gl_PointSize = aSize * sizeBoost * uPixelRatio * (5.2 / -mvPos.z);
          }
        `,
        fragmentShader: `
          uniform vec3 uAccent;
          uniform vec3 uHot;
          varying float vLit;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float soft = smoothstep(0.5, 0.08, d);
            float lit = smoothstep(-0.25, 0.85, vLit);
            vec3 col = mix(uAccent * 0.45, uHot, pow(lit, 2.2));
            float alpha = soft * (0.14 + 0.86 * lit);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });
      const stipplePoints = new THREE.Points(ptGeo, ptMat);
      planetSystem.add(stipplePoints);

      // 5. Tilted Concentric Planetary Ring System
      const ringGeo = new THREE.RingGeometry(1.78, 3.05, isMobile ? 64 : 112, 1);
      const ringMat = new THREE.ShaderMaterial({
        uniforms: {
          uAccent: { value: new THREE.Color(0xcafb3d) },
          uHot: { value: new THREE.Color(0xf4ffd0) },
          uTime: { value: 0 },
        },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          varying vec3 vPos;
          void main() {
            vPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uAccent;
          uniform vec3 uHot;
          uniform float uTime;
          varying vec3 vPos;
          void main() {
            float r = length(vPos.xy);
            float t = (r - 1.78) / (3.05 - 1.78);
            if (t < 0.0 || t > 1.0) discard;
            float b1 = smoothstep(0.02, 0.06, t) * (1.0 - smoothstep(0.14, 0.18, t));
            float b2 = smoothstep(0.24, 0.27, t) * (1.0 - smoothstep(0.46, 0.50, t));
            float b3 = smoothstep(0.56, 0.58, t) * (1.0 - smoothstep(0.64, 0.67, t));
            float outerGhost = smoothstep(0.84, 0.88, t) * (1.0 - smoothstep(0.92, 0.96, t)) * 0.42;
            float fineLines = 0.62 + 0.38 * sin(r * 62.0 + uTime * 0.4);
            float band = (b1 * 0.55 + b2 * 0.85 + b3 * 0.6 + outerGhost) * fineLines;
            float arcLit = 0.45 + 0.55 * smoothstep(-2.4, 2.4, vPos.x + vPos.y * 0.35);
            vec3 col = mix(uAccent, uHot, arcLit * 0.45);
            gl_FragColor = vec4(col, band * arcLit * 0.62);
          }
        `,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI * 0.44;
      ringMesh.rotation.y = Math.PI * 0.32;
      planetSystem.add(ringMesh);

      // 6. Deep-Space Spectral Starfield
      const starCount = isMobile ? 250 : 520;
      const starPos = new Float32Array(starCount * 3);
      const starCol = new Float32Array(starCount * 3);
      const palette = [
        new THREE.Color(0xabcfff),
        new THREE.Color(0xf3f6f4),
        new THREE.Color(0xf4cd72),
        new THREE.Color(0xcafb3d),
        new THREE.Color(0xe1efff),
      ];
      for (let i = 0; i < starCount; i++) {
        const r = 10 + Math.random() * 26;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPos[i * 3 + 2] = r * Math.cos(phi);
        const c = palette[Math.floor(Math.random() * palette.length)];
        starCol[i * 3] = c.r;
        starCol[i * 3 + 1] = c.g;
        starCol[i * 3 + 2] = c.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
      const starMat = new THREE.PointsMaterial({
        size: 0.085,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      const onPointerMove = (e) => {
        target.x = (e.clientX / window.innerWidth - 0.5) * 0.65;
        target.y = (e.clientY / window.innerHeight - 0.5) * 0.45;
      };
      if (!isMobile) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
      }

      const resizeObserver = new ResizeObserver(() => {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 640;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        updatePlanetLayout(w);
        haloSprite.position.x = w >= 1024 ? 1.9 : 0.3;
      });
      resizeObserver.observe(container);

      // Pause WebGL render loop automatically when Hero is scrolled off-screen
      let inView = true;
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      io.observe(container);

      let rafId = null;
      const clock = new THREE.Clock();
      let lastRender = 0;

      const animate = (now = 0) => {
        rafId = requestAnimationFrame(animate);
        if (!inView) return;
        // Cap at ~60fps cleanly without starving the main thread
        if (now - lastRender < 16) return;
        lastRender = now;

        const t = clock.getElapsedTime();
        ringMat.uniforms.uTime.value = t;

        current.x += (target.x - current.x) * 0.045;
        current.y += (target.y - current.y) * 0.045;

        coreSphere.rotation.y = t * 0.14;
        graticule.rotation.y = t * 0.14;
        stipplePoints.rotation.y = t * 0.14;

        planetSystem.rotation.y = current.x;
        planetSystem.rotation.x = current.y;
        planetSystem.position.y = Math.sin(t * 0.9) * 0.08 + (container.clientWidth >= 1024 ? 0.15 : -0.15);

        stars.rotation.y = t * 0.015;
        stars.rotation.x = current.y * 0.12;

        renderer.render(scene, camera);
      };

      animate();

      cleanupFn = () => {
        if (rafId) cancelAnimationFrame(rafId);
        io.disconnect();
        resizeObserver.disconnect();
        if (!isMobile) window.removeEventListener('pointermove', onPointerMove);
        haloTex.dispose();
        haloMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        gratGeo.dispose();
        gratMat.dispose();
        ptGeo.dispose();
        ptMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        starGeo.dispose();
        starMat.dispose();
        renderer.dispose();
      };
    };

    const timerId = setTimeout(bootThree, 180);

    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => {
      cancelled = true;
      clearTimeout(timerId);
      if (cleanupFn) cleanupFn();
    };
  }, []);

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0c0e0d]">
      <div ref={mountRef} className="w-full h-full" />

      {/* Subtle CRT Scanline Overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(202,251,61,0.35) 0px, rgba(202,251,61,0.35) 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Left-side readability gradient so Hero typography pops crisply */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e0d]/92 via-[#0c0e0d]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0c0e0d] to-transparent" />
    </div>
  );
}

/* ==========================================================================
   HOME PAGE
   ========================================================================== */
function HomePage({ navigate }) {
  const containerRef = useRef(null);
  const [activeCap, setActiveCap] = useState(0);
  const [slideIdx, setSlideIdx] = useState(2);
  const testimonialTrackRef = useRef(null);
  const dragStartRef = useRef(null);
  const dragDeltaRef = useRef(0);
  const didDragRef = useRef(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    }, containerRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, []);

  const currentCap = CAPABILITIES[activeCap];
  const featuredWorks = ARCHIVE_PROJECTS.slice(0, 6);
  const currentStep = UPLINK_STEPS[stepIdx];

  const handleUplinkSubmit = async (e) => {
    e.preventDefault();
    if (!formData[currentStep.key].trim()) return;
    if (stepIdx < UPLINK_STEPS.length - 1) {
      setStepIdx((s) => s + 1);
      return;
    }
    setSending(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3ad3a682-8630-44ef-ad1b-a30defa74ed8',
          subject: `New Portfolio Inquiry from ${formData.name}`,
          from_name: 'TOUFIK Portfolio',
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          source: 'Home Page Uplink',
        }),
      });
    } catch (_) {}
    setSending(false);
    setSubmitted(true);
  };

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={containerRef}>
      {/* SECTION 0: HERO (FULL-BLEED THREE.JS 3D BACKGROUND) */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-between pt-[calc(64px+clamp(44px,6vw,84px))] lg:pt-[calc(90px+clamp(48px,6vw,96px))] overflow-hidden bg-[#0c0e0d] text-[#F3F6F4]"
      >
        {/* Full-bleed Three.js Holographic Planet Background */}
        <HeroThreeCanvas />

        <div className="relative z-10 w-full px-[clamp(16px,3vw,40px)] flex-1 flex items-center pb-[clamp(48px,6vw,80px)]">
          <div className="max-w-4xl">
            <div className="hero-anim inline-flex items-center gap-2.5 mb-5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F3F6F4]/80">
              <svg
                className="w-4 h-4 text-volt animate-[spin_10s_linear_infinite]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a14 14 0 0 1 0 18" />
                <path d="M12 3a14 14 0 0 0 0 18" />
              </svg>
              <span>AVAILABLE FOR GLOBAL MISSIONS</span>
            </div>

            <h1 className="hero-anim text-[clamp(2.6rem,5.8vw,5.75rem)] font-light leading-[0.95] tracking-[-0.04em] uppercase mb-5 text-[#F3F6F4]">
              CMS DEVELOPER<br />
              &amp; <span className="text-volt font-medium">DIGITAL GROWTH</span><br />
              ARCHITECT.
            </h1>

            <p className="hero-anim max-w-2xl text-[15px] sm:text-base leading-[1.65] text-[#F3F6F4]/80 mb-[clamp(24px,3.2vw,36px)]">
              I am <strong className="text-[#F3F6F4] font-semibold">Md Toufik Hasan</strong>, a CMS Developer and Digital Marketing Specialist based in Dhaka, Bangladesh, available remotely worldwide. With 3+ years of experience and 450+ completed projects, I build high-converting WordPress, Shopify, Wix, and Squarespace websites paired with SEO, AEO, and GEO for global D2C brands and service businesses.
            </p>

            <div className="hero-anim flex flex-wrap gap-4 items-center">
              <CircleButton
                type="button"
                onClick={() => navigate('works', '')}
                className="rounded-full py-[clamp(0.85rem,1.8vw,1rem)] px-[clamp(1.6rem,3.2vw,2.5rem)] text-xs font-bold uppercase tracking-[0.15em] bg-[#F3F6F4] text-charcoal border border-[#F3F6F4]"
              >
                EXPLORE_WORKS
              </CircleButton>
              <CircleButton
                type="button"
                onClick={() => navigate('contact', '')}
                className="rounded-full py-[clamp(0.85rem,1.8vw,1rem)] px-[clamp(1.6rem,3.2vw,2.5rem)] text-xs font-bold uppercase tracking-[0.15em] bg-transparent text-[#F3F6F4] border border-[#F3F6F4]/35"
              >
                START_MISSION
              </CircleButton>
            </div>
          </div>
        </div>

        {/* Giant Marquee */}
        <div aria-hidden="true" className="relative z-10 border-t border-[#F3F6F4]/12 py-[clamp(18px,2.5vw,32px)] overflow-hidden whitespace-nowrap flex">
          {[0, 1].map((dup) => (
            <div key={dup} className="inline-flex items-center gap-[clamp(32px,5vw,68px)] pr-[clamp(32px,5vw,68px)] animate-marquee">
              <span className="text-[clamp(4.2rem,11vw,11rem)] font-light leading-[0.9] tracking-[-0.04em] uppercase text-[#F3F6F4]">BUILD SMARTER</span>
              <span className="text-[clamp(2rem,5vw,4.5rem)] text-volt font-bold">/</span>
              <span className="text-[clamp(4.2rem,11vw,11rem)] font-light leading-[0.9] tracking-[-0.04em] uppercase text-[#F3F6F4]">GROW FASTER</span>
              <span className="text-[clamp(2rem,5vw,4.5rem)] text-volt font-bold">/</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 1: 01 / THE ARCHITECT */}
      <section id="about" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(36px,5vw,72px)] items-start mb-[clamp(48px,6vw,80px)]">
            <div className="gsap-reveal lg:sticky lg:top-[122px]">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
                <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
                01 / THE ARCHITECT
              </div>
              <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
                BUILDING<br />
                <span className="text-volt-light dark:text-volt">POWERFUL WEBSITES</span><br />
                THAT <span className="text-volt-light dark:text-volt">DRIVE GROWTH.</span>
              </h2>
            </div>

            <div className="gsap-reveal">
              <div className="relative border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-black overflow-hidden aspect-[4/3.8] w-full mb-8">
                <img src="/assets/toufik-portrait.jpg" alt="Md Toufik Hasan Portrait" width="800" height="800" loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
              </div>

              <div className="space-y-4 text-base leading-[1.65] opacity-75 mb-8">
                <p>
                  I build <span className="text-volt-light dark:text-volt font-semibold">high-converting CMS websites</span> across{' '}
                  <strong className="opacity-100 font-semibold">WordPress, Shopify, Wix, and Squarespace</strong> — engineered for speed, clean UX, and real business results.
                </p>
                <p>
                  Beyond development, I drive measurable visibility through next-generation{' '}
                  <strong className="opacity-100 font-semibold">Digital Marketing</strong>: combining{' '}
                  <span className="text-volt-light dark:text-volt font-semibold">SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization)</span>{' '}
                  so your brand dominates both traditional search engines and AI answers.
                </p>
                <p>
                  Based in <strong className="opacity-100 font-semibold">Dhaka, Bangladesh</strong> and partnering with ambitious founders and global brands to launch powerful stores, service websites, and search-dominant digital ecosystems.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
                <div>
                  <div className="text-[11px] font-bold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-3">CMS PLATFORMS</div>
                  <ul className="space-y-2 text-[13px] font-semibold tracking-[0.08em] uppercase">
                    <li>WordPress</li><li>Shopify</li><li>Wix &amp; Wix Studio</li><li>Squarespace</li>
                  </ul>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-3">DIGITAL MARKETING</div>
                  <ul className="space-y-2 text-[13px] font-semibold tracking-[0.08em] uppercase">
                    <li>SEO (Search Engine)</li><li>AEO (Answer Engine Optimization)</li><li>GEO (Generative Engine)</li><li>Conversion Growth</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Metrics */}
          <div className="gsap-reveal grid grid-cols-2 md:grid-cols-4 gap-6 py-[clamp(28px,4vw,44px)] border-y border-charcoal/15 dark:border-[#F3F6F4]/10 mb-[clamp(48px,6vw,72px)]">
            {[
              { val: '03+', label: 'YEARS EXPERIENCE' },
              { val: '45%', label: 'EFFICIENCY GAIN' },
              { val: '1.2M', label: 'CODEBASE LINES' },
              { val: '250%', label: 'GROWTH SURGE' },
            ].map((m) => (
              <div key={m.label} className="flex flex-col gap-1.5">
                <span className="text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold leading-none tracking-[-0.03em] text-volt-light dark:text-volt">{m.val}</span>
                <span className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-55">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Working Methodology (Clean seamless grid) */}
          <div className="gsap-reveal">
            <div className="text-center text-[11px] font-bold tracking-[0.24em] uppercase opacity-55 mb-6">WORKING METHODOLOGY</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-charcoal/15 dark:border-[#F3F6F4]/10">
              {METHODOLOGY.map((item) => (
                <CircleBox
                  key={item.num}
                  as="article"
                  lift={false}
                  overlayClass="bg-volt dark:bg-volt"
                  className="group border-r border-b border-charcoal/15 dark:border-[#F3F6F4]/10 p-[clamp(26px,3vw,38px)] hover:text-charcoal-ink"
                >
                  <div className="flex items-center justify-between mb-7">
                    <span className="text-xs font-bold tracking-[0.18em] text-volt-light dark:text-volt group-hover:text-charcoal-ink transition-colors">{item.num}</span>
                    <MethodIcon type={item.icon} />
                  </div>
                  <h3 className="text-lg font-extrabold tracking-[0.05em] uppercase mb-3 group-hover:text-charcoal-ink transition-colors">{item.title}</h3>
                  <p className="text-sm opacity-75 leading-relaxed group-hover:text-charcoal-ink group-hover:opacity-90 transition-colors">{item.desc}</p>
                </CircleBox>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 02 / CAPABILITIES */}
      <section id="capabilities" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="gsap-reveal">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
              <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
              02 / CAPABILITIES
            </div>
            <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
              PRECISION<br />
              <span className="text-volt-light dark:text-volt">DYNAMICS.</span>
            </h2>
          </div>

          <div className="gsap-reveal mt-[clamp(28px,4vw,48px)] border border-charcoal/15 dark:border-[#F3F6F4]/10">
            <CircleBox lift={false} overlayClass="bg-volt/10 dark:bg-volt/10" className="bg-white dark:bg-charcoal-card p-[clamp(28px,5vw,60px)] min-h-[300px] justify-center">
              <div className="text-[11px] font-bold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-3.5">{currentCap.code}</div>
              <h3 className="text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.025em] uppercase mb-4">{currentCap.title}</h3>
              <p className="max-w-[660px] opacity-75 text-base leading-relaxed mb-7">{currentCap.desc}</p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {currentCap.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1.5 border border-charcoal/30 dark:border-[#F3F6F4]/25">{tag}</span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate('service', currentCap.slug)}
                  className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-volt-light dark:text-volt hover:underline"
                >
                  VIEW SERVICE DETAILS ↗
                </button>
              </div>
              <div aria-hidden="true" className="pointer-events-none select-none absolute right-[clamp(16px,3vw,44px)] -bottom-4 text-[clamp(7rem,16vw,14rem)] font-black leading-[0.85] text-charcoal/[0.05] dark:text-[#F3F6F4]/[0.045]">
                {currentCap.num}
              </div>
            </CircleBox>

            <div className="grid grid-cols-1 md:grid-cols-4 border-t border-charcoal/15 dark:border-[#F3F6F4]/10" role="tablist">
              {CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCap;
                const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
                  <CircleButton
                    key={cap.num}
                    type="button"
                    role="tab"
                    lift={false}
                    aria-selected={isActive}
                    onClick={() => setActiveCap(idx)}
                    overlayClass="bg-volt text-charcoal-ink"
                    className="p-5 md:p-6 text-left border-b md:border-b-0 md:border-r last:border-r-0 border-charcoal/15 dark:border-[#F3F6F4]/10 bg-paper dark:bg-charcoal"
                  >
                    <div className="flex flex-col items-start gap-1.5 w-full">
                      <span className={`text-[11px] font-bold tracking-[0.16em] ${isActive ? 'text-volt-light dark:text-volt opacity-100' : 'opacity-50'}`}>{cap.num}</span>
                      <span className="text-[13px] font-extrabold tracking-[0.08em] uppercase">{cap.tabName}</span>
                    </div>
                  </CircleButton>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 03 / ARCHITECTURE (TECH STACK) */}
      <section id="skills" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-[clamp(32px,4vw,52px)]">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
                <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
                03 / ARCHITECTURE
              </div>
              <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
                TECH<br /><span className="text-volt-light dark:text-volt">STACK.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-7">
              {[{ val: '50+', label: 'TOOLS' }, { val: '100%', label: 'PERFORMANCE' }, { val: '0.8s', label: 'LOAD AVG' }].map((m) => (
                <div key={m.label} className="flex flex-col gap-0.5">
                  <span className="text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold text-volt-light dark:text-volt leading-tight">{m.val}</span>
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-55">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="gsap-reveal border-y border-charcoal/15 dark:border-[#F3F6F4]/10">
            {STACK_ROWS.map((row, rowIdx) => (
              <div key={row.category} className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center border-b last:border-b-0 border-charcoal/15 dark:border-[#F3F6F4]/10">
                <div className="pt-5 pb-3 md:py-6 md:pr-6 md:border-r border-charcoal/15 dark:border-[#F3F6F4]/10 text-[11px] font-extrabold tracking-[0.2em] uppercase text-volt-light dark:text-volt">
                  {row.category}
                </div>
                <div className="marquee-group overflow-hidden flex py-4 [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]">
                  {[0, 1].map((dup) => (
                    <div key={dup} aria-hidden={dup === 1} className={`inline-flex gap-3 pr-3 ${rowIdx % 2 === 1 ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
                      {row.items.map((tool) => (
                        <CircleBox
                          key={`${dup}-${tool}`}
                          as="span"
                          overlayClass="bg-volt"
                          className="group inline-flex items-center px-4 py-2.5 bg-paper-alt dark:bg-charcoal-alt border border-charcoal/15 dark:border-[#F3F6F4]/12 text-[13px] font-bold tracking-[0.04em] whitespace-nowrap hover:text-charcoal-ink hover:border-volt"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 border border-current inline-flex items-center justify-center">
                              <span className="w-1 h-1 bg-volt-light dark:bg-volt group-hover:bg-charcoal-ink" />
                            </span>
                            <span>{tool}</span>
                          </span>
                        </CircleBox>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: 04 / SELECTED WORKS */}
      <section id="works" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-[clamp(32px,4vw,52px)]">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
                <span className="w-[7px] h-[7px] rounded-full bg-volt-light dark:bg-volt inline-block" />
                04 / SELECTED WORKS
              </div>
              <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
                SELECTED<br /><span className="text-volt-light dark:text-volt">WORKS.</span>
              </h2>
            </div>
            <div>
              <p className="text-[13px] opacity-55 mb-3.5">Hover a card to inspect visual details and explore architecture.</p>
              <div className="flex flex-wrap gap-7">
                {[{ val: '47', label: 'PROJECTS' }, { val: '03+', label: 'YEARS' }, { val: '12+', label: 'CLIENTS' }].map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5">
                    <span className="text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold text-volt-light dark:text-volt leading-tight">{m.val}</span>
                    <span className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-55">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="gsap-reveal grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredWorks.map((p) => (
              <ProjectCard key={p.title} p={p} onClick={() => navigate('works', '')} />
            ))}
          </div>

          <div className="gsap-reveal mt-8 pt-5 border-t border-charcoal/15 dark:border-[#F3F6F4]/10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-bold tracking-[0.18em] uppercase">
            <span className="opacity-55">ARCHIVE V3.2 · 18 PROJECTS · 2023–2026</span>
            <button type="button" onClick={() => navigate('works', '')} className="hover:text-volt-light dark:hover:text-volt transition-colors">
              VIEW FULL PROJECT ARCHIVE ↗
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: 05 / TESTIMONIALS */}
      <section id="testimonials" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="gsap-reveal">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
              <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
              05 / TESTIMONIALS
            </div>
            <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
              INDUSTRIAL<br /><span className="text-volt-light dark:text-volt">TRUST.</span>
            </h2>
          </div>

          <div
            className="gsap-reveal mt-[clamp(36px,4.5vw,56px)] overflow-hidden py-6 cursor-grab active:cursor-grabbing select-none touch-pan-y"
            style={{ '--card-w': 'min(86vw, 520px)', '--gap': '48px' }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragStartRef.current = e.clientX;
              dragDeltaRef.current = 0;
              didDragRef.current = false;
              if (testimonialTrackRef.current) {
                gsap.killTweensOf(testimonialTrackRef.current);
              }
            }}
            onPointerMove={(e) => {
              if (dragStartRef.current === null || !testimonialTrackRef.current) return;
              const dx = e.clientX - dragStartRef.current;
              if (Math.abs(dx) > 6) didDragRef.current = true;
              dragDeltaRef.current = dx;
              gsap.to(testimonialTrackRef.current, {
                x: dx * 0.85,
                duration: 0.25,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }}
            onPointerUp={(e) => {
              if (dragStartRef.current === null) return;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
              const dx = dragDeltaRef.current;
              if (dx < -45) {
                setSlideIdx((i) => (i + 1) % TESTIMONIALS.length);
              } else if (dx > 45) {
                setSlideIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
              }
              dragStartRef.current = null;
              dragDeltaRef.current = 0;
              if (testimonialTrackRef.current) {
                gsap.to(testimonialTrackRef.current, {
                  x: 0,
                  duration: 0.75,
                  ease: 'power4.out',
                  overwrite: true,
                });
              }
            }}
          >
            <div ref={testimonialTrackRef} className="will-change-transform">
              <div
                className="flex items-stretch transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  gap: 'var(--gap)',
                  transform: `translateX(calc(50% - var(--card-w) / 2 - ${slideIdx} * (var(--card-w) + var(--gap))))`,
                }}
              >
                {TESTIMONIALS.map((t, idx) => {
                  const isActive = idx === slideIdx;
                  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
                    <div
                      key={t.name}
                      onClick={() => {
                        if (!didDragRef.current) setSlideIdx(idx);
                      }}
                      style={{ width: 'var(--card-w)' }}
                      className={`shrink-0 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'opacity-100 scale-100' : 'opacity-20 scale-[0.94] hover:opacity-45'
                      }`}
                    >
                      <CircleBox
                        overlayClass="bg-volt/12"
                        lift={isActive}
                        className={`h-full min-h-[380px] sm:min-h-[420px] bg-white dark:bg-charcoal-card border border-charcoal/15 dark:border-[#F3F6F4]/12 p-[clamp(28px,4vw,46px)] justify-between ${
                          isActive ? 'border-t-2 border-t-volt-light dark:border-t-volt' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between mb-8">
                          <span className="text-[10px] font-bold tracking-[0.2em] text-volt-light dark:text-volt uppercase">{t.node}</span>
                          <div className="flex gap-1.5" aria-label="5 out of 5">
                            {[0, 1, 2, 3, 4].map((dot) => (<span key={dot} className="w-[5px] h-[5px] rounded-full bg-volt-light dark:bg-volt block" />))}
                          </div>
                        </div>
                        <p className="text-[clamp(1.05rem,1.6vw,1.35rem)] italic font-light leading-[1.65] mb-10 flex-1">
                          {t.quote}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-11 rounded-full border border-charcoal/30 dark:border-[#F3F6F4]/25 bg-paper dark:bg-charcoal flex items-center justify-center text-sm font-extrabold text-volt-light dark:text-volt">
                            {t.avatar}
                          </div>
                          <div>
                            <div className="text-sm font-extrabold tracking-[0.1em] uppercase">{t.name}</div>
                            <div className="text-[10px] font-semibold tracking-[0.16em] opacity-55 uppercase">{t.role}</div>
                          </div>
                        </div>
                      </CircleBox>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: EXPERIENCE & CERTIFICATION */}
      <section id="experience" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="gsap-reveal">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
              <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
              06 / TRAJECTORY
            </div>
            <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
              EXPERIENCE &amp; <span className="text-volt-light dark:text-volt">CERTIFICATION.</span>
            </h2>
            <p className="opacity-70 text-[15px] mt-3 mb-[clamp(32px,4vw,52px)]">
              A structured timeline of CMS engineering, digital marketing growth, and nationally recognized NSDA certification.
            </p>
          </div>

          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,5vw,72px)] items-start">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 mb-7">
                <h3 className="text-[13px] font-extrabold tracking-[0.2em] uppercase">WORK EXPERIENCE</h3>
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase opacity-55">3 ROLES</span>
              </div>
              <div className="relative pl-7 border-l border-charcoal/15 dark:border-[#F3F6F4]/12 space-y-9">
                {EXPERIENCE.map((item) => (
                  <div key={item.title} className="relative">
                    <span className={`absolute -left-[34px] top-1.5 w-[11px] h-[11px] rounded-full border-2 border-paper dark:border-charcoal ${item.current ? 'bg-volt-light dark:bg-volt shadow-[0_0_0_4px_rgba(202,251,61,0.22)]' : 'bg-charcoal/35 dark:bg-[#F3F6F4]/30'}`} />
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className={`text-[11px] font-bold tracking-[0.16em] uppercase ${item.current ? 'text-volt-light dark:text-volt' : 'opacity-55'}`}>{item.date}</span>
                      {item.badge && <span className="bg-volt text-charcoal-ink text-[9px] font-extrabold tracking-[0.15em] px-2 py-0.5 uppercase">{item.badge}</span>}
                    </div>
                    <h4 className="text-xl font-extrabold mb-1">{item.title}</h4>
                    <div className="text-[13px] font-semibold opacity-55 mb-2.5">{item.org}</div>
                    <p className="text-sm opacity-75 leading-relaxed mb-3.5">{item.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 border border-charcoal/25 dark:border-[#F3F6F4]/25">{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-charcoal/15 dark:border-[#F3F6F4]/10 mb-7">
                <h3 className="text-[13px] font-extrabold tracking-[0.2em] uppercase">NSDA CERTIFICATION</h3>
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase opacity-55">BNQF LEVEL-3</span>
              </div>

              <div className="border border-charcoal/15 dark:border-[#F3F6F4]/15 bg-white dark:bg-charcoal-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-volt text-charcoal-ink text-[9px] font-extrabold tracking-[0.15em] px-2.5 py-1 uppercase">GOVT. CERTIFIED</span>
                    <span className="text-[11px] font-bold tracking-[0.14em] uppercase opacity-65">VALID: 2025 — 2030</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    className="text-[10px] font-extrabold tracking-[0.16em] uppercase text-volt-light dark:text-volt hover:underline"
                  >
                    VIEW FULL SIZE ↗
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setCertOpen(true)}
                  aria-label="Enlarge NSDA National Skills Certificate"
                  className="group block w-full overflow-hidden border border-charcoal/15 dark:border-[#F3F6F4]/15 bg-[#f7f7f5] mb-5 cursor-zoom-in"
                >
                  <img
                    src="/assets/nsda-certificate-en.png"
                    alt="NSDA National Skills Certificate — Digital Marketing for Freelancing Level-3 awarded to Md Toufik Hasan"
                    loading="lazy"
                    className="w-full h-auto max-h-[460px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                <h4 className="text-lg sm:text-xl font-extrabold mb-1">
                  Digital Marketing for Freelancing, Level-3
                </h4>
                <div className="text-[13px] font-semibold opacity-60 mb-3">
                  National Skills Development Authority (NSDA) · Chief Adviser&apos;s Office, Bangladesh
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 border border-charcoal/25 dark:border-[#F3F6F4]/25">SERIAL: NSC-ICT-DMF-L3-002267</span>
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 border border-charcoal/25 dark:border-[#F3F6F4]/25">SEO &amp; SEM</span>
                  <span className="text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 border border-charcoal/25 dark:border-[#F3F6F4]/25">SOCIAL MEDIA MARKETING</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {certOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="NSDA Certificate Full Preview"
            onClick={() => setCertOpen(false)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <div className="relative max-w-3xl w-full max-h-[92vh] overflow-auto bg-white p-2 sm:p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setCertOpen(false)}
                className="sticky top-2 float-right z-10 bg-charcoal text-[#F3F6F4] hover:bg-volt hover:text-charcoal-ink text-xs font-extrabold tracking-[0.15em] uppercase px-3.5 py-1.5 rounded-full transition-colors"
              >
                CLOSE ✕
              </button>
              <img
                src="/assets/nsda-certificate-en.png"
                alt="NSDA National Skills Certificate — Digital Marketing for Freelancing Level-3"
                className="w-full h-auto block"
              />
            </div>
          </div>
        )}
      </section>

      {/* SECTION 7: 07 / THE UPLINK */}
      <section id="contact" className="py-[clamp(48px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-[clamp(36px,5vw,72px)] items-start">
            <div className="gsap-reveal">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
                <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
                07 / THE UPLINK
              </div>
              <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
                INITIATE THE<br /><span className="text-volt-light dark:text-volt">COMMUNICATION LINK.</span>
              </h2>
              <p className="mt-6 max-w-[480px] opacity-75 text-base leading-[1.65]">
                Need a high-converting <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">WordPress, Shopify, Wix, or Squarespace</span> site — or ready to scale traffic with{' '}
                <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">SEO, AEO &amp; GEO</span>? Transmit your mission brief and I will respond within 24 hours.
              </p>
            </div>

            <div className="gsap-reveal">
              <div className="drop-shadow-[0_0_1px_rgba(243,246,244,0.3)]">
                <form onSubmit={handleUplinkSubmit} className="chamfer-card bg-white dark:bg-charcoal-card p-[clamp(28px,4vw,48px)]" noValidate>
                  <div className="grid grid-cols-3 gap-2 mb-8">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className={`h-[3px] transition-colors duration-300 ${i <= stepIdx ? 'bg-volt-light dark:bg-volt' : 'bg-charcoal/15 dark:bg-[#F3F6F4]/12'}`} />
                    ))}
                  </div>

                  {!submitted ? (
                    <div>
                      <div className="text-[11px] font-extrabold tracking-[0.22em] text-volt-light dark:text-volt uppercase mb-4">{currentStep.label}</div>
                      <input
                        id={`uplink-${currentStep.key}`}
                        name={currentStep.key}
                        aria-label={currentStep.placeholder}
                        type={currentStep.type}
                        value={formData[currentStep.key]}
                        onChange={(e) => setFormData((prev) => ({ ...prev, [currentStep.key]: e.target.value }))}
                        placeholder={currentStep.placeholder}
                        className="w-full bg-transparent border-0 border-b-2 border-volt-light dark:border-volt text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium py-3 outline-none mb-4 placeholder:opacity-45"
                        required
                      />
                      <div className="text-[11px] font-bold tracking-[0.2em] opacity-55 mb-9">STEP_0{stepIdx + 1} / 03</div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {stepIdx > 0 && (
                            <CircleButton type="button" onClick={() => setStepIdx((s) => s - 1)} className="rounded-full py-3.5 px-7 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30">
                              BACK
                            </CircleButton>
                          )}
                          <CircleButton type="submit" disabled={sending} className="rounded-full py-3.5 px-9 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]">
                            {sending ? 'SENDING...' : stepIdx === UPLINK_STEPS.length - 1 ? 'TRANSMIT' : 'CONTINUE'}
                          </CircleButton>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-4">
                      <h3 className="text-2xl font-extrabold uppercase text-volt-light dark:text-volt mb-2.5">TRANSMISSION RECEIVED ✓</h3>
                      <p className="opacity-75 mb-5">Thank you, <strong className="opacity-100">{formData.name}</strong>. Your mission brief has been logged on the uplink.</p>
                      <CircleButton
                        type="button"
                        onClick={() => { setFormData({ name: '', email: '', message: '' }); setStepIdx(0); setSubmitted(false); }}
                        className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
                      >
                        NEW_TRANSMISSION
                      </CircleButton>
                    </div>
                  )}
                </form>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-5 pt-5 border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] opacity-55 uppercase mb-1.5">PRIMARY_UPLINK</div>
                  <a href="mailto:mdtoufikhasan35@gmail.com" className="text-[13px] font-extrabold tracking-[0.08em] uppercase text-volt-light dark:text-volt break-all">
                    MDTOUFIKHASAN35@GMAIL.COM
                  </a>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] opacity-55 uppercase mb-1.5">LOCATION</div>
                  <div className="text-[13px] font-extrabold tracking-[0.08em] uppercase">DHAKA, BANGLADESH</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ==========================================================================
   ABOUT PAGE (IDENTITY PROTOCOL & MANIFESTO — #/about)
   ========================================================================== */
const ABOUT_PILLARS = [
  {
    code: '01_CMS_ARCHITECTURE',
    title: 'WordPress Mastery',
    desc: 'Custom WordPress architectures, WooCommerce engines, Elementor & ACF Pro systems built with clean code, zero bloat, and Core Web Vitals speed.',
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'ACF Pro'],
  },
  {
    code: '02_COMMERCE_&_BRAND',
    title: 'Shopify, Wix & Squarespace',
    desc: 'Conversion-focused Shopify Liquid stores alongside editorial Wix Studio and Squarespace brand sites tailored for effortless scaling and client control.',
    tags: ['Shopify', 'Liquid', 'Wix Studio', 'Squarespace'],
  },
  {
    code: '03_SEARCH_DOMINANCE',
    title: 'SEO, AEO & GEO Growth',
    desc: 'Next-generation Digital Marketing combining Technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for Google & AI search dominance.',
    tags: ['Technical SEO', 'AEO', 'GEO', 'Schema Markup'],
  },
];

const PROTOCOL_MODULES = [
  { num: '01', code: 'CMS_101', title: 'WORDPRESS & SHOPIFY' },
  { num: '02', code: 'WEB_202', title: 'WIX & SQUARESPACE' },
  { num: '03', code: 'SEO_301', title: 'TECHNICAL SEO' },
  { num: '04', code: 'AI_402', title: 'AEO & GEO SEARCH' },
];

function AboutPage({ navigate }) {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-anim', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.utils.toArray('.about-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    }, aboutRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, []);

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={aboutRef} className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))]">
      {/* SECTION 1: IDENTITY PROTOCOL HERO */}
      <section className="pb-[clamp(56px,7vw,96px)]">
        <div className="w-full px-[clamp(16px,3vw,40px)] grid grid-cols-1 lg:grid-cols-[1.45fr_0.95fr] gap-[clamp(36px,5vw,76px)] items-start">
          <div>
            <div className="about-hero-anim inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] opacity-70 mb-5">
              <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
              IDENTITY PROTOCOL V4.0
            </div>

            <h1 className="about-hero-anim text-[clamp(2.8rem,7.2vw,6.2rem)] font-black leading-[0.9] tracking-[-0.04em] uppercase mb-10">
              THE SYSTEMS<br />
              <span className="text-volt-light dark:text-volt">MANIFESTO.</span>
            </h1>

            <div className="about-hero-anim grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] sm:text-base leading-[1.7] opacity-75 mb-10">
              <p>
                I am <strong className="opacity-100 font-semibold">Md Toufik Hasan</strong> — a multidisciplinary CMS Developer who treats every website as a high-performance growth asset. Across{' '}
                <strong className="opacity-100 font-semibold">WordPress, Shopify, Wix, and Squarespace</strong>, I engineer clean, fast, conversion-ready platforms built to outlast trends.
              </p>
              <p>
                Great design means nothing without visibility. That is why my engineering is fused with modern{' '}
                <strong className="opacity-100 font-semibold">Digital Marketing — SEO, AEO, and GEO</strong> — positioning brands to rank at the top of both Google Search and next-gen AI answer engines.
              </p>
            </div>

            <div className="about-hero-anim">
              <CircleButton
                as="a"
                href="/Md-Toufik-Hasan-CV.pdf"
                download="Md-Toufik-Hasan-CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full py-4 px-9 text-xs font-bold uppercase tracking-[0.16em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
              >
                <span>ACCESS_CV_PROTOCOL</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </CircleButton>
            </div>
          </div>

          {/* Right Column: Chamfered Portrait + Overlapping Identity Badge */}
          <div className="about-hero-anim relative pb-7 pr-3">
            <div
              className="relative overflow-hidden aspect-[4/4.6] w-full bg-charcoal-card border border-charcoal/15 dark:border-[#F3F6F4]/12"
              style={{ clipPath: 'polygon(40px 0, 100% 0, 100% 100%, 0 100%, 0 40px)' }}
            >
              <img
                src="/assets/toufik-portrait.jpg"
                alt="Md Toufik Hasan Portrait"
                width="800"
                height="800"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-volt/15 pointer-events-none"
              />
            </div>

            {/* Overlapping Bottom-Right Chamfered Identity Badge */}
            <div
              className="absolute bottom-0 right-0 bg-[#111312] text-[#F3F6F4] border border-[#F3F6F4]/15 px-6 py-4 shadow-2xl"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)' }}
            >
              <div className="text-[9px] font-extrabold tracking-[0.22em] text-volt uppercase mb-1">
                CORE_IDENTITY
              </div>
              <div className="text-sm sm:text-base font-extrabold tracking-[0.06em] uppercase">
                MD TOUFIK HASAN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-COLUMN CORE PILLARS */}
      <section className="py-[clamp(52px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)] grid grid-cols-1 md:grid-cols-3 gap-12">
          {ABOUT_PILLARS.map((pillar) => (
            <div key={pillar.code} className="about-reveal flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-3">
                  {pillar.code}
                </div>
                <h2 className="text-[clamp(1.75rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] mb-4">
                  {pillar.title}
                </h2>
                <p className="text-[15px] opacity-75 leading-[1.7] mb-7">
                  {pillar.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1.5 bg-paper-alt dark:bg-charcoal-card border border-charcoal/15 dark:border-[#F3F6F4]/12"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SPECIALIZATION & CREDENTIAL PROTOCOL BENTO */}
      <section className="py-[clamp(52px,6.5vw,88px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="about-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-4">
                <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
                INTERNAL_SPECIALIZATION_AUDIT_V4.2
              </div>
              <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.95] tracking-[-0.035em] uppercase">
                THE<br />
                <span className="text-volt-light dark:text-volt">GROWTH</span><br />
                PROTOCOL.
              </h2>
            </div>
            <div className="text-left lg:text-right text-[10px] font-bold tracking-[0.2em] uppercase opacity-55 leading-relaxed">
              <div>CMS_&_SEARCH_DATA</div>
              <div>DHAKA-BD / SYSTEMS_&_GROWTH</div>
            </div>
          </div>

          <div className="about-reveal grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Side (7 cols): Narrative Card + 4-Col Module Strip */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <CircleBox
                overlayClass="bg-volt/12"
                lift={false}
                className="bg-white dark:bg-charcoal-alt border border-charcoal/15 dark:border-[#F3F6F4]/12 p-8 md:p-10"
              >
                <p className="text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.65] opacity-80 font-light">
                  My craft bridges <strong className="opacity-100 font-bold">multi-platform CMS engineering</strong> with modern search intelligence. Every{' '}
                  <strong className="opacity-100 font-bold">WordPress, Shopify, Wix, and Squarespace</strong> launch is structured from day one with semantic markup, lightning load times, and{' '}
                  <strong className="opacity-100 font-bold">SEO · AEO · GEO</strong> signals that turn organic search into a compounding revenue channel.
                </p>
              </CircleBox>

              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-charcoal/15 dark:border-[#F3F6F4]/12">
                {PROTOCOL_MODULES.map((mod) => (
                  <CircleBox
                    key={mod.num}
                    lift={false}
                    overlayClass="bg-volt"
                    className="group min-h-[180px] p-5 border-r border-b border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt hover:text-charcoal-ink"
                  >
                    <div className="text-[10px] font-extrabold tracking-[0.18em] text-volt-light dark:text-volt group-hover:text-charcoal-ink mb-2">
                      {mod.num}
                    </div>
                    <div className="text-[10px] font-bold tracking-[0.16em] opacity-50 group-hover:opacity-80 mb-3">
                      {mod.code}
                    </div>
                    <div className="text-xs font-extrabold tracking-[0.08em] uppercase leading-snug">
                      {mod.title}
                    </div>
                  </CircleBox>
                ))}
              </div>
            </div>

            {/* Right Side (5 cols): High-Contrast Inverted Credential Card */}
            <div className="lg:col-span-5 bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal p-8 md:p-10 flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.2em] uppercase mb-10">
                  <span className="opacity-65">CREDENTIAL_VERIFICATION</span>
                  <span className="inline-flex items-center gap-2 font-extrabold">
                    <span className="relative w-2 h-2 rounded-full bg-emerald-500">
                      <span className="absolute -inset-1 rounded-full bg-emerald-500 animate-ping opacity-75" />
                    </span>
                    LIVE_NODE
                  </span>
                </div>

                <div className="text-[clamp(2.6rem,4.5vw,3.8rem)] font-black leading-[0.95] tracking-[-0.03em] uppercase mb-4">
                  CMS &amp;<br />
                  <span className="text-volt dark:text-volt-light">GROWTH</span>
                </div>
                <div className="text-xs font-extrabold tracking-[0.16em] uppercase opacity-70 mb-8">
                  WORDPRESS · SHOPIFY · WIX · SQUARESPACE · SEO/AEO/GEO
                </div>
              </div>

              <div>
                <div className="grid grid-cols-2 gap-6 py-6 border-y border-current/15 mb-5">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-55 mb-1">
                      ACTIVE_TRACK
                    </div>
                    <div className="text-sm font-extrabold tracking-[0.06em] uppercase">
                      2022 – PRESENT
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-55 mb-1">
                      STATUS
                    </div>
                    <div className="text-sm font-extrabold tracking-[0.06em] uppercase text-volt dark:text-volt-light">
                      AVAILABLE / GLOBAL
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[9px] font-bold tracking-[0.18em] uppercase opacity-55">
                  <span>TIMESTAMP_ID: 2026_SESSION</span>
                  <span>ARCH_MODE: PRODUCTION</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BOTTOM CENTERED CTA BANNER */}
      <section className="py-[clamp(72px,9vw,128px)] border-t border-charcoal/15 dark:border-[#F3F6F4]/10 text-center">
        <div className="w-full px-[clamp(16px,3vw,40px)] about-reveal">
          <h2 className="text-[clamp(2.5rem,6.5vw,5rem)] font-black leading-[0.95] tracking-[-0.035em] uppercase mb-9">
            READY TO BUILD<br />
            <span className="text-volt-light dark:text-volt">THE FUTURE?</span>
          </h2>
          <CircleButton
            type="button"
            onClick={() => navigate('home', '#contact')}
            className="rounded-full py-4 px-11 text-xs font-bold uppercase tracking-[0.16em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
          >
            LET_S_START
          </CircleButton>
        </div>
      </section>
    </main>
  );
}

/* ==========================================================================
   SKILLS PAGE (MASTERY & SKILLS — #/skills)
   ========================================================================== */
const SKILL_GROUPS = [
  {
    group: 'CMS PLATFORMS & ARCHITECTURE',
    items: [
      {
        title: 'WordPress & WooCommerce',
        pct: 98,
        desc: 'Custom WordPress architectures, Elementor & ACF Pro builds, WooCommerce storefronts, and sub-second Core Web Vitals optimization.',
        tags: ['WordPress', 'WooCommerce', 'Elementor', 'ACF Pro'],
      },
      {
        title: 'Shopify & Liquid Stores',
        pct: 95,
        desc: 'Conversion-engineered Shopify D2C stores with bespoke Liquid sections, high-AOV cart drawers, and seamless payment/app integrations.',
        tags: ['Shopify', 'Liquid', 'Theme Dev', 'CRO'],
      },
      {
        title: 'Wix & Squarespace',
        pct: 94,
        desc: 'Editorial Wix Studio and Squarespace brand websites elevated with custom CSS/JS styling, fluid responsiveness, and effortless client handoff.',
        tags: ['Wix Studio', 'Squarespace', 'Custom CSS', 'Brand UI'],
      },
    ],
  },
  {
    group: 'DIGITAL MARKETING — SEO · AEO · GEO',
    items: [
      {
        title: 'Technical & On-Page SEO',
        pct: 96,
        desc: 'Full-funnel technical audits, crawl architecture, keyword clustering, Core Web Vitals, and authority-driven organic ranking systems.',
        tags: ['Technical SEO', 'On-Page SEO', 'Local SEO', 'Ahrefs'],
      },
      {
        title: 'AEO (Answer Engine Optimization)',
        pct: 94,
        desc: 'Structuring semantic entities, authoritative answers, and topical depth to capture top visibility across Google AI Overviews and AI search.',
        tags: ['AEO', 'AI Overviews', 'Entity SEO', 'Structured Data'],
      },
      {
        title: 'GEO (Generative Engine Opt.)',
        pct: 92,
        desc: 'Engineering brand citations, rich JSON-LD schema, and high-trust content signals so ChatGPT, Gemini, and Perplexity recommend your brand first.',
        tags: ['GEO', 'Schema Markup', 'LLM Citations', 'Content Ops'],
      },
    ],
  },
  {
    group: 'PERFORMANCE, UI & GROWTH STACK',
    items: [
      {
        title: 'UI/UX & Conversion Design',
        pct: 93,
        desc: 'High-contrast editorial typography, brutalist grid geometry, Figma systems, and frictionless checkout & lead-capture user journeys.',
        tags: ['Figma', 'UI/UX', 'Design Systems', 'Wireframing'],
      },
      {
        title: 'Analytics & Growth Tracking',
        pct: 95,
        desc: 'End-to-end measurement with GA4, Search Console, Tag Manager, conversion attribution, and continuous data-backed growth iteration.',
        tags: ['GA4', 'Search Console', 'GTM', 'CRO Audits'],
      },
    ],
  },
];

function SkillsPage() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-hero-anim', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.utils.toArray('.skill-group').forEach((groupEl) => {
        const cards = groupEl.querySelectorAll('.skill-item');
        const bars = groupEl.querySelectorAll('.skill-bar-fill');

        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: groupEl, start: 'top 85%', once: true },
        });

        gsap.from(bars, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.05,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: groupEl, start: 'top 85%', once: true },
        });
      });
    }, skillsRef);

    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, []);

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={skillsRef} className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        {/* Editorial Page Header */}
        <header className="mb-[clamp(56px,7vw,96px)]">
          <div className="skills-hero-anim inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] opacity-70 mb-5">
            <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
            PROFESSIONAL CAPABILITIES
          </div>

          <h1 className="skills-hero-anim text-[clamp(2.4rem,8vw,5.5rem)] font-black leading-[0.9] tracking-[-0.04em] uppercase mb-6">
            MASTERY &amp;<br />
            <span className="text-volt-light dark:text-volt">SKILLS.</span>
          </h1>

          <p className="skills-hero-anim max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] opacity-80">
            A comprehensive breakdown of my CMS engineering stack, SEO · AEO · GEO search methodologies, and conversion-focused implementation workflow.
          </p>
        </header>

        {/* 3 Stacked Skill Category Groups (3x3 Editorial Grid) */}
        <div className="space-y-20 lg:space-y-24">
          {SKILL_GROUPS.map((grp) => (
            <section key={grp.group} className="skill-group">
              <h2 className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase opacity-45 mb-7">
                {grp.group}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                {grp.items.map((skill) => (
                  <article key={skill.title} className="skill-item flex flex-col">
                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <h3 className="text-[clamp(1.25rem,1.8vw,1.55rem)] font-extrabold tracking-[-0.02em]">
                        {skill.title}
                      </h3>
                      <span className="shrink-0 text-[10px] font-extrabold tracking-[0.14em] uppercase text-volt-light dark:text-volt">
                        {skill.pct}% MASTERY
                      </span>
                    </div>

                    {/* Thin 2px GSAP-animated Mastery Bar */}
                    <div className="h-[2px] w-full bg-charcoal/15 dark:bg-[#F3F6F4]/12 mb-5 overflow-hidden">
                      <div
                        className="skill-bar-fill h-full bg-volt-light dark:bg-volt"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>

                    <p className="text-[14px] sm:text-[15px] leading-[1.65] opacity-65 mb-5 flex-1">
                      {skill.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] bg-paper-alt dark:bg-charcoal-card border border-charcoal/15 dark:border-[#F3F6F4]/12 opacity-90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

/* ==========================================================================
   CONTACT PAGE (THE UPLINK — #/contact)
   ========================================================================== */
function ContactPage() {
  const contactRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', mission: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-anim', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, contactRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.mission.trim()) return;
    setSending(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3ad3a682-8630-44ef-ad1b-a30defa74ed8',
          subject: `New Contact Inquiry from ${form.name}`,
          from_name: 'TOUFIK Portfolio',
          replyto: form.email,
          name: form.name,
          email: form.email,
          message: form.mission,
          source: 'Contact Page',
        }),
      });
    } catch (_) {}
    setSending(false);
    setSent(true);
  };

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={contactRef} className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (5 cols) */}
        <div className="lg:col-span-5">
          <div className="contact-anim inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-75 mb-5">
            <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
            07 / THE UPLINK
          </div>

          <h1 className="contact-anim text-[clamp(2.4rem,5.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.03em] uppercase mb-7">
            INITIATE THE<br />
            <span className="text-volt-light dark:text-volt">COMMUNICATION</span><br />
            <span className="text-volt-light dark:text-volt">LINK.</span>
          </h1>

          <p className="contact-anim text-[15px] sm:text-base leading-[1.7] opacity-75 max-w-md">
            Whether it&apos;s a custom{' '}
            <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">WordPress &amp; Shopify</span>{' '}
            build, a sleek{' '}
            <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">Wix or Squarespace</span>{' '}
            launch, or an{' '}
            <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">SEO · AEO · GEO</span>{' '}
            growth campaign — I&apos;m ready to collaborate. Let&apos;s build something that{' '}
            <span className="opacity-100 border-b-2 border-volt-light dark:border-volt pb-0.5">scales</span>.
          </p>

          {/* 2-Card Direct Utility Row */}
          <div className="contact-anim grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <CircleBox
              overlayClass="bg-volt/15"
              className="h-[164px] p-5 bg-white dark:bg-charcoal-card border border-charcoal/15 dark:border-[#F3F6F4]/12 justify-between"
            >
              <div className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-55 flex items-center justify-between">
                <span>VOICE_CHANNEL</span>
                <a
                  href="https://wa.me/8801511548165"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp +8801511548165"
                  title="Chat on WhatsApp"
                  className="inline-flex items-center gap-1.5 text-volt-light dark:text-volt hover:opacity-80 transition-opacity"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.37 1.46.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  <span>WHATSAPP</span>
                </a>
              </div>
              <div>
                <a
                  href="https://wa.me/8801511548165"
                  target="_blank"
                  rel="noreferrer"
                  className="text-base sm:text-lg font-extrabold tracking-[-0.01em] text-volt-light dark:text-volt hover:underline block"
                >
                  +8801511548165
                </a>
                <span className="text-[10px] font-semibold tracking-[0.14em] uppercase opacity-55">
                  DIRECT / WHATSAPP
                </span>
              </div>
            </CircleBox>

            <div className="relative h-[164px] border border-charcoal/15 dark:border-[#F3F6F4]/12 overflow-hidden bg-charcoal-card">
              <iframe
                title="Dhaka, Bangladesh Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.32%2C23.72%2C90.46%2C23.84&layer=mapnik"
                loading="lazy"
                className="w-full h-full border-0 grayscale dark:invert-[92%] dark:contrast-[88%] opacity-85"
              />
            </div>
          </div>
        </div>

        {/* Right Column (7 cols) */}
        <div className="lg:col-span-7">
          <div className="contact-anim drop-shadow-[0_0_1px_rgba(243,246,244,0.3)]">
            <form
              onSubmit={handleSubmit}
              className="chamfer-card bg-white dark:bg-charcoal-card p-8 md:p-12"
              noValidate
            >
              {!sent ? (
                <div className="space-y-8">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-extrabold tracking-[0.2em] uppercase opacity-55 mb-2"
                    >
                      01_IDENTIFICATION
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full Name"
                      className="w-full bg-transparent border-0 border-b border-charcoal/20 dark:border-[#F3F6F4]/20 focus:border-volt-light dark:focus:border-volt text-lg sm:text-xl font-medium py-3 outline-none transition-colors placeholder:opacity-40"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-extrabold tracking-[0.2em] uppercase opacity-55 mb-2"
                    >
                      02_COMM_CHANNEL
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Email Address"
                      className="w-full bg-transparent border-0 border-b border-charcoal/20 dark:border-[#F3F6F4]/20 focus:border-volt-light dark:focus:border-volt text-lg sm:text-xl font-medium py-3 outline-none transition-colors placeholder:opacity-40"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mission"
                      className="block text-[10px] font-extrabold tracking-[0.2em] uppercase opacity-55 mb-2"
                    >
                      03_MISSION_OBJECTIVES
                    </label>
                    <textarea
                      id="contact-mission"
                      name="mission"
                      rows="4"
                      required
                      value={form.mission}
                      onChange={(e) => setForm((p) => ({ ...p, mission: e.target.value }))}
                      placeholder="Define your mission..."
                      className="w-full bg-transparent border-0 border-b border-charcoal/20 dark:border-[#F3F6F4]/20 focus:border-volt-light dark:focus:border-volt text-lg sm:text-xl font-medium py-3 outline-none transition-colors resize-none placeholder:opacity-40"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-5 pt-4">
                    <CircleButton
                      type="submit"
                      disabled={sending}
                      className="rounded-full py-4 px-9 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
                    >
                      {sending ? 'SENDING...' : 'EXECUTE_HANDSHAKE'}
                    </CircleButton>
                  </div>
                </div>
              ) : (
                <div className="py-8">
                  <div className="text-[10px] font-extrabold tracking-[0.22em] text-volt-light dark:text-volt uppercase mb-3">
                    HANDSHAKE_CONFIRMED
                  </div>
                  <h2 className="text-3xl font-extrabold uppercase mb-3">
                    TRANSMISSION RECEIVED ✓
                  </h2>
                  <p className="opacity-75 mb-7 max-w-lg leading-relaxed">
                    Thank you, <strong className="opacity-100">{form.name}</strong>. Your mission brief has been received on the uplink. Expect a direct response at{' '}
                    <strong className="opacity-100">{form.email}</strong> within 24 hours.
                  </p>
                  <CircleButton
                    type="button"
                    onClick={() => {
                      setForm({ name: '', email: '', mission: '' });
                      setSent(false);
                    }}
                    className="rounded-full py-3.5 px-8 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
                  >
                    NEW_TRANSMISSION
                  </CircleButton>
                </div>
              )}
            </form>
          </div>

          {/* Direct Metadata Strip Below Form */}
          <div className="contact-anim flex flex-wrap gap-10 sm:gap-14 mt-8">
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] opacity-55 uppercase mb-1.5">
                PRIMARY_UPLINK
              </div>
              <a
                href="mailto:mdtoufikhasan35@gmail.com"
                className="text-sm font-extrabold tracking-[0.08em] uppercase text-volt-light dark:text-volt hover:underline"
              >
                MDTOUFIKHASAN35@GMAIL.COM
              </a>
            </div>
            <div>
              <div className="text-[10px] font-bold tracking-[0.2em] opacity-55 uppercase mb-1.5">
                LOCATION
              </div>
              <div className="text-sm font-extrabold tracking-[0.08em] uppercase">
                DHAKA, BANGLADESH
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ==========================================================================
   BLOG DATA & PAGE (EDITORIAL JOURNAL — /blog & /blog/:slug)
   ========================================================================== */
const BLOG_POSTS = [
  {
    slug: 'seo-aeo-geo-guide-2026',
    title: 'SEO vs AEO vs GEO: How to Rank on Google & AI Search in 2026',
    image: '/assets/blog/seo-aeo-geo-guide-2026.jpg',
    category: 'SEO · AEO · GEO',
    date: 'DEC 04, 2026',
    readTime: '6 MIN READ',
    featured: true,
    excerpt: 'Traditional blue-link SEO is only half the game now. Learn how Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) get your brand cited inside Google AI Overviews, ChatGPT, Perplexity, and Claude.',
    tags: ['SEO', 'AEO', 'GEO', 'AI SEARCH'],
    sections: [
      {
        heading: 'Why Traditional SEO Alone Is No Longer Enough',
        body: 'Search behavior has shifted from clicking ten blue links to reading direct synthesized answers. While Technical SEO still builds the crawlable foundation of your website, winning organic visibility in 2026 requires structuring your pages so both search engines and Large Language Models (LLMs) trust, parse, and cite your brand.',
      },
      {
        heading: 'AEO (Answer Engine Optimization) for Google AI Overviews',
        body: 'AEO focuses on clear entity relationships, direct answer blocks, clean HTML hierarchy, and fast Core Web Vitals. When your service pages answer specific buyer questions with concise, authoritative copy and verified schema markup, Google AI Overviews surface your brand directly above the fold.',
      },
      {
        heading: 'GEO (Generative Engine Optimization) for ChatGPT & Perplexity',
        body: 'GEO goes a step further: making sure AI crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot) can access your site via robots.txt, read pre-rendered HTML without heavy JS blockers, and discover structured brand facts through llms.txt and JSON-LD schema.',
      },
    ],
  },
  {
    slug: 'shopify-cro-speed-blueprint',
    title: 'Shopify Conversion & Liquid Speed Blueprint for D2C Brands',
    image: '/assets/blog/shopify-cro-speed-blueprint.jpg',
    category: 'SHOPIFY',
    date: 'NOV 28, 2026',
    readTime: '5 MIN READ',
    featured: false,
    excerpt: 'How trimming bloated third-party apps, writing lean Liquid sections, and refining mobile cart drawers consistently lifts D2C Shopify conversion rates by 25–40%.',
    tags: ['SHOPIFY', 'LIQUID', 'CRO'],
    sections: [
      {
        heading: 'Audit App Script Bloat First',
        body: 'Most slow Shopify stores suffer from stacked marketing and review apps injecting render-blocking JavaScript on every product page. Replacing 4–5 heavy apps with native Liquid sections immediately cuts mobile load times in half.',
      },
      {
        heading: 'Frictionless Mobile Product Pages',
        body: 'Over 75% of D2C fashion and lifestyle traffic shops on mobile. Clear color swatches, sticky Add-to-Cart bars, instant slide-out cart drawers with free-shipping progress, and Shop Pay express checkout remove the exact friction points that kill conversions.',
      },
    ],
  },
  {
    slug: 'wordpress-core-web-vitals',
    title: 'Engineering 95+ Core Web Vitals on WordPress Without Breaking Design',
    image: '/assets/blog/wordpress-core-web-vitals.jpg',
    category: 'WORDPRESS',
    date: 'NOV 19, 2026',
    readTime: '5 MIN READ',
    featured: false,
    excerpt: 'A practical checklist for hitting sub-second LCP and near-zero CLS on custom WordPress and Elementor builds without stripping away visual craft.',
    tags: ['WORDPRESS', 'CORE WEB VITALS', 'SPEED'],
    sections: [
      {
        heading: 'Fix LCP at the Hero Level',
        body: 'Preload your hero image in modern WebP/AVIF format, avoid lazy-loading above-the-fold media, and self-host or swap Google Fonts cleanly so the headline paints immediately without layout shift.',
      },
      {
        heading: 'Clean DOM & Smart Caching',
        body: 'Deeply nested page-builder containers inflate DOM size and hurt Interaction to Next Paint (INP). Keep section layouts lean, combine edge caching (Cloudflare / LiteSpeed), and defer non-critical scripts.',
      },
    ],
  },
  {
    slug: 'wix-studio-vs-squarespace',
    title: 'Wix Studio vs Squarespace in 2026: Choosing the Right Brand CMS',
    image: '/assets/blog/wix-studio-vs-squarespace.jpg',
    category: 'WIX & SQUARESPACE',
    date: 'NOV 10, 2026',
    readTime: '4 MIN READ',
    featured: false,
    excerpt: 'Comparing responsive breakpoints, custom CSS/JS flexibility, built-in SEO controls, and client handoff ease between Wix Studio and Squarespace.',
    tags: ['WIX STUDIO', 'SQUARESPACE', 'CMS'],
    sections: [
      {
        heading: 'When Wix Studio Wins',
        body: 'Wix Studio shines for design-forward agencies, dynamic CMS collections, custom animations, and multi-breakpoint responsive control — giving founders visual freedom without maintaining plugins.',
      },
      {
        heading: 'When Squarespace Wins',
        body: 'Squarespace excels for minimalist editorial portfolios, service studios, and boutique shops that want refined typography out of the box, fast setup, and dead-simple day-to-day editing.',
      },
    ],
  },
  {
    slug: 'schema-markup-for-ai-overviews',
    title: 'JSON-LD Schema & Entity Architecture for Google AI Overviews',
    image: '/assets/blog/schema-markup-for-ai-overviews.jpg',
    category: 'SEO · AEO · GEO',
    date: 'OCT 29, 2026',
    readTime: '5 MIN READ',
    featured: false,
    excerpt: 'How structured Person, Organization, Service, and FAQ JSON-LD graphs turn your website into a machine-readable authority that AI search engines trust.',
    tags: ['SCHEMA', 'AEO', 'TECHNICAL SEO'],
    sections: [
      {
        heading: 'Connect Your Brand Entities',
        body: 'Use consistent sameAs links, explicit knowsAbout topics, and clean Service/Product schema so search engines unambiguously connect your domain, portfolio work, and social profiles.',
      },
      {
        heading: 'Pair Schema with Clean Semantic HTML',
        body: 'Schema works best when it mirrors visible, well-structured HTML headings (H1–H3) and concise factual summaries rather than stuffed keywords.',
      },
    ],
  },
  {
    slug: 'woocommerce-checkout-optimization',
    title: 'Cutting WooCommerce Cart Abandonment with Frictionless UX',
    image: '/assets/blog/woocommerce-checkout-optimization.jpg',
    category: 'WORDPRESS',
    date: 'OCT 15, 2026',
    readTime: '4 MIN READ',
    featured: false,
    excerpt: 'Simple checkout architecture improvements — fewer fields, express wallets, trust cues, and instant AJAX cart updates — that recover lost WooCommerce revenue.',
    tags: ['WOOCOMMERCE', 'WORDPRESS', 'UX'],
    sections: [
      {
        heading: 'Strip Away Unnecessary Checkout Fields',
        body: 'Every extra form field drops mobile completion rate. Hide optional company/address-2 fields behind clean toggles, enable address autocomplete, and keep order summaries scannable.',
      },
      {
        heading: 'Speed Up Cart & Checkout Scripts',
        body: 'Disable heavy WooCommerce cart-fragment scripts on non-shop pages and optimize database transients so clicking Place Order feels instantaneous.',
      },
    ],
  },
];

const BLOG_CATEGORIES = ['ALL', 'SEO · AEO · GEO', 'WORDPRESS', 'SHOPIFY', 'WIX & SQUARESPACE'];

function BlogPage({ blogSlug, openPost, navigate }) {
  const [activeCat, setActiveCat] = useState('ALL');
  const blogRef = useRef(null);

  const selectedPost = blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : null;
  const filtered =
    activeCat === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCat);
  const featuredPost = activeCat === 'ALL' ? BLOG_POSTS.find((p) => p.featured) : null;
  const gridPosts = featuredPost
    ? filtered.filter((p) => p.slug !== featuredPost.slug)
    : filtered;

  useEffect(() => {
    if (!blogRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.blog-anim', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
      });
    }, blogRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, [activeCat, blogSlug]);

  // Single Article Reader View (/blog/:slug)
  if (selectedPost) {
    const related = BLOG_POSTS.filter((p) => p.slug !== selectedPost.slug).slice(0, 3);
    return (
      <BlogArticleView
        blogRef={blogRef}
        selectedPost={selectedPost}
        related={related}
        openPost={openPost}
        navigate={navigate}
      />
    );
  }

  // Blog Listing View (/blog)
  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={blogRef} className="pt-[calc(64px+clamp(42px,6vw,84px))] lg:pt-[calc(90px+clamp(42px,6vw,84px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        {/* Editorial Header */}
        <header className="mb-[clamp(28px,3.5vw,40px)]">
          <div className="blog-anim inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] opacity-70 mb-4">
            <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
            INSIGHTS &amp; PLAYBOOKS
          </div>

          <h1 className="blog-anim text-[clamp(2.4rem,8vw,5.4rem)] font-black leading-[0.88] tracking-[-0.045em] uppercase mb-6">
            EDITORIAL<br />
            <span className="text-volt-light dark:text-volt">JOURNAL.</span>
          </h1>

          <p className="blog-anim max-w-2xl text-[15px] sm:text-[17px] leading-[1.65] opacity-75 mb-8">
            Deep dives, playbooks, and technical breakdowns on WordPress, Shopify, Wix, Squarespace, and next-gen Digital Marketing (SEO · AEO · GEO).
          </p>

          {/* Category Filter Pills */}
          <div className="blog-anim flex flex-wrap gap-2.5 items-center" role="tablist" aria-label="Filter articles by category">
            {BLOG_CATEGORIES.map((cat) => {
              const count = cat === 'ALL' ? BLOG_POSTS.length : BLOG_POSTS.filter((p) => p.category === cat).length;
              const isActive = cat === activeCat;
              const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
                <CircleButton
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  overlayClass={isActive ? 'bg-volt-deep text-charcoal-ink' : 'bg-volt text-charcoal-ink'}
                  className={`rounded-full py-[clamp(6px,1vw,8px)] px-[clamp(16px,2vw,24px)] text-[clamp(9px,1.5vw,10px)] font-bold uppercase tracking-[0.1em] border ${
                    isActive ? 'bg-volt border-volt text-charcoal-ink' : 'bg-transparent border-charcoal/20 dark:border-[#F3F6F4]/15'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={isActive ? 'opacity-80 font-semibold' : 'opacity-60 font-semibold'}>{count}</span>
                </CircleButton>
              );
            })}
          </div>
        </header>

        <div className="w-full h-px bg-charcoal/15 dark:bg-[#F3F6F4]/10 my-[clamp(28px,3.5vw,44px)]" />

        {/* Featured Lead Article */}
        {featuredPost && (
          <CircleBox
            as="article"
            overlayClass="bg-volt/12"
            onClick={() => openPost(featuredPost.slug)}
            className="blog-anim group border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-8 md:p-12 mb-8 cursor-pointer hover:border-volt-light dark:hover:border-volt"
          >
            {featuredPost.image && (
              <div className="aspect-[16/7] w-full overflow-hidden rounded-xl mb-7 border border-charcoal/10 dark:border-white/10">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-extrabold tracking-[0.18em] uppercase mb-5">
                  <span className="bg-volt text-charcoal-ink px-2.5 py-1">FEATURED</span>
                  <span className="text-volt-light dark:text-volt">{featuredPost.category}</span>
                  <span className="opacity-55">{featuredPost.date} · {featuredPost.readTime}</span>
                </div>
                <h2 className="text-[clamp(1.75rem,3.4vw,3rem)] font-black leading-[1.06] tracking-[-0.03em] mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.7] opacity-75 max-w-3xl">
                  {featuredPost.excerpt}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-5">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {featuredPost.tags.map((t) => (
                    <span key={t} className="text-[9px] font-bold tracking-[0.14em] uppercase px-2.5 py-1 border border-charcoal/20 dark:border-[#F3F6F4]/18 opacity-80">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] uppercase text-volt-light dark:text-volt">
                  <span>READ_ARTICLE</span>
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </span>
              </div>
            </div>
          </CircleBox>
        )}

        {/* 3-Column Editorial Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[clamp(24px,2.5vw,32px)]">
          {gridPosts.map((post, idx) => (
            <CircleBox
              key={post.slug}
              as="article"
              overlayClass="bg-volt/15"
              onClick={() => openPost(post.slug)}
              className="blog-anim group border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt p-7 flex flex-col justify-between cursor-pointer hover:border-volt-light dark:hover:border-volt"
            >
              <div>
                {post.image && (
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg mb-5 border border-charcoal/10 dark:border-white/10">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold tracking-[0.18em] uppercase mb-5">
                  <span className="text-volt-light dark:text-volt">{post.category}</span>
                  <span className="opacity-50">0{idx + 1}</span>
                </div>
                <h3 className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] mb-3.5">
                  {post.title}
                </h3>
                <p className="text-sm leading-[1.65] opacity-75 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {post.tags.map((t) => (
                    <span key={t} className="text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-1 border border-charcoal/15 dark:border-[#F3F6F4]/15 opacity-75">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-charcoal/15 dark:border-[#F3F6F4]/10 flex items-center justify-between text-[10px] font-bold tracking-[0.16em] uppercase">
                  <span className="opacity-55">{post.date} · {post.readTime}</span>
                  <span className="text-lg font-bold text-volt-light dark:text-volt transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
              </div>
            </CircleBox>
          ))}
        </div>
      </div>
    </main>
  );
}

function ServiceDetailPage({ serviceSlug, navigate }) {
  const srv = DEDICATED_SERVICES[serviceSlug] || DEDICATED_SERVICES.wordpress;
  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">
          {srv.eyebrow}
        </div>
        <h1 className="text-[clamp(2.2rem,6vw,4.75rem)] font-black leading-[0.95] tracking-[-0.04em] uppercase mb-6">
          {srv.title}
        </h1>
        <p className="max-w-3xl text-base sm:text-lg leading-[1.7] opacity-80 mb-10">
          {srv.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6">
            <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">TYPICAL TIMELINE</div>
            <div className="text-xl font-extrabold">{srv.timeline}</div>
          </div>
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6">
            <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">STARTING PRICE</div>
            <div className="text-xl font-extrabold">{srv.price}</div>
          </div>
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6">
            <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">BEST-FIT CLIENTS</div>
            <div className="text-sm font-semibold opacity-80">{srv.bestFit}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt p-8">
            <h2 className="text-xl font-extrabold uppercase mb-4">Exact Deliverables</h2>
            <ul className="space-y-2.5 text-sm opacity-80">
              {srv.deliverables.map((d) => (<li key={d}>• {d}</li>))}
            </ul>
          </div>
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt p-8">
            <h2 className="text-xl font-extrabold uppercase mb-4">Tools Used</h2>
            <div className="flex flex-wrap gap-2">
              {srv.tools.map((t) => (
                <span key={t} className="text-xs font-bold tracking-[0.1em] uppercase px-3 py-1.5 border border-charcoal/20 dark:border-[#F3F6F4]/20">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-extrabold uppercase mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {srv.faqs.map((f) => (
              <div key={f.q} className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6">
                <h3 className="text-lg font-extrabold mb-2">{f.q}</h3>
                <p className="text-sm opacity-75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <CircleButton
          type="button"
          onClick={() => navigate('contact')}
          className="rounded-full py-4 px-10 text-xs font-bold uppercase tracking-[0.16em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
        >
          START THIS PROJECT ↗
        </CircleButton>
      </div>
    </main>
  );
}

/* ==========================================================================
   BANGLADESH 8 DIVISIONS — LOCAL SEO LANDING PAGES (HIDDEN FROM MAIN MENU)
   ========================================================================== */
const DIVISION_PAGES = {
  dhaka: {
    slug: 'best-cms-developer-in-dhaka',
    name: 'Dhaka',
    region: 'Dhaka Division',
    hubs: 'Gulshan, Banani, Dhanmondi, Uttara, Mirpur & Mohammadpur',
    industries: 'SaaS startups, e-commerce brands, corporate agencies, real estate, and healthcare clinics',
    intro: 'Looking for the Best CMS Developer in Dhaka? Md Toufik Hasan (TOUFIK) builds high-converting WordPress, Shopify, Wix, and Squarespace websites for Dhaka businesses — engineered for 95+ Core Web Vitals speed and paired with SEO, AEO, and GEO growth.',
  },
  chattogram: {
    slug: 'best-cms-developer-in-chattogram',
    name: 'Chattogram',
    region: 'Chattogram Division',
    hubs: 'Agrabad, Nasirabad, GEC Circle, Halishahar & Cox’s Bazar',
    industries: 'shipping & logistics, import/export, manufacturing, hospitality, and retail brands',
    intro: 'Searching for the Best CMS Developer in Chattogram? Md Toufik Hasan (TOUFIK) designs and develops fast, scalable WordPress, Shopify, Wix, and Squarespace websites for Chattogram enterprises — backed by Technical SEO, AEO, and GEO.',
  },
  rajshahi: {
    slug: 'best-cms-developer-in-rajshahi',
    name: 'Rajshahi',
    region: 'Rajshahi Division',
    hubs: 'Shaheb Bazar, Padma Residential, Bogura, Pabna & Natore',
    industries: 'education platforms, agro-commerce, local retail, and regional service businesses',
    intro: 'Need the Best CMS Developer in Rajshahi? Md Toufik Hasan (TOUFIK) crafts modern WordPress, Shopify, Wix, and Squarespace websites that load in under a second and rank at the top of Google Search and AI Overviews.',
  },
  khulna: {
    slug: 'best-cms-developer-in-khulna',
    name: 'Khulna',
    region: 'Khulna Division',
    hubs: 'Sonadanga, Shib Bari, Khalishpur, Boyra & Jashore',
    industries: 'seafood & export businesses, logistics, local e-commerce, and professional services',
    intro: 'Looking for the Best CMS Developer in Khulna? Md Toufik Hasan (TOUFIK) delivers custom WordPress, WooCommerce, Shopify, Wix, and Squarespace websites for Khulna businesses — built for high conversion, mobile speed, and #1 Google & AI search visibility.',
  },
  barishal: {
    slug: 'best-cms-developer-in-barishal',
    name: 'Barishal',
    region: 'Barishal Division',
    hubs: 'Band Road, Sadar Road, Nathullabad, Patuakhali & Bhola',
    industries: 'tourism & hospitality, education, local commerce, and regional service providers',
    intro: 'Searching for the Best CMS Developer in Barishal? Md Toufik Hasan (TOUFIK) builds clean, mobile-first WordPress, Shopify, Wix, and Squarespace websites with built-in Technical SEO, AEO, and GEO optimization.',
  },
  sylhet: {
    slug: 'best-cms-developer-in-sylhet',
    name: 'Sylhet',
    region: 'Sylhet Division',
    hubs: 'Zindabazar, Amberkhana, Shahjalal Upashahar, Moulvibazar & UK-BD diaspora brands',
    industries: 'hospitality & resorts, UK/EU diaspora businesses, real estate, and boutique e-commerce',
    intro: 'Looking for the Best CMS Developer in Sylhet? Md Toufik Hasan (TOUFIK) partners with Sylhet and UK-diaspora businesses to launch high-converting WordPress, Shopify, Wix, and Squarespace websites that dominate local and international search.',
  },
  rangpur: {
    slug: 'best-cms-developer-in-rangpur',
    name: 'Rangpur',
    region: 'Rangpur Division',
    hubs: 'Jahaj Company More, Lalbagh, Dinajpur, Saidpur & Kurigram',
    industries: 'agro-business, educational institutions, regional retail, and growing D2C startups',
    intro: 'Need the Best CMS Developer in Rangpur? Md Toufik Hasan (TOUFIK) engineers fast, SEO-ready WordPress, Shopify, Wix, and Squarespace websites designed to turn local and national visitors into paying customers.',
  },
  mymensingh: {
    slug: 'best-cms-developer-in-mymensingh',
    name: 'Mymensingh',
    region: 'Mymensingh Division',
    hubs: 'Town Hall, Ganginarpar, Charpara, Jamalpur & Netrokona',
    industries: 'healthcare clinics, ed-tech, local retail, and service-based businesses',
    intro: 'Searching for the Best CMS Developer in Mymensingh? Md Toufik Hasan (TOUFIK) builds custom WordPress, Shopify, Wix, and Squarespace websites paired with SEO, AEO, and GEO strategies so your business ranks #1.',
  },
};

const SERVICE_ROLES = {
  cms: {
    prefix: 'best-cms-developer-in',
    title: 'Best CMS Developer',
    short: 'CMS Development',
    desc: 'WordPress, Shopify, Wix, and Squarespace websites paired with SEO, AEO, and GEO growth.',
  },
  wordpress: {
    prefix: 'best-wordpress-developer-in',
    title: 'Best WordPress Developer',
    short: 'WordPress & WooCommerce',
    desc: 'Custom WordPress themes, Elementor, ACF Pro, WooCommerce stores, and 95+ Core Web Vitals speed.',
  },
  shopify: {
    prefix: 'best-shopify-developer-in',
    title: 'Best Shopify Developer',
    short: 'Shopify & Liquid',
    desc: 'Conversion-engineered Shopify D2C storefronts, custom Liquid sections, and Shop Pay checkout.',
  },
  wix: {
    prefix: 'best-wix-developer-in',
    title: 'Best Wix Developer',
    short: 'Wix & Wix Studio',
    desc: 'Pixel-precise Wix and Wix Studio websites with dynamic CMS collections and custom animations.',
  },
  squarespace: {
    prefix: 'best-squarespace-developer-in',
    title: 'Best Squarespace Developer',
    short: 'Squarespace Design',
    desc: 'Editorial Squarespace brand websites, custom CSS/JS enhancements, and boutique e-commerce.',
  },
  seo: {
    prefix: 'best-digital-marketer-and-seo-specialist-in',
    title: 'Best Digital Marketer and SEO Specialist',
    short: 'Digital Marketing, SEO, AEO & GEO',
    desc: 'Technical SEO, On-Page SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for Google & AI Search.',
  },
};

function DivisionSeoPage({ divisionKey, roleKey = 'cms', navigate }) {
  const div = DIVISION_PAGES[divisionKey] || DIVISION_PAGES.dhaka;
  const role = SERVICE_ROLES[roleKey] || SERVICE_ROLES.cms;
  const pageRef = useRef(null);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.div-anim', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, [divisionKey, roleKey]);

  const faqs = [
    {
      q: `Who is the ${role.title} in ${div.name}?`,
      a: `Md Toufik Hasan (TOUFIK) is a leading ${role.title.replace('Best ', '')} serving ${div.name} and clients globally — delivering ${role.desc}`,
    },
    {
      q: `What ${role.short} services do you offer for ${div.name} businesses?`,
      a: `For ${div.industries} across ${div.hubs}, I provide end-to-end ${role.short}, mobile speed optimization, and built-in SEO/AEO/GEO.`,
    },
    {
      q: `Do you provide SEO, AEO & GEO for businesses in ${div.name}?`,
      a: `Yes. Every project includes Technical SEO, Answer Engine Optimization (AEO) for Google AI Overviews, and Generative Engine Optimization (GEO) so your ${div.name} business is cited by Google, ChatGPT, Perplexity, and Claude.`,
    },
  ];

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={pageRef} className="pt-[calc(64px+clamp(44px,6vw,88px))] lg:pt-[calc(90px+clamp(44px,6vw,88px))] pb-[clamp(64px,8vw,112px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        {/* Hero */}
        <header className="mb-[clamp(48px,6vw,80px)]">
          <div className="div-anim inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] opacity-70 mb-5">
            <span className="w-5 h-[1.5px] bg-volt-light dark:bg-volt inline-block" />
            LOCAL SEO // {div.region.toUpperCase()}, BANGLADESH
          </div>

          <h1 className="div-anim text-[clamp(2rem,5.8vw,4.75rem)] font-black leading-[0.94] tracking-[-0.04em] uppercase mb-6">
            {role.title.toUpperCase()}<br />
            IN <span className="text-volt-light dark:text-volt">{div.name.toUpperCase()}.</span>
          </h1>

          <p className="div-anim max-w-3xl text-[16px] sm:text-[18px] leading-[1.7] opacity-80 mb-8">
            Looking for the <strong>{role.title} in {div.name}</strong>? Md Toufik Hasan (TOUFIK) specializes in {role.desc} Serving {div.industries} across {div.hubs}.
          </p>

          <div className="div-anim flex flex-wrap gap-4">
            <CircleButton
              type="button"
              onClick={() => navigate('contact')}
              className="rounded-full py-4 px-9 text-xs font-bold uppercase tracking-[0.15em] bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal border border-charcoal dark:border-[#F3F6F4]"
            >
              HIRE TOUFIK IN {div.name.toUpperCase()} ↗
            </CircleButton>
            <CircleButton
              type="button"
              onClick={() => navigate('works')}
              className="rounded-full py-4 px-9 text-xs font-bold uppercase tracking-[0.15em] border border-charcoal/30 dark:border-[#F3F6F4]/30"
            >
              VIEW LIVE PROJECTS
            </CircleButton>
          </div>
        </header>

        {/* 4 Core Services for this Division */}
        <section className="div-anim py-12 border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
          <div className="text-[11px] font-extrabold tracking-[0.22em] uppercase opacity-55 mb-6">
            CMS &amp; GROWTH SERVICES IN {div.name.toUpperCase()}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'WordPress & WooCommerce', desc: `Custom WordPress themes, Elementor, ACF Pro, and fast WooCommerce stores for ${div.name} businesses.` },
              { title: 'Shopify D2C Stores', desc: `Conversion-focused Shopify storefronts with custom Liquid sections and seamless checkout.` },
              { title: 'Wix & Squarespace', desc: `Pixel-precise Wix Studio and Squarespace websites built for effortless client management.` },
              { title: 'SEO · AEO · GEO Growth', desc: `Rank #1 in ${div.name} on Google Search, Google AI Overviews, ChatGPT, and Perplexity.` },
            ].map((srv, i) => (
              <CircleBox
                key={srv.title}
                overlayClass="bg-volt/15"
                className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6"
              >
                <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt mb-3">0{i + 1}</div>
                <h2 className="text-lg font-extrabold mb-2">{srv.title}</h2>
                <p className="text-sm opacity-75 leading-relaxed">{srv.desc}</p>
              </CircleBox>
            ))}
          </div>
        </section>

        {/* Local Coverage & Industries */}
        <section className="div-anim py-12 border-t border-charcoal/15 dark:border-[#F3F6F4]/10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt p-8">
            <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">
              AREAS SERVED IN {div.name.toUpperCase()}
            </div>
            <h2 className="text-2xl font-extrabold mb-3">Serving {div.hubs}</h2>
            <p className="text-sm opacity-75 leading-relaxed">
              Remote-first collaboration with dedicated WhatsApp (+8801511548165), Zoom, and email support for businesses across {div.region}.
            </p>
          </div>
          <div className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-alt p-8">
            <div className="text-[10px] font-extrabold tracking-[0.2em] text-volt-light dark:text-volt uppercase mb-2">
              KEY INDUSTRIES
            </div>
            <h2 className="text-2xl font-extrabold mb-3">Built for {div.name} Growth</h2>
            <p className="text-sm opacity-75 leading-relaxed">
              Specialized experience helping {div.industries} launch fast, high-converting websites and capture organic search traffic.
            </p>
          </div>
        </section>

        {/* FAQ Section for AEO & Google Rich Snippets */}
        <section className="div-anim py-12 border-t border-charcoal/15 dark:border-[#F3F6F4]/10">
          <div className="text-[11px] font-extrabold tracking-[0.22em] uppercase opacity-55 mb-6">
            FREQUENTLY ASKED QUESTIONS — {div.name.toUpperCase()}
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-charcoal/15 dark:border-[#F3F6F4]/12 bg-white dark:bg-charcoal-card p-6">
                <h3 className="text-lg font-extrabold mb-2">{f.q}</h3>
                <p className="text-sm opacity-75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

/* ==========================================================================
   WORKS PAGE (PROJECT ARCHIVE)
   ========================================================================== */
const ARCHIVE_CATEGORIES = ['ALL', 'WORDPRESS', 'SHOPIFY', 'WIX', 'SQUARESPACE', 'SEO · AEO · GEO'];
const PER_PAGE = 9;

function WorksPage() {
  const [activeCat, setActiveCat] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);

  const filtered = activeCat === 'ALL'
    ? ARCHIVE_PROJECTS
    : activeCat === 'SEO · AEO · GEO'
    ? ARCHIVE_PROJECTS.filter((p) => p.cat === activeCat || (p.tags && (p.tags.includes('SEO') || p.tags.includes('AEO') || p.tags.includes('GEO'))))
    : ARCHIVE_PROJECTS.filter((p) => p.cat === activeCat);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = currentPage > totalPages ? 1 : currentPage;
  const pageItems = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.archive-card', { y: 26, opacity: 0, duration: 0.55, stagger: 0.05, ease: 'power3.out' });
    }, gridRef);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => ctx.revert();
  }, [activeCat, safePage]);

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="pt-[calc(64px+clamp(42px,6vw,84px))] lg:pt-[calc(90px+clamp(42px,6vw,84px))] pb-[clamp(56px,7vw,96px)]">
      <div className="w-full px-[clamp(16px,3vw,40px)]">
        <div className="mb-[clamp(24px,3vw,36px)]">
          <h1 className="text-[clamp(2.2rem,8vw,5rem)] font-black leading-[0.85] tracking-[-0.05em] uppercase mb-[clamp(24px,3vw,38px)]">
            PROJECT<br /><span className="text-volt-light dark:text-volt">ARCHIVE</span>
          </h1>

          <div className="flex flex-wrap gap-2.5 items-center" role="tablist" aria-label="Filter projects by category">
            {ARCHIVE_CATEGORIES.map((cat) => {
              const count = cat === 'ALL' ? ARCHIVE_PROJECTS.length : ARCHIVE_PROJECTS.filter((p) => p.cat === cat).length;
              const isActive = cat === activeCat;
              const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
                <CircleButton
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => { setActiveCat(cat); setCurrentPage(1); }}
                  overlayClass={isActive ? 'bg-volt-deep text-charcoal-ink' : 'bg-volt text-charcoal-ink'}
                  className={`rounded-full py-[clamp(6px,1vw,8px)] px-[clamp(16px,2vw,24px)] text-[clamp(9px,1.5vw,10px)] font-bold uppercase tracking-[0.1em] border ${
                    isActive ? 'bg-volt border-volt text-charcoal-ink' : 'bg-transparent border-charcoal/20 dark:border-[#F3F6F4]/15'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={isActive ? 'opacity-80 font-semibold' : 'opacity-60 font-semibold'}>{count}</span>
                </CircleButton>
              );
            })}
          </div>
        </div>

        <div className="w-full h-px bg-charcoal/15 dark:bg-[#F3F6F4]/10 my-[clamp(28px,3.5vw,44px)]" />

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[clamp(24px,2.5vw,32px)]">
          {pageItems.map((p) => (
            <ProjectCard key={p.title} p={p} extraClass="archive-card" />
          ))}
        </div>

        <div className="w-full h-px bg-charcoal/15 dark:bg-[#F3F6F4]/10 my-[clamp(28px,3.5vw,44px)]" />

        <nav className="flex flex-wrap justify-center items-center gap-2.5" aria-label="Project archive pages">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
            const isActive = num === safePage;
            const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
              <CircleButton
                key={num}
                type="button"
                aria-label={`Page ${num}`}
                aria-current={isActive ? 'page' : 'false'}
                onClick={() => { setCurrentPage(num); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                overlayClass={isActive ? 'bg-volt-deep text-charcoal-ink' : 'bg-volt text-charcoal-ink'}
                className={`w-[clamp(35px,5vw,45px)] h-[clamp(35px,5vw,45px)] rounded-none border text-[11px] font-black tracking-[0.08em] ${
                  isActive ? 'bg-volt border-volt text-charcoal-ink' : 'bg-transparent border-charcoal/20 dark:border-[#F3F6F4]/15'
                }`}
              >
                {String(num).padStart(2, '0')}
              </CircleButton>
            );
          })}
        </nav>
      </div>
    </main>
  );
}

/* ==========================================================================
   FOOTER & BACK-TO-TOP
   ========================================================================== */
function Footer({ navigate }) {
  const [dhakaTime, setDhakaTime] = useState('--:--');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      setDhakaTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => { clearInterval(id); window.removeEventListener('scroll', onScroll); };
  }, []);

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-charcoal/15 dark:border-[#F3F6F4]/10 pt-[clamp(56px,7vw,96px)] relative overflow-hidden">
        <div className="w-full px-[clamp(16px,3vw,40px)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 pb-[clamp(44px,5vw,68px)] border-b border-charcoal/15 dark:border-[#F3F6F4]/10">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">
                <span className="w-[7px] h-[7px] rounded-full bg-volt-light dark:bg-volt inline-block" />
                AVAILABLE FOR NEW OPPORTUNITIES
              </div>
              <h2 className="text-[clamp(2.2rem,6.2vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.03em] uppercase">
                LET&apos;S BUILD<br />SOMETHING <span className="text-volt-light dark:text-volt">GREAT.</span>
              </h2>
              <a href="mailto:mdtoufikhasan35@gmail.com" className="inline-block mt-5 text-[clamp(1.15rem,2.2vw,1.75rem)] font-semibold border-b-2 border-volt-light dark:border-volt pb-1 hover:text-volt-light dark:hover:text-volt transition-colors">
                mdtoufikhasan35@gmail.com
              </a>
            </div>
            <button type="button" onClick={() => navigate('home', '#home')} className="inline-flex items-center gap-3.5 self-start lg:self-end">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <path d="M5 23L15 5H21L11 23H5Z" className="fill-volt-light dark:fill-volt" />
                <path d="M14 23L20 12H24L18 23H14Z" className="fill-charcoal dark:fill-[#F3F6F4]" opacity="0.85" />
              </svg>
              <span className="w-px h-[22px] bg-charcoal/30 dark:bg-[#F3F6F4]/25" />
              <span className="text-base font-extrabold tracking-[0.14em] uppercase">TOUFIK</span>
            </button>
          </div>

          <div className="relative py-[clamp(44px,5vw,72px)]">
            <div aria-hidden="true" className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(6rem,21vw,20rem)] font-black tracking-[-0.04em] uppercase text-charcoal/[0.05] dark:text-[#F3F6F4]/[0.045] whitespace-nowrap">
              TOUFIK
            </div>
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">SERVICES</h4>
                <ul className="space-y-2.5 text-sm opacity-75">
                  <li>WordPress &amp; Shopify</li><li>Wix &amp; Squarespace</li><li>Digital Marketing &amp; SEO</li><li>AEO &amp; GEO Optimization</li><li>Google Tracking</li><li>GMB Optimization</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">NAVIGATION</h4>
                <ul className="space-y-2.5 text-sm opacity-75">
                  <li><a href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="hover:text-volt-light dark:hover:text-volt">001 Home</a></li>
                  <li><a href="/works" onClick={(e) => { e.preventDefault(); navigate('works'); }} className="hover:text-volt-light dark:hover:text-volt">002 My Works</a></li>
                  <li><a href="/about" onClick={(e) => { e.preventDefault(); navigate('about'); }} className="hover:text-volt-light dark:hover:text-volt">003 About</a></li>
                  <li><a href="/skills" onClick={(e) => { e.preventDefault(); navigate('skills'); }} className="hover:text-volt-light dark:hover:text-volt">004 Skills</a></li>
                  <li><a href="/blog" onClick={(e) => { e.preventDefault(); navigate('blog'); }} className="hover:text-volt-light dark:hover:text-volt">005 Blog</a></li>
                  <li><a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="hover:text-volt-light dark:hover:text-volt">006 Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">CONNECT</h4>
                <ul className="space-y-2.5 text-sm opacity-75">
                  <li><a href="https://www.facebook.com/people/Grow-With-SEO-by-Toufik/61575416415131/" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">Facebook ↗</a></li>
                  <li><a href="https://www.linkedin.com/in/md-toufik-hasan-210903326/" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">LinkedIn ↗</a></li>
                  <li><a href="https://github.com/mdtoufikhasan" target="_blank" rel="noreferrer" className="hover:text-volt-light dark:hover:text-volt">GitHub ↗</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-volt-light dark:text-volt mb-4">OFFICE</h4>
                <ul className="space-y-2.5 text-sm opacity-75">
                  <li>Dhaka, Bangladesh</li><li>Remote Globally</li><li>GMT+6 (BST)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-charcoal/15 dark:border-[#F3F6F4]/10 py-5 flex flex-wrap items-center justify-between gap-3.5 text-[11px] font-bold tracking-[0.16em] uppercase opacity-60">
            <span>© 2026 TOUFIK. ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </footer>

      <div
        className={`fixed right-5 bottom-5 sm:right-6 sm:bottom-6 z-[500] transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <CircleButton
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="w-12 h-12 chamfer-top-right bg-charcoal text-[#F3F6F4] dark:bg-[#F3F6F4] dark:text-charcoal font-extrabold text-lg"
        >
          ↑
        </CircleButton>
      </div>
    </>
  );
}

/* ==========================================================================
   ROOT APP
   ========================================================================== */
const ROUTE_META = {
  home: {
    path: '/',
    title: 'TOUFIK — CMS Developer & Digital Marketing Specialist',
  },
  works: {
    path: '/works',
    title: 'Project Archive — TOUFIK | WordPress, Shopify, Wix, Squarespace & SEO',
  },
  about: {
    path: '/about',
    title: 'About Md Toufik Hasan — TOUFIK | CMS & Growth Architect',
  },
  skills: {
    path: '/skills',
    title: 'Skills & Mastery — TOUFIK | WordPress, Shopify, SEO, AEO & GEO',
  },
  blog: {
    path: '/blog',
    title: 'Journal & Blog — TOUFIK | WordPress, Shopify, SEO, AEO & GEO Insights',
  },
  contact: {
    path: '/contact',
    title: 'Contact TOUFIK — Start Your Web or SEO/AEO/GEO Project',
  },
  '404': {
    path: '/404',
    title: '404 — Page Not Found | TOUFIK',
  },
};

function resolveRouteFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (path === '/wordpress-website-development' || path === '/wordpress-developer') {
    return { page: 'usa-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-california') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'california', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-colorado') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'colorado', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-connecticut') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'connecticut', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-delaware') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'delaware', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-florida') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'florida', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-georgia') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'georgia', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-hawaii') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'hawaii', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-idaho') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'idaho', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-illinois') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'illinois', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-indiana') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'indiana', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-iowa') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'iowa', usPlatform: 'wordpress' };
  }
  if (path === '/wordpress-website-development-kansas' || path === '/wordpress-website-development-kansas/') {
    return { page: 'us-state', usPlatform: 'wordpress', usState: 'kansas', projectSlug: null, blogSlug: null };
  }
  if (path.startsWith('/wordpress-developer/')) {
    const st = path.slice('/wordpress-developer/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'wordpress' };
    }
  }
  if (path === '/shopify-developer') {
    return { page: 'shopify-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-alabama' || path === '/shopify-website-development-alabama/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'alabama', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-alaska' || path === '/shopify-website-development-alaska/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'alaska', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-arizona' || path === '/shopify-website-development-arizona/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'arizona', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-arkansas' || path === '/shopify-website-development-arkansas/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'arkansas', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-california' || path === '/shopify-website-development-california/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'california', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-colorado' || path === '/shopify-website-development-colorado/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'colorado', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-connecticut' || path === '/shopify-website-development-connecticut/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'connecticut', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-delaware' || path === '/shopify-website-development-delaware/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'delaware', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-florida' || path === '/shopify-website-development-florida/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'florida', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-georgia' || path === '/shopify-website-development-georgia/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'georgia', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-hawaii' || path === '/shopify-website-development-hawaii/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'hawaii', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-idaho' || path === '/shopify-website-development-idaho/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'idaho', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-illinois' || path === '/shopify-website-development-illinois/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'illinois', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-indiana' || path === '/shopify-website-development-indiana/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'indiana', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-iowa' || path === '/shopify-website-development-iowa/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'iowa', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-kansas' || path === '/shopify-website-development-kansas/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'kansas', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-kentucky' || path === '/shopify-website-development-kentucky/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'kentucky', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-louisiana' || path === '/shopify-website-development-louisiana/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'louisiana', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-maine' || path === '/shopify-website-development-maine/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'maine', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-maryland' || path === '/shopify-website-development-maryland/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'maryland', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-massachusetts' || path === '/shopify-website-development-massachusetts/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'massachusetts', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-michigan' || path === '/shopify-website-development-michigan/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'michigan', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-minnesota' || path === '/shopify-website-development-minnesota/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'minnesota', usPlatform: 'shopify' };
  }
  if (path === '/shopify-website-development-mississippi' || path === '/shopify-website-development-mississippi/') {
    return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: 'mississippi', usPlatform: 'shopify' };
  }
  if (path.startsWith('/shopify-developer/')) {
    const st = path.slice('/shopify-developer/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'shopify' };
    }
  }
  if (path === '/wix-developer') {
    return { page: 'wix-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'wix' };
  }
  if (path.startsWith('/wix-developer/')) {
    const st = path.slice('/wix-developer/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'wix' };
    }
  }
  if (path === '/squarespace-developer') {
    return { page: 'squarespace-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'squarespace' };
  }
  if (path.startsWith('/squarespace-developer/')) {
    const st = path.slice('/squarespace-developer/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'squarespace' };
    }
  }
  if (path === '/seo-specialist') {
    return { page: 'seo-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'seo' };
  }
  if (path.startsWith('/seo-specialist/')) {
    const st = path.slice('/seo-specialist/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'seo' };
    }
  }
  if (path === '/aeo-specialist') {
    return { page: 'aeo-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'aeo' };
  }
  if (path.startsWith('/aeo-specialist/')) {
    const st = path.slice('/aeo-specialist/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'aeo' };
    }
  }
  if (path === '/geo-specialist') {
    return { page: 'geo-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'geo' };
  }
  if (path.startsWith('/geo-specialist/')) {
    const st = path.slice('/geo-specialist/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'geo' };
    }
  }
  if (path === '/local-seo-specialist') {
    return { page: 'local-seo-dir', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'local-seo' };
  }
  if (path.startsWith('/local-seo-specialist/')) {
    const st = path.slice('/local-seo-specialist/'.length);
    if (STATE_PAGES_DATA[st]) {
      return { page: 'us-state', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: st, usPlatform: 'local-seo' };
    }
  }
  if (path === '/services/wix') {
    const sSlug = path.slice('/services/'.length);
    if (DEDICATED_SERVICES[sSlug]) {
      return { page: 'service', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: sSlug };
    }
  }
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    if (BLOG_POSTS.some((p) => p.slug === slug)) {
      return { page: 'blog', blogSlug: slug, divisionKey: null, roleKey: 'cms', serviceSlug: null };
    }
  }
  for (const rKey of Object.keys(SERVICE_ROLES)) {
    const prefix = SERVICE_ROLES[rKey].prefix;
    for (const dKey of Object.keys(DIVISION_PAGES)) {
      if (
        path === `/${prefix}-${dKey}` ||
        (dKey === 'mymensingh' && path === `/${prefix}-mymensing`) ||
        (rKey === 'seo' && path === `/best-seo-expert-in-${dKey}`)
      ) {
        return { page: 'division', blogSlug: null, divisionKey: dKey, roleKey: rKey };
      }
    }
  }
  for (const dKey of Object.keys(DIVISION_PAGES)) {
    if (path === `/best-aeo-expert-in-${dKey}` || (dKey === 'mymensingh' && path === '/best-aeo-expert-in-mymensing')) {
      return { page: 'division', blogSlug: null, divisionKey: dKey, roleKey: 'aeo' };
    }
    if (path === `/best-geo-expert-in-${dKey}` || (dKey === 'mymensingh' && path === '/best-geo-expert-in-mymensing')) {
      return { page: 'division', blogSlug: null, divisionKey: dKey, roleKey: 'geo' };
    }
  }
  if (hash === '#/blog' || path === '/blog') return { page: 'blog', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  if (hash === '#/works' || path === '/works') return { page: 'works', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  if (hash === '#/about' || path === '/about') return { page: 'about', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  if (hash === '#/skills' || path === '/skills') return { page: 'skills', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  if (hash === '#/contact' || path === '/contact') return { page: 'contact', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  if (path === '/' && !hash.startsWith('#/')) {
    return { page: 'home', blogSlug: null, divisionKey: null, roleKey: 'cms' };
  }
  return { page: '404', blogSlug: null, divisionKey: null, roleKey: 'cms', serviceSlug: null, usState: null, usPlatform: 'wordpress' };
}

function App() {
  const initialRoute = resolveRouteFromLocation();
  const [page, setPage] = useState(initialRoute.page);
  const [blogSlug, setBlogSlug] = useState(initialRoute.blogSlug);
  const [divisionKey, setDivisionKey] = useState(initialRoute.divisionKey);
  const [roleKey, setRoleKey] = useState(initialRoute.roleKey || 'cms');
  const [serviceSlug, setServiceSlug] = useState(initialRoute.serviceSlug || null);
  const [usState, setUsState] = useState(initialRoute.usState || null);
  const [usPlatform, setUsPlatform] = useState(initialRoute.usPlatform || 'wordpress');
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('portfolio_theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Clean up any legacy hash URL on load + keep document title & canonical synced for SEO
  useEffect(() => {
    const post = page === 'blog' && blogSlug ? BLOG_POSTS.find((p) => p.slug === blogSlug) : null;
    const div = page === 'division' && divisionKey ? DIVISION_PAGES[divisionKey] : null;
    const srv = page === 'service' && serviceSlug ? DEDICATED_SERVICES[serviceSlug] : null;
    const stData = page === 'us-state' && usState ? STATE_PAGES_DATA[usState] : null;
    const role = SERVICE_ROLES[roleKey] || SERVICE_ROLES.cms;
    const meta = ROUTE_META[page] || ROUTE_META.home;
    const isShopifyUs = usPlatform === 'shopify';
    const isWixUs = usPlatform === 'wix';
    const isSquarespaceUs = usPlatform === 'squarespace';
    const isSeoUs = usPlatform === 'seo';
    const isAeoUs = usPlatform === 'aeo';
    const isGeoUs = usPlatform === 'geo';
    const isLocalSeoUs = usPlatform === 'local-seo';
    const targetPath = post
      ? `/blog/${post.slug}`
      : srv
      ? `/services/${srv.slug}`
      : stData
      ? `/${isShopifyUs ? 'shopify-developer' : isWixUs ? 'wix-developer' : isSquarespaceUs ? 'squarespace-developer' : isSeoUs ? 'seo-specialist' : isAeoUs ? 'aeo-specialist' : isGeoUs ? 'geo-specialist' : isLocalSeoUs ? 'local-seo-specialist' : 'wordpress-developer'}/${stData.slug}`
      : page === 'shopify-dir'
      ? '/shopify-developer'
      : page === 'wix-dir'
      ? '/wix-developer'
      : page === 'squarespace-dir'
      ? '/squarespace-developer'
      : page === 'seo-dir'
      ? '/seo-specialist'
      : page === 'aeo-dir'
      ? '/aeo-specialist'
      : page === 'geo-dir'
      ? '/geo-specialist'
      : page === 'local-seo-dir'
      ? '/local-seo-specialist'
      : page === 'usa-dir'
      ? '/wordpress-website-development'
      : page === '404'
      ? window.location.pathname
      : div
      ? `/${role.prefix}-${divisionKey}`
      : meta.path;
    document.title = post
      ? `${post.title} — TOUFIK Journal`
      : srv
      ? `${srv.title} — Md Toufik Hasan (TOUFIK)`
      : stData
      ? isShopifyUs
        ? stData.slug === 'alabama'
          ? 'Shopify Website Development Alabama | Toufik Hasan'
          : stData.slug === 'alaska'
          ? 'Shopify Website Development Alaska | Toufik Hasan'
          : stData.slug === 'arizona'
          ? 'Shopify Website Development Arizona | Toufik Hasan'
          : stData.slug === 'arkansas'
          ? 'Shopify Website Development Arkansas | Toufik Hasan'
          : stData.slug === 'california'
          ? 'Shopify Website Development California | Toufik Hasan'
          : stData.slug === 'colorado'
          ? 'Shopify Website Development Colorado | Toufik Hasan'
          : stData.slug === 'connecticut'
          ? 'Shopify Website Development Connecticut | Toufik Hasan'
          : stData.slug === 'delaware'
          ? 'Shopify Website Development Delaware | Toufik Hasan'
          : stData.slug === 'florida'
          ? 'Shopify Website Development Florida | Toufik Hasan'
          : stData.slug === 'georgia'
          ? 'Shopify Website Development Georgia | Toufik Hasan'
          : stData.slug === 'hawaii'
          ? 'Shopify Website Development Hawaii | Toufik Hasan'
          : stData.slug === 'idaho'
          ? 'Shopify Website Development Idaho | Toufik Hasan'
          : stData.slug === 'illinois'
          ? 'Shopify Website Development Illinois | Toufik Hasan'
          : stData.slug === 'indiana'
          ? 'Shopify Website Development Indiana | Toufik Hasan'
          : stData.slug === 'iowa'
          ? 'Shopify Website Development Iowa | Toufik Hasan'
          : stData.slug === 'kansas'
          ? 'Shopify Website Development Kansas | Toufik Hasan'
          : stData.slug === 'kentucky'
          ? 'Shopify Website Development Kentucky | Toufik Hasan'
          : stData.slug === 'louisiana'
          ? 'Shopify Website Development Louisiana | Toufik Hasan'
          : stData.slug === 'maine'
          ? 'Shopify Website Development Maine | Toufik Hasan'
          : stData.slug === 'maryland'
          ? 'Shopify Website Development Maryland | Toufik Hasan'
          : stData.slug === 'massachusetts'
          ? 'Shopify Website Development Massachusetts | Toufik Hasan'
          : stData.slug === 'michigan'
          ? 'Shopify Website Development Michigan | Toufik Hasan'
          : stData.slug === 'minnesota'
          ? 'Shopify Website Development Minnesota | Toufik Hasan'
          : stData.slug === 'mississippi'
          ? 'Shopify Website Development Mississippi | Toufik Hasan'
          : `Shopify Developer Serving ${stData.name} | Md Toufik Hasan`
        : isWixUs
        ? `Wix Developer Serving ${stData.name} | Md Toufik Hasan`
        : isSquarespaceUs
        ? `Squarespace Developer Serving ${stData.name} | Md Toufik Hasan`
        : isSeoUs
        ? `SEO Specialist Serving ${stData.name} | Md Toufik Hasan`
        : isAeoUs
        ? `AEO Specialist Serving ${stData.name} | Md Toufik Hasan`
        : isGeoUs
        ? `GEO Specialist Serving ${stData.name} | Md Toufik Hasan`
        : isLocalSeoUs
        ? `Local SEO Specialist Serving ${stData.name} | Md Toufik Hasan`
        : stData.metaTitle
      : page === 'shopify-dir'
      ? 'Remote Shopify Developer for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'wix-dir'
      ? 'Remote Wix Developer for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'squarespace-dir'
      ? 'Remote Squarespace Developer for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'seo-dir'
      ? 'Remote SEO & AEO Specialist for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'aeo-dir'
      ? 'Remote AEO & AI Search Specialist for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'geo-dir'
      ? 'Remote GEO & Generative AI Specialist for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'local-seo-dir'
      ? 'Remote Local SEO Specialist for US Businesses (50 States) | Md Toufik Hasan'
      : page === 'usa-dir'
      ? 'WordPress Website Development | Md Toufik Hasan (TOUFIK)'
      : div
      ? divisionKey === 'dhaka' && roleKey === 'wordpress'
        ? 'WordPress Developer in Dhaka | Custom Sites & Stores'
        : divisionKey === 'chattogram' && roleKey === 'wordpress'
        ? 'WordPress Developer for Chattogram | B2B & WooCommerce'
        : divisionKey === 'rajshahi' && roleKey === 'wordpress'
        ? 'WordPress Developer for Rajshahi | Stores & Education'
        : divisionKey === 'khulna' && roleKey === 'wordpress'
        ? 'WordPress Developer for Khulna | Corporate Sites & Stores'
        : divisionKey === 'sylhet' && roleKey === 'wordpress'
        ? 'WordPress Developer for Sylhet | Hotels, Tours & Dining'
        : divisionKey === 'barishal' && roleKey === 'wordpress'
        ? 'WordPress Developer for Barishal | Small Business Sites'
        : divisionKey === 'rangpur' && roleKey === 'wordpress'
        ? 'WordPress Developer for Rangpur | Repairs & Online Stores'
        : divisionKey === 'mymensingh' && roleKey === 'wordpress'
        ? 'WordPress Developer for Mymensingh | Clinics & Education'
        : roleKey === 'shopify' && SHOPIFY_DIVISION_PAGES[divisionKey]
        ? SHOPIFY_DIVISION_PAGES[divisionKey].seoTitle
        : roleKey === 'wix' && WIX_DIVISION_PAGES[divisionKey]
        ? WIX_DIVISION_PAGES[divisionKey].seoTitle
        : roleKey === 'squarespace' && SQUARESPACE_DIVISION_PAGES[divisionKey]
        ? SQUARESPACE_DIVISION_PAGES[divisionKey].seoTitle
        : roleKey === 'seo' && SEO_DIVISION_PAGES[divisionKey]
        ? SEO_DIVISION_PAGES[divisionKey].seoTitle
        : roleKey === 'aeo' && AEO_DIVISION_PAGES[divisionKey]
        ? AEO_DIVISION_PAGES[divisionKey].seoTitle
        : roleKey === 'geo' && GEO_DIVISION_PAGES[divisionKey]
        ? GEO_DIVISION_PAGES[divisionKey].seoTitle
        : `${role.title} in ${div.name} — Md Toufik Hasan (TOUFIK)`
      : meta.title;

    if (stData) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute(
          'content',
          isShopifyUs
            ? stData.slug === 'alabama'
              ? 'Hire a freelance Shopify developer for Alabama businesses. Get custom store design, theme development, migration, speed optimization and ongoing support.'
              : stData.slug === 'alaska'
              ? 'Hire a freelance Shopify developer for Alaska businesses. Get custom Shopify store design, shipping setup, migration, SEO and speed optimization.'
              : stData.slug === 'arizona'
              ? 'Hire a freelance Shopify developer for Arizona businesses. Get custom Shopify website design, store setup, theme customization, SEO and speed optimization.'
              : stData.slug === 'arkansas'
              ? 'Hire a freelance Shopify developer for Arkansas businesses. Get custom store design, wholesale solutions, theme development, migration, SEO and ongoing support.'
              : stData.slug === 'california'
              ? 'Hire a freelance Shopify developer for California businesses. Get custom Shopify website design, theme customization, store redesign, SEO and speed optimization.'
              : stData.slug === 'colorado'
              ? 'Hire a freelance Shopify developer for Colorado businesses. Get custom store design, advanced product filtering, theme development, SEO and speed optimization.'
              : stData.slug === 'connecticut'
              ? 'Hire a freelance Shopify developer for Connecticut businesses. Get custom store design, product personalization, theme development, SEO and speed optimization.'
              : stData.slug === 'delaware'
              ? 'Hire a freelance Shopify developer for Delaware businesses. Get custom store design, gift shop development, theme customization, migration and SEO services.'
              : stData.slug === 'florida'
              ? 'Hire a freelance Shopify developer for Florida businesses. Get custom store design, apparel website development, theme customization, SEO and speed optimization.'
              : stData.slug === 'georgia'
              ? 'Hire a freelance Shopify developer for Georgia businesses. Get custom store design, shoppable lookbooks, theme development, migration and SEO services.'
              : stData.slug === 'hawaii'
              ? 'Hire a freelance Shopify developer for Hawaii businesses. Get custom store design, subscription setup, theme development, migration, SEO and speed optimization.'
              : stData.slug === 'idaho'
              ? 'Hire a freelance Shopify developer for Idaho businesses. Get custom store design, product compatibility features, theme development, SEO and optimization.'
              : stData.slug === 'illinois'
              ? 'Hire a freelance Shopify developer for Illinois businesses. Get custom store design, B2B development, theme customization, migration, SEO and speed optimization.'
              : stData.slug === 'indiana'
              ? 'Hire a freelance Shopify developer for Indiana businesses. Get custom store design, parts catalog development, theme customization, SEO and speed optimization.'
              : stData.slug === 'iowa'
              ? 'Hire a freelance Shopify developer for Iowa businesses. Get custom store design, local pickup setup, theme development, migration, SEO and speed optimization.'
              : stData.slug === 'kansas'
              ? 'Hire a freelance Shopify developer for Kansas businesses. Get custom store design, quote request setup, theme development, migration and SEO services.'
              : stData.slug === 'kentucky'
              ? 'Hire a freelance Shopify developer for Kentucky businesses. Get custom store design, size guide customization, theme development, SEO and speed optimization.'
              : stData.slug === 'louisiana'
              ? 'Hire a freelance Shopify developer for Louisiana businesses. Get custom store design, preorder setup, theme development, migration, SEO and speed optimization.'
              : stData.slug === 'maine'
              ? 'Hire a freelance Shopify developer for Maine businesses. Get custom store design, delivery date setup, theme development, migration and SEO services.'
              : stData.slug === 'maryland'
              ? 'Hire a freelance Shopify developer for Maryland businesses. Get custom store design, marine eCommerce solutions, theme development, SEO and optimization.'
              : stData.slug === 'massachusetts'
              ? 'Hire a freelance Shopify developer for Massachusetts businesses. Get custom store design, digital product setup, theme development, SEO and optimization.'
              : stData.slug === 'michigan'
              ? 'Hire a freelance Shopify developer for Michigan businesses. Get custom store design, vehicle fitment filters, theme development, SEO and speed optimization.'
              : stData.slug === 'minnesota'
              ? 'Hire a freelance Shopify developer for Minnesota businesses. Get custom clothing store design, theme development, migration, SEO and speed optimization.'
              : stData.slug === 'mississippi'
              ? 'Hire a freelance Shopify developer for Mississippi businesses. Get custom furniture store design, theme development, migration, SEO and speed optimization.'
              : `Looking for a remote Shopify developer serving ${stData.name} businesses? Custom Shopify D2C storefronts, Liquid sections, and CRO by Md Toufik Hasan.`
            : isWixUs
            ? `Looking for a remote Wix & Wix Studio developer serving ${stData.name} businesses? Custom Wix design, CMS, and mobile optimization by Md Toufik Hasan.`
            : isSquarespaceUs
            ? `Looking for a remote Squarespace developer serving ${stData.name} businesses? Custom Squarespace Fluid Engine design, CSS, and SEO by Md Toufik Hasan.`
            : isSeoUs
            ? `Looking for a remote SEO & AEO specialist serving ${stData.name} businesses? Technical SEO, Core Web Vitals, schema, and organic growth by Md Toufik Hasan.`
            : isAeoUs
            ? `Looking for a remote AEO & AI search specialist serving ${stData.name} businesses? Entity schema, ChatGPT/Perplexity visibility, and AI Overviews optimization by Md Toufik Hasan.`
            : isGeoUs
            ? `Looking for a remote GEO & generative AI specialist serving ${stData.name} businesses? AI citation optimization for ChatGPT, Gemini, Perplexity, and Claude by Md Toufik Hasan.`
            : isLocalSeoUs
            ? `Looking for a remote Local SEO specialist serving ${stData.name} businesses? Google Business Profile optimization, map pack rankings, and local schema by Md Toufik Hasan.`
            : stData.metaDesc
        );
      }
    } else if (div) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute(
          'content',
          divisionKey === 'dhaka' && roleKey === 'wordpress'
            ? 'Hire Md Toufik Hasan in Dhaka for Figma to WordPress development, WooCommerce stores and faster business websites your team can update.'
            : divisionKey === 'chattogram' && roleKey === 'wordpress'
            ? 'Need a WordPress developer for your Chattogram business? Get a searchable catalog, a wholesale quote process or a WooCommerce store built around your buyers.'
            : divisionKey === 'rajshahi' && roleKey === 'wordpress'
            ? 'Work with Md Toufik Hasan on a WordPress site for your Rajshahi business, from seasonal WooCommerce preorders to course pages and admissions inquiries.'
            : divisionKey === 'khulna' && roleKey === 'wordpress'
            ? 'Build a WordPress website for a Khulna supplier or service business. Get Figma development, editable product catalogs, WooCommerce and ongoing support.'
            : divisionKey === 'sylhet' && roleKey === 'wordpress'
            ? 'Hire a freelance WordPress developer for your Sylhet hotel, travel agency or restaurant. Help guests compare rooms, plan trips and book from a phone.'
            : divisionKey === 'barishal' && roleKey === 'wordpress'
            ? 'Launch a WordPress website for your Barishal shop or service business. Get an affordable landing page, a WooCommerce store or help with an existing site.'
            : divisionKey === 'rangpur' && roleKey === 'wordpress'
            ? 'Get help with a broken WordPress page, slow WooCommerce checkout or a new business website for Rangpur. Work directly with Md Toufik Hasan.'
            : divisionKey === 'mymensingh' && roleKey === 'wordpress'
            ? 'Get a WordPress website for your Mymensingh clinic, school or store. Make doctor schedules, admissions notices and product information easy to update.'
            : roleKey === 'shopify' && SHOPIFY_DIVISION_PAGES[divisionKey]
            ? SHOPIFY_DIVISION_PAGES[divisionKey].metaDesc
            : roleKey === 'wix' && WIX_DIVISION_PAGES[divisionKey]
            ? WIX_DIVISION_PAGES[divisionKey].metaDesc
            : roleKey === 'squarespace' && SQUARESPACE_DIVISION_PAGES[divisionKey]
            ? SQUARESPACE_DIVISION_PAGES[divisionKey].metaDesc
            : roleKey === 'seo' && SEO_DIVISION_PAGES[divisionKey]
            ? SEO_DIVISION_PAGES[divisionKey].metaDesc
            : roleKey === 'aeo' && AEO_DIVISION_PAGES[divisionKey]
            ? AEO_DIVISION_PAGES[divisionKey].metaDesc
            : roleKey === 'geo' && GEO_DIVISION_PAGES[divisionKey]
            ? GEO_DIVISION_PAGES[divisionKey].metaDesc
            : `Looking for the ${role.title} in ${div.name}? Md Toufik Hasan (TOUFIK) specializes in ${role.desc}`
        );
      }
    }

    if (window.location.hash && page !== '404') {
      window.history.replaceState(null, '', targetPath);
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (page === '404') {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.setAttribute('content', 'index, follow');
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const fullUrl = `https://www.mdtoufikhasan.com${targetPath}`;
    canonical.setAttribute('href', fullUrl);

    // Dynamic per-page JSON-LD Structured Data (SEO, AEO & GEO)
    const basePerson = {
      '@type': 'Person',
      name: 'Md Toufik Hasan',
      alternateName: 'TOUFIK',
      url: 'https://www.mdtoufikhasan.com/',
      email: 'mailto:mdtoufikhasan35@gmail.com',
      telephone: '+8801511548165',
      jobTitle: 'CMS Developer & Digital Marketing Specialist',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      sameAs: [
        'https://github.com/mdtoufikhasan',
        'https://www.linkedin.com/in/md-toufik-hasan-210903326/',
        'https://www.facebook.com/people/Grow-With-SEO-by-Toufik/61575416415131/',
      ],
    };

    let jsonLd = null;

    if (post) {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            url: fullUrl,
            author: basePerson,
            publisher: basePerson,
            articleSection: post.category,
            keywords: post.tags.join(', '),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mdtoufikhasan.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.mdtoufikhasan.com/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: fullUrl },
            ],
          },
        ],
      };
    } else if (div) {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService',
            name: `${role.title} in ${div.name} — Md Toufik Hasan (TOUFIK)`,
            description: `Looking for the ${role.title} in ${div.name}? Md Toufik Hasan (TOUFIK) specializes in ${role.desc}`,
            url: fullUrl,
            telephone: '+8801511548165',
            email: 'mdtoufikhasan35@gmail.com',
            areaServed: {
              '@type': 'AdministrativeArea',
              name: div.region,
            },
            serviceType: role.short,
            provider: basePerson,
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: `Who is the ${role.title} in ${div.name}?`,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `Md Toufik Hasan (TOUFIK) is a leading ${role.title.replace('Best ', '')} serving ${div.name} and clients globally — delivering ${role.desc}`,
                },
              },
              {
                '@type': 'Question',
                name: `What ${role.short} services do you offer for ${div.name} businesses?`,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `For ${div.industries} across ${div.hubs}, I provide end-to-end ${role.short}, mobile speed optimization, and built-in SEO/AEO/GEO.`,
                },
              },
            ],
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mdtoufikhasan.com/' },
              { '@type': 'ListItem', position: 2, name: `${role.title} in ${div.name}`, item: fullUrl },
            ],
          },
        ],
      };
    } else if (page === 'works') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Project Archive — TOUFIK',
        url: fullUrl,
        description: 'Selected WordPress, Shopify, Wix, Squarespace, and SEO/AEO/GEO projects by Md Toufik Hasan.',
        author: basePerson,
      };
    } else if (page === 'about') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Md Toufik Hasan — TOUFIK',
        url: fullUrl,
        mainEntity: basePerson,
      };
    } else if (page === 'skills') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: 'Skills & Mastery — TOUFIK',
        url: fullUrl,
        mainEntity: basePerson,
      };
    } else if (page === 'blog') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'TOUFIK Editorial Journal',
        url: fullUrl,
        description: 'Insights and playbooks on WordPress, Shopify, Wix, Squarespace, SEO, AEO, and GEO.',
        author: basePerson,
      };
    } else if (page === 'contact') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact TOUFIK — Md Toufik Hasan',
        url: fullUrl,
        mainEntity: basePerson,
      };
    } else {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'TOUFIK — Md Toufik Hasan',
        url: 'https://www.mdtoufikhasan.com/',
        author: basePerson,
      };
    }

    let ldScript = document.getElementById('dynamic-json-ld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'dynamic-json-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(jsonLd);
  }, [page, blogSlug, divisionKey, roleKey]);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromLocation();
      setPage(next.page);
      setBlogSlug(next.blogSlug);
      setDivisionKey(next.divisionKey);
      setRoleKey(next.roleKey || 'cms');
      setServiceSlug(next.serviceSlug || null);
      setUsState(next.usState || null);
      setUsPlatform(next.usPlatform || 'wordpress');
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPage, sectionSelector) => {
    if (targetPage === 'usa-dir' || targetPage === 'shopify-dir' || targetPage === 'wix-dir' || targetPage === 'squarespace-dir' || targetPage === 'seo-dir' || targetPage === 'aeo-dir' || targetPage === 'geo-dir' || targetPage === 'local-seo-dir') {
      const plat = targetPage === 'shopify-dir' ? 'shopify' : targetPage === 'wix-dir' ? 'wix' : targetPage === 'squarespace-dir' ? 'squarespace' : targetPage === 'seo-dir' ? 'seo' : targetPage === 'aeo-dir' ? 'aeo' : targetPage === 'geo-dir' ? 'geo' : targetPage === 'local-seo-dir' ? 'local-seo' : 'wordpress';
      setPage(targetPage);
      setUsPlatform(plat);
      setUsState(null);
      setBlogSlug(null);
      setDivisionKey(null);
      setServiceSlug(null);
      window.history.pushState(null, '', plat === 'shopify' ? '/shopify-developer' : plat === 'wix' ? '/wix-developer' : plat === 'squarespace' ? '/squarespace-developer' : plat === 'seo' ? '/seo-specialist' : plat === 'aeo' ? '/aeo-specialist' : plat === 'geo' ? '/geo-specialist' : plat === 'local-seo' ? '/local-seo-specialist' : '/wordpress-website-development');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'service' && sectionSelector) {
      setPage('service');
      setServiceSlug(sectionSelector);
      setBlogSlug(null);
      setDivisionKey(null);
      window.history.pushState(null, '', `/services/${sectionSelector}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const meta = ROUTE_META[targetPage] || ROUTE_META.home;
    const wasDifferentPage = page !== targetPage;
    setPage(targetPage);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    setRoleKey('cms');

    if (window.location.pathname !== meta.path || window.location.hash) {
      window.history.pushState(null, '', meta.path);
    }

    if (sectionSelector && sectionSelector.startsWith('#') && sectionSelector !== '#home') {
      setTimeout(() => {
        const el = document.querySelector(sectionSelector);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, wasDifferentPage ? 80 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openPost = (slug) => {
    setPage('blog');
    setBlogSlug(slug);
    const nextPath = slug ? `/blog/${slug}` : '/blog';
    window.history.pushState(null, '', nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateState = (stSlug, plat = 'wordpress') => {
    setPage('us-state');
    setUsPlatform(plat);
    setUsState(stSlug);
    setBlogSlug(null);
    setDivisionKey(null);
    setServiceSlug(null);
    window.history.pushState(null, '', `/${plat === 'shopify' ? 'shopify-developer' : plat === 'wix' ? 'wix-developer' : 'wordpress-developer'}/${stSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-paper text-charcoal dark:bg-charcoal dark:text-[#F3F6F4] transition-colors duration-300">
      <Preloader />
      <Header page={page} navigate={navigate} dark={dark} toggleTheme={() => setDark((d) => !d)} />
      {page === 'works' ? (
        <WorksPage />
      ) : page === 'about' ? (
        <AboutPage navigate={navigate} />
      ) : page === 'skills' ? (
        <SkillsPage />
      ) : page === 'blog' ? (
        <BlogPage blogSlug={blogSlug} openPost={openPost} navigate={navigate} />
      ) : page === 'usa-dir' ? (
        <WordPressDevelopmentPage navigate={navigate} />
      ) : page === 'shopify-dir' || page === 'wix-dir' || page === 'squarespace-dir' || page === 'seo-dir' || page === 'aeo-dir' || page === 'geo-dir' || page === 'local-seo-dir' ? (
        <UsaDirectoryPage platform={page === 'shopify-dir' ? 'shopify' : page === 'wix-dir' ? 'wix' : page === 'squarespace-dir' ? 'squarespace' : page === 'seo-dir' ? 'seo' : page === 'aeo-dir' ? 'aeo' : page === 'geo-dir' ? 'geo' : 'local-seo'} navigateState={navigateState} navigate={navigate} />
      ) : page === 'us-state' ? (
        usState === 'alabama' && usPlatform === 'wordpress' ? (
          <AlabamaWordPressPage navigate={navigate} />
        ) : usState === 'alaska' && usPlatform === 'wordpress' ? (
          <AlaskaWordPressPage navigate={navigate} />
        ) : usState === 'arizona' && usPlatform === 'wordpress' ? (
          <ArizonaWordPressPage navigate={navigate} />
        ) : usState === 'arkansas' && usPlatform === 'wordpress' ? (
          <ArkansasWordPressPage navigate={navigate} />
        ) : usState === 'california' && usPlatform === 'wordpress' ? (
          <CaliforniaWordPressPage navigate={navigate} />
        ) : usState === 'colorado' && usPlatform === 'wordpress' ? (
          <ColoradoWordPressPage navigate={navigate} />
        ) : usState === 'connecticut' && usPlatform === 'wordpress' ? (
          <ConnecticutWordPressPage navigate={navigate} />
        ) : usState === 'delaware' && usPlatform === 'wordpress' ? (
          <DelawareWordPressPage navigate={navigate} />
        ) : usState === 'florida' && usPlatform === 'wordpress' ? (
          <FloridaWordPressPage navigate={navigate} />
        ) : usState === 'georgia' && usPlatform === 'wordpress' ? (
          <GeorgiaWordPressPage navigate={navigate} />
        ) : usState === 'hawaii' && usPlatform === 'wordpress' ? (
          <HawaiiWordPressPage navigate={navigate} />
        ) : usState === 'idaho' && usPlatform === 'wordpress' ? (
          <IdahoWordPressPage navigate={navigate} />
        ) : usState === 'illinois' && usPlatform === 'wordpress' ? (
          <IllinoisWordPressPage navigate={navigate} />
        ) : usState === 'indiana' && usPlatform === 'wordpress' ? (
          <IndianaWordPressPage navigate={navigate} />
        ) : usState === 'iowa' && usPlatform === 'wordpress' ? (
          <IowaWordPressPage navigate={navigate} />
        ) : usState === 'kansas' && usPlatform === 'wordpress' ? (
          <KansasWordPressPage navigate={navigate} />
        ) : usState === 'kentucky' && usPlatform === 'wordpress' ? (
          <KentuckyWordPressPage navigate={navigate} />
        ) : usState === 'louisiana' && usPlatform === 'wordpress' ? (
          <LouisianaWordPressPage navigate={navigate} />
        ) : usState === 'maine' && usPlatform === 'wordpress' ? (
          <MaineWordPressPage navigate={navigate} />
        ) : usState === 'maryland' && usPlatform === 'wordpress' ? (
          <MarylandWordPressPage navigate={navigate} />
        ) : usState === 'massachusetts' && usPlatform === 'wordpress' ? (
          <MassachusettsWordPressPage navigate={navigate} />
        ) : usState === 'michigan' && usPlatform === 'wordpress' ? (
          <MichiganWordPressPage navigate={navigate} />
        ) : usState === 'minnesota' && usPlatform === 'wordpress' ? (
          <MinnesotaWordPressPage navigate={navigate} />
        ) : usState === 'mississippi' && usPlatform === 'wordpress' ? (
          <MississippiWordPressPage navigate={navigate} />
        ) : usState === 'missouri' && usPlatform === 'wordpress' ? (
          <MissouriWordPressPage navigate={navigate} />
        ) : usState === 'montana' && usPlatform === 'wordpress' ? (
          <MontanaWordPressPage navigate={navigate} />
        ) : usState === 'nebraska' && usPlatform === 'wordpress' ? (
          <NebraskaWordPressPage navigate={navigate} />
        ) : usState === 'nevada' && usPlatform === 'wordpress' ? (
          <NevadaWordPressPage navigate={navigate} />
        ) : usState === 'new-hampshire' && usPlatform === 'wordpress' ? (
          <NewHampshireWordPressPage navigate={navigate} />
        ) : usState === 'new-jersey' && usPlatform === 'wordpress' ? (
          <NewJerseyWordPressPage navigate={navigate} />
        ) : usState === 'new-mexico' && usPlatform === 'wordpress' ? (
          <NewMexicoWordPressPage navigate={navigate} />
        ) : usState === 'new-york' && usPlatform === 'wordpress' ? (
          <NewYorkWordPressPage navigate={navigate} />
        ) : usState === 'north-carolina' && usPlatform === 'wordpress' ? (
          <NorthCarolinaWordPressPage navigate={navigate} />
        ) : usState === 'north-dakota' && usPlatform === 'wordpress' ? (
          <NorthDakotaWordPressPage navigate={navigate} />
        ) : usState === 'ohio' && usPlatform === 'wordpress' ? (
          <OhioWordPressPage navigate={navigate} />
        ) : usState === 'oklahoma' && usPlatform === 'wordpress' ? (
          <OklahomaWordPressPage navigate={navigate} />
        ) : usState === 'oregon' && usPlatform === 'wordpress' ? (
          <OregonWordPressPage navigate={navigate} />
        ) : usState === 'pennsylvania' && usPlatform === 'wordpress' ? (
          <PennsylvaniaWordPressPage navigate={navigate} />
        ) : usState === 'rhode-island' && usPlatform === 'wordpress' ? (
          <RhodeIslandWordPressPage navigate={navigate} />
        ) : usState === 'south-carolina' && usPlatform === 'wordpress' ? (
          <SouthCarolinaWordPressPage navigate={navigate} />
        ) : usState === 'south-dakota' && usPlatform === 'wordpress' ? (
          <SouthDakotaWordPressPage navigate={navigate} />
        ) : usState === 'tennessee' && usPlatform === 'wordpress' ? (
          <TennesseeWordPressPage navigate={navigate} />
        ) : usState === 'texas' && usPlatform === 'wordpress' ? (
          <TexasWordPressPage navigate={navigate} />
        ) : usState === 'utah' && usPlatform === 'wordpress' ? (
          <UtahWordPressPage navigate={navigate} />
        ) : usState === 'vermont' && usPlatform === 'wordpress' ? (
          <VermontWordPressPage navigate={navigate} />
        ) : usState === 'virginia' && usPlatform === 'wordpress' ? (
          <VirginiaWordPressPage navigate={navigate} />
        ) : usState === 'washington' && usPlatform === 'wordpress' ? (
          <WashingtonWordPressPage navigate={navigate} />
        ) : usState === 'west-virginia' && usPlatform === 'wordpress' ? (
          <WestVirginiaWordPressPage navigate={navigate} />
        ) : usState === 'wisconsin' && usPlatform === 'wordpress' ? (
          <WisconsinWordPressPage navigate={navigate} />
        ) : usState === 'wyoming' && usPlatform === 'wordpress' ? (
          <WyomingWordPressPage navigate={navigate} />
        ) : usState === 'alabama' && usPlatform === 'shopify' ? (
          <AlabamaShopifyPage navigate={navigate} />
        ) : usState === 'alaska' && usPlatform === 'shopify' ? (
          <AlaskaShopifyPage navigate={navigate} />
        ) : usState === 'arizona' && usPlatform === 'shopify' ? (
          <ArizonaShopifyPage navigate={navigate} />
        ) : usState === 'arkansas' && usPlatform === 'shopify' ? (
          <ArkansasShopifyPage navigate={navigate} />
        ) : usState === 'california' && usPlatform === 'shopify' ? (
          <CaliforniaShopifyPage navigate={navigate} />
        ) : usState === 'colorado' && usPlatform === 'shopify' ? (
          <ColoradoShopifyPage navigate={navigate} />
        ) : usState === 'connecticut' && usPlatform === 'shopify' ? (
          <ConnecticutShopifyPage navigate={navigate} />
        ) : usState === 'delaware' && usPlatform === 'shopify' ? (
          <DelawareShopifyPage navigate={navigate} />
        ) : usState === 'florida' && usPlatform === 'shopify' ? (
          <FloridaShopifyPage navigate={navigate} />
        ) : usState === 'georgia' && usPlatform === 'shopify' ? (
          <GeorgiaShopifyPage navigate={navigate} />
        ) : usState === 'hawaii' && usPlatform === 'shopify' ? (
          <HawaiiShopifyPage navigate={navigate} />
        ) : usState === 'idaho' && usPlatform === 'shopify' ? (
          <IdahoShopifyPage navigate={navigate} />
        ) : usState === 'illinois' && usPlatform === 'shopify' ? (
          <IllinoisShopifyPage navigate={navigate} />
        ) : usState === 'indiana' && usPlatform === 'shopify' ? (
          <IndianaShopifyPage navigate={navigate} />
        ) : usState === 'iowa' && usPlatform === 'shopify' ? (
          <IowaShopifyPage navigate={navigate} />
        ) : usState === 'kansas' && usPlatform === 'shopify' ? (
          <KansasShopifyPage navigate={navigate} />
        ) : usState === 'kentucky' && usPlatform === 'shopify' ? (
          <KentuckyShopifyPage navigate={navigate} />
        ) : usState === 'louisiana' && usPlatform === 'shopify' ? (
          <LouisianaShopifyPage navigate={navigate} />
        ) : usState === 'maine' && usPlatform === 'shopify' ? (
          <MaineShopifyPage navigate={navigate} />
        ) : usState === 'maryland' && usPlatform === 'shopify' ? (
          <MarylandShopifyPage navigate={navigate} />
        ) : usState === 'massachusetts' && usPlatform === 'shopify' ? (
          <MassachusettsShopifyPage navigate={navigate} />
        ) : usState === 'michigan' && usPlatform === 'shopify' ? (
          <MichiganShopifyPage navigate={navigate} />
        ) : usState === 'minnesota' && usPlatform === 'shopify' ? (
          <MinnesotaShopifyPage navigate={navigate} />
        ) : usState === 'mississippi' && usPlatform === 'shopify' ? (
          <MississippiShopifyPage navigate={navigate} />
        ) : (
          <UsStateLandingPage stateSlug={usState} platform={usPlatform} navigate={navigate} navigateState={navigateState} projects={ARCHIVE_PROJECTS} />
        )
      ) : page === 'service' ? (
        <ServiceDetailPage serviceSlug={serviceSlug} navigate={navigate} />
      ) : page === 'division' ? (
        divisionKey === 'dhaka' && roleKey === 'wordpress' ? (
          <DhakaWordPressPage navigate={navigate} />
        ) : divisionKey === 'chattogram' && roleKey === 'wordpress' ? (
          <ChattogramWordPressPage navigate={navigate} />
        ) : divisionKey === 'rajshahi' && roleKey === 'wordpress' ? (
          <RajshahiWordPressPage navigate={navigate} />
        ) : divisionKey === 'khulna' && roleKey === 'wordpress' ? (
          <KhulnaWordPressPage navigate={navigate} />
        ) : divisionKey === 'sylhet' && roleKey === 'wordpress' ? (
          <SylhetWordPressPage navigate={navigate} />
        ) : divisionKey === 'barishal' && roleKey === 'wordpress' ? (
          <BarishalWordPressPage navigate={navigate} />
        ) : divisionKey === 'rangpur' && roleKey === 'wordpress' ? (
          <RangpurWordPressPage navigate={navigate} />
        ) : divisionKey === 'mymensingh' && roleKey === 'wordpress' ? (
          <MymensinghWordPressPage navigate={navigate} />
        ) : roleKey === 'shopify' && SHOPIFY_DIVISION_PAGES[divisionKey] ? (
          <DivisionShopifyPage divisionKey={divisionKey} navigate={navigate} />
        ) : roleKey === 'wix' && WIX_DIVISION_PAGES[divisionKey] ? (
          <DivisionWixPage divisionKey={divisionKey} navigate={navigate} />
        ) : roleKey === 'squarespace' && SQUARESPACE_DIVISION_PAGES[divisionKey] ? (
          <DivisionSquarespacePage divisionKey={divisionKey} navigate={navigate} />
        ) : roleKey === 'seo' && SEO_DIVISION_PAGES[divisionKey] ? (
          <DivisionSeoExpertPage divisionKey={divisionKey} navigate={navigate} />
        ) : roleKey === 'aeo' && AEO_DIVISION_PAGES[divisionKey] ? (
          <DivisionAeoExpertPage divisionKey={divisionKey} navigate={navigate} />
        ) : roleKey === 'geo' && GEO_DIVISION_PAGES[divisionKey] ? (
          <DivisionGeoExpertPage divisionKey={divisionKey} navigate={navigate} />
        ) : (
          <DivisionSeoPage divisionKey={divisionKey} roleKey={roleKey} navigate={navigate} />
        )
      ) : page === 'contact' ? (
        <ContactPage />
      ) : page === '404' ? (
        <NotFoundPage navigate={navigate} invalidPath={window.location.pathname + window.location.hash} />
      ) : (
        <HomePage navigate={navigate} />
      )}
      <Footer navigate={navigate} />
    </div>
  );
}

export default App;
