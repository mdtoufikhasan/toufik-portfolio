import React from 'react';

const TAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Manrope:wght@400;600;700;800&display=swap');
.tal{--bg:#F5F8F6;--card:#FFFFFF;--alt:#EAF0EC;--ink:#111412;--line:rgba(22,24,23,.12);--txt:#161817;--mute:#4B524E;--volt:#CAFB3D;--volt-deep:#B2E326;--volt-txt:#5A7A00;--row-bg:#161817;--row-txt:#F3F6F4;--row-mute:#B9C2BC;--row-dot:#CAFB3D;width:100%;overflow:clip;background:var(--bg);color:var(--txt);font:400 17px/1.65 Manrope,Arial,sans-serif;transition:background .25s ease,color .25s ease}
.dark .tal{--bg:#161817;--card:#1F2220;--alt:#1B1E1C;--ink:#111412;--line:#2E3330;--txt:#F3F6F4;--mute:#B9C2BC;--volt:#CAFB3D;--volt-deep:#B2E326;--volt-txt:#CAFB3D;--row-bg:#F3F6F4;--row-txt:#111412;--row-mute:#353A37;--row-dot:#111412}
.tal *{box-sizing:border-box}
.tal h1,.tal h2,.tal h3{font-family:Unbounded,Arial,sans-serif;color:inherit;line-height:1.2;letter-spacing:-.02em}
.tal h1{font-size:clamp(34px,5.6vw,76px);font-weight:800;line-height:1.08}
.tal h2{font-size:clamp(26px,3.4vw,44px);font-weight:600;max-width:20em}
.tal h3{font-size:19px;font-weight:600}
.tal p{max-width:65ch;color:var(--mute)}
.tal ul,.tal ol{list-style:none;margin:0;padding:0}
.tal li{position:relative;padding-left:22px}
.tal li:before{content:"";position:absolute;left:0;top:.6em;width:9px;height:9px;border-radius:50%;background:var(--volt-txt)}
.tal section{padding:clamp(56px,8vw,112px) max(20px,calc(50% - 720px))}
.tal .eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:11px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--volt-txt);margin-bottom:14px}
.tal .lead{margin-top:18px;font-size:19px}
.tal .btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.tal a.btn{display:inline-block;padding:15px 30px;border:1.5px solid currentColor;border-radius:99px;color:inherit;font-weight:700;text-decoration:none;text-align:center;transition:background .22s ease,border-color .22s ease,color .22s ease,transform .22s ease}
.tal a.btn.fill{background:var(--volt);border-color:var(--volt);color:var(--ink)}
.tal a.btn:hover{background:var(--volt-deep);border-color:var(--volt-deep);color:var(--ink);transform:translateY(-2px)}
.tal a:focus-visible,.tal summary:focus-visible{outline:3px solid var(--volt-txt);outline-offset:3px}
.tal .hero{position:relative;text-align:center;padding-top:calc(90px + clamp(48px,7vw,96px));background:linear-gradient(180deg,rgba(245,248,246,.88) 0%,rgba(245,248,246,.82) 55%,var(--bg) 100%),url('/assets/alabama-wp-showcase.jpg') center/cover no-repeat}
.dark .tal .hero{background:linear-gradient(180deg,rgba(22,24,23,.80) 0%,rgba(22,24,23,.68) 45%,var(--bg) 100%),radial-gradient(ellipse at 50% 0,rgba(202,251,61,.16) 0,transparent 60%),url('/assets/alabama-wp-showcase.jpg') center/cover no-repeat}
.tal .hero p{margin-left:auto;margin-right:auto}
.tal .hero .btns{justify-content:center}
.tal .hero h1 em{display:block;font-style:normal;font-size:1.65em;color:transparent;-webkit-text-stroke:2px var(--volt-txt)}
.tal .path{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:64px}
.tal .path div{padding:28px 22px;border-radius:24px;background:var(--ink);color:#F3F6F4;font:600 18px/1.4 Unbounded,sans-serif;transform:rotate(-2.5deg);transition:transform .25s ease}
.dark .tal .path div{background:var(--txt);color:var(--ink)}
.tal .path div:hover{transform:rotate(0deg) translateY(-4px)}
.tal .path div:nth-child(2){background:var(--volt);color:var(--ink);transform:translateY(-14px)}
.tal .path div:nth-child(2):hover{transform:translateY(-18px)}
.tal .path div:nth-child(3){background:var(--card);color:var(--volt-txt);border:1.5px solid var(--volt-txt);transform:rotate(2.5deg)}
.tal .path div:nth-child(3):hover{transform:rotate(0deg) translateY(-4px)}
.tal .tags{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:52px}
.tal .tags li{border:1px solid var(--line);border-radius:99px;padding:8px 20px;background:var(--card);transition:border-color .22s ease,color .22s ease}
.tal .tags li:hover{border-color:var(--volt-txt);color:var(--volt-txt)}
.tal .tags li:before{display:none}
.tal .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:48px}
.tal .grid>div,.tal .box,.tal ol li{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:30px;transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
.tal .grid>div:hover,.tal .box:hover,.tal ol li:hover{transform:translateY(-4px);border-color:var(--volt-txt);box-shadow:0 18px 40px rgba(0,0,0,.12)}
.dark .tal .grid>div:hover,.dark .tal .box:hover,.dark .tal ol li:hover{box-shadow:0 18px 40px rgba(0,0,0,.35)}
.tal .grid p{margin-top:12px}
.tal .bento{grid-template-columns:repeat(6,1fr)}
.tal .bento>div{grid-column:span 2}
.tal .bento>div:nth-child(1),.tal .bento>div:nth-child(6){grid-column:span 4}
.tal .bento>div:nth-child(1){background:var(--volt);border:0;color:var(--ink)}
.tal .bento>div:nth-child(1) p{color:var(--ink);opacity:.85}
.tal .bento>div:nth-child(1):hover{box-shadow:0 20px 45px rgba(202,251,61,.25)}
.tal .bento>div:nth-child(6){background:var(--card);border:1.5px solid var(--volt-txt)}
.tal .bento>div:nth-child(6) h3{color:var(--volt-txt)}
.tal .split{display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center}
.tal .sage{background:var(--alt)}
.tal .row{position:sticky;top:72px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:32px;padding:40px;margin-top:24px;border-radius:28px;background:var(--row-bg);color:var(--row-txt);min-height:270px;box-shadow:0 -14px 36px rgba(0,0,0,.18)}
.dark .tal .row{box-shadow:0 -14px 36px rgba(0,0,0,.45)}
.tal .row:nth-child(2){top:88px;background:var(--card);color:var(--txt);border:1.5px solid var(--volt-txt)}
.tal .row:nth-child(2) p{color:var(--mute)}
.tal .row:nth-child(2) small{color:var(--volt-txt)}
.tal .row:nth-child(2) li:before{background:var(--volt-txt)}
.tal .row:nth-child(3){top:104px;background:var(--volt);color:var(--ink)}
.tal .row:nth-child(4){top:120px}
.tal .row:nth-child(5){top:136px;background:var(--card);color:var(--txt);border:1.5px solid var(--volt-txt)}
.tal .row:nth-child(5) p{color:var(--mute)}
.tal .row:nth-child(5) small{color:var(--volt-txt)}
.tal .row:nth-child(5) li:before{background:var(--volt-txt)}
.tal .row p{color:var(--row-mute)}
.tal .row li:before{background:var(--row-dot)}
.tal .row:nth-child(3) p{color:var(--ink);opacity:.88}
.tal .row:nth-child(3) li:before{background:var(--ink)}
.tal .row small{display:block;font-weight:800;font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:10px}
.tal .two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:44px}
.tal .box h3{margin-bottom:16px}
.tal .box.before{opacity:.82}
.tal .box.before li:before{background:#6B736E}
.tal .box.after{border:2px solid var(--volt-txt);box-shadow:0 20px 50px rgba(202,251,61,.08)}
.tal .badge{display:inline-block;align-self:flex-start;padding:4px 12px;border-radius:99px;background:var(--volt);color:var(--ink);font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:4px}
.tal .flow{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}
.tal .flow li{padding:18px;border-radius:99px;background:var(--volt);color:var(--ink);font-weight:800;text-align:center}
.tal .flow li:before{display:none}
.tal .work{display:flex;flex-direction:column;align-items:flex-start;gap:16px}
.tal .work h3{font-size:clamp(22px,2.6vw,32px)}
.tal .work a{margin-top:auto}
.tal ol{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:48px;counter-reset:s}
.tal ol li{counter-increment:s}
.tal ol li:before{content:counter(s);position:static;display:block;width:auto;height:auto;background:none;font:800 60px/1.2 Unbounded,sans-serif;color:var(--volt-txt)}
.tal .plans{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:44px}
.tal .plans .box{display:flex;flex-direction:column;gap:16px}
.tal .plans a{margin-top:auto}
.tal details{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:0 28px;margin:0 auto 12px;max-width:1040px;text-align:left;transition:border-color .22s ease}
.tal details[open]{border-color:var(--volt-txt)}
.tal summary{list-style:none;cursor:pointer;padding:20px 0;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.tal summary::-webkit-details-marker{display:none}
.tal summary:after{content:"+";flex-shrink:0;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--alt);border:1px solid var(--line);color:var(--txt);font-size:20px;font-weight:700;line-height:1;transition:transform .25s ease,background .25s ease,color .25s ease,border-color .25s ease}
.tal details[open] summary:after{background:var(--volt);border-color:var(--volt);color:var(--ink);transform:rotate(45deg)}
.tal details p{max-width:none;padding-bottom:22px;border-top:1px solid var(--line);padding-top:16px}
.tal .faq-sec{text-align:center}
.tal .faq-sec h2{margin-left:auto;margin-right:auto}
.tal .clay{background:var(--volt);color:var(--ink);text-align:center}
.tal .clay .eyebrow{color:rgba(17,20,18,.75)}
.tal .clay h2,.tal .clay p{margin-left:auto;margin-right:auto;color:var(--ink)}
.tal .clay .btns{justify-content:center}
.tal .clay a.btn.fill{background:var(--ink);border-color:var(--ink);color:#F3F6F4}
.tal .clay a.btn:hover{background:var(--ink);border-color:var(--ink);color:var(--volt)}
@media(max-width:900px){.tal .split,.tal .grid,.tal .two,.tal .plans,.tal ol,.tal .flow,.tal .path,.tal .row{grid-template-columns:1fr}.tal .bento>div:nth-child(n){grid-column:auto}.tal .row{position:static;padding:28px;gap:18px}.tal .hero{padding-top:calc(64px + clamp(40px,6vw,72px))}.tal .hero h1 em{-webkit-text-stroke:1.5px var(--volt-txt)}}
`;

export default function AlabamaWordPressPage({ navigate }) {
  const go = (page) => (e) => {
    if (navigate) {
      e.preventDefault();
      navigate(page);
    }
  };

  return (
    <main className="tal">
      <style>{TAL_CSS}</style>

      <section className="dark hero">
        <div>
          <div>
            <h1>
              WordPress Website Development in <em>Alabama</em>
            </h1>
            <p className="lead">
              I build custom WordPress websites for Alabama businesses that want to attract
              qualified inquiries, showcase their expertise and make it easier for customers to
              take the next step.
            </p>
            <div className="btns">
              <a className="btn fill" href="/contact" onClick={go('contact')}>
                Discuss Your Project
              </a>
              <a className="btn" href="/works" onClick={go('works')}>
                Explore My Work
              </a>
            </div>
          </div>
          <div className="path" aria-hidden="true">
            <div>Do you offer what I need?</div>
            <div>Can I trust your business?</div>
            <div>How do I get started?</div>
          </div>
        </div>
        <ul className="tags">
          <li>Custom WordPress Development</li>
          <li>Mobile-First Design</li>
          <li>SEO-Friendly Architecture</li>
        </ul>
      </section>

      <section>
        <div className="eyebrow">Why Your Website Matters</div>
        <h2>Is Your Website Helping Customers Choose You?</h2>
        <p className="lead">
          Potential customers often visit your website with three important questions. A
          well-planned website should answer each one quickly.
        </p>
        <div className="grid">
          <div>
            <h3>Do You Offer What I Need?</h3>
            <p>
              I organize your services around customer problems, making it easier for visitors to
              identify the right solution.
            </p>
          </div>
          <div>
            <h3>Can I Trust Your Business?</h3>
            <p>
              I highlight your previous projects, qualifications, authentic customer feedback and
              relevant industry experience.
            </p>
          </div>
          <div>
            <h3>How Do I Get Started?</h3>
            <p>
              I create clear purchasing and inquiry pathways that guide visitors toward calling,
              requesting an estimate or exploring your services.
            </p>
          </div>
        </div>
        <div className="btns">
          <a className="btn fill" href="/contact" onClick={go('contact')}>
            Improve My Website
          </a>
        </div>
      </section>

      <section className="sage">
        <div className="split">
          <div>
            <div className="eyebrow">Meet Your Developer</div>
            <h2>Meet Your WordPress Developer</h2>
            <p className="lead">
              Hi, I&apos;m Md Toufik Hasan, a freelance WordPress developer and digital marketing
              specialist based in Bangladesh, working remotely with businesses worldwide.
            </p>
            <p className="lead">
              My background in website development and search optimization allows me to approach
              projects from both a technical and marketing perspective.
            </p>
            <p className="lead">
              I work directly with Alabama business owners to understand their services, customers
              and growth objectives before planning the website.
            </p>
          </div>
          <div className="box after">
            <h3>One Developer. Direct Communication.</h3>
            <p>
              From our initial discussion through development and launch, you&apos;ll communicate
              directly with the person building your website.
            </p>
            <p className="lead">
              My technical expertise includes WordPress, Elementor, Advanced Custom Fields,
              WooCommerce, custom themes and plugin development.
            </p>
            <div className="btns">
              <a className="btn fill" href="/about" onClick={go('about')}>
                More About Me
              </a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="eyebrow">WordPress Services</div>
        <h2>WordPress Solutions Built Around Your Business</h2>
        <div className="grid bento">
          <div>
            <h3>Custom WordPress Website Development</h3>
            <p>
              Get a purpose-built website with flexible functionality, professional layouts and a
              content structure that reflects your business.
            </p>
          </div>
          <div>
            <h3>WordPress Website Design</h3>
            <p>
              Create a consistent visual identity through thoughtful typography, engaging imagery
              and responsive page layouts.
            </p>
          </div>
          <div>
            <h3>Elementor Website Development</h3>
            <p>
              Build editable landing pages and reusable sections that allow your team to manage
              website content independently.
            </p>
          </div>
          <div>
            <h3>WooCommerce Development</h3>
            <p>
              Sell products online with organized catalogs, payment integrations, shipping
              configurations and customer-friendly purchasing experiences.
            </p>
          </div>
          <div>
            <h3>WordPress Website Redesign</h3>
            <p>
              Improve an outdated website with clearer messaging, modern layouts and better
              navigation while reviewing existing SEO assets.
            </p>
          </div>
          <div>
            <h3>Custom WordPress Plugin Development</h3>
            <p>
              Introduce specialized functionality for business directories, quotation systems,
              custom calculations and third-party integrations.
            </p>
          </div>
          <div>
            <h3>WordPress Speed Optimization</h3>
            <p>
              Address performance issues through image compression, caching, database improvements
              and efficient resource loading.
            </p>
          </div>
          <div>
            <h3>WordPress Migration Services</h3>
            <p>
              Move your website between hosting providers or migrate to WordPress with backups,
              redirect planning and post-migration testing.
            </p>
          </div>
          <div>
            <h3>WordPress Maintenance Services</h3>
            <p>
              Keep your website maintained through software updates, backup checks, technical
              troubleshooting and performance monitoring.
            </p>
          </div>
        </div>
        <div className="btns">
          <a className="btn fill" href="/skills" onClick={go('skills')}>
            Explore My Services
          </a>
        </div>
      </section>

      <section>
        <div className="eyebrow">Industries</div>
        <h2>Different Businesses Need Different Websites</h2>
        <p className="lead">
          I plan each website around how customers research, evaluate and purchase from your
          industry.
        </p>
        <div className="rows">
          <div className="row">
            <div>
              <small>Construction &amp; Contractors</small>
              <h3>Turn Completed Projects Into New Opportunities</h3>
            </div>
            <p>
              Show potential customers the quality of your work through organized project galleries,
              detailed service pages and accessible estimate requests.
            </p>
            <ul>
              <li>Residential and commercial service pages</li>
              <li>Before-and-after project galleries</li>
              <li>Service area information</li>
              <li>Estimate request functionality</li>
            </ul>
          </div>
          <div className="row">
            <div>
              <small>Manufacturing &amp; Industrial</small>
              <h3>Present Your Technical Capabilities Clearly</h3>
            </div>
            <p>
              Help purchasing managers and commercial buyers understand your production
              capabilities, available materials and specialized services.
            </p>
            <ul>
              <li>Manufacturing capability pages</li>
              <li>Technical product catalogs</li>
              <li>Downloadable specification documents</li>
              <li>Commercial quotation functionality</li>
            </ul>
          </div>
          <div className="row">
            <div>
              <small>Local Service Businesses</small>
              <h3>Make It Easy for Customers to Reach You</h3>
            </div>
            <p>
              Create a convenient mobile experience for customers searching for nearby service
              providers.
            </p>
            <ul>
              <li>Individual service pages</li>
              <li>Click-to-call functionality</li>
              <li>Business hours and coverage information</li>
              <li>Appointment scheduling integration</li>
            </ul>
          </div>
          <div className="row">
            <div>
              <small>Retail &amp; Ecommerce</small>
              <h3>Bring Your Products Online</h3>
            </div>
            <p>
              Expand your customer reach with a manageable WooCommerce store designed around
              product discovery and convenient purchasing.
            </p>
            <ul>
              <li>Product and category management</li>
              <li>Secure payment integrations</li>
              <li>Inventory management</li>
              <li>Shipping and local pickup options</li>
            </ul>
          </div>
          <div className="row">
            <div>
              <small>Professional Services</small>
              <h3>Build Confidence Before the First Conversation</h3>
            </div>
            <p>
              Present your expertise, professional background and service approach through a
              structured business website.
            </p>
            <ul>
              <li>Detailed service descriptions</li>
              <li>Team and professional profiles</li>
              <li>Educational resource libraries</li>
              <li>Consultation scheduling</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sage">
        <div className="eyebrow">Case Transformation</div>
        <h2>How a Better Website Can Improve a Contractor&apos;s Sales Process</h2>
        <p className="lead">
          Imagine a Birmingham remodeling contractor offering kitchen renovations, bathroom
          remodeling and complete home improvements.
        </p>
        <p className="lead">
          The existing website displays every service on a single page, with limited project
          information and no clear explanation of how to request an estimate. Here&apos;s how I
          would restructure that experience.
        </p>
        <div className="two">
          <div className="box before">
            <h3>Before</h3>
            <ul>
              <li>One general services page</li>
              <li>Unorganized project photographs</li>
              <li>Limited information about previous work</li>
              <li>Unclear service coverage</li>
              <li>Generic contact button</li>
            </ul>
          </div>
          <div className="box after">
            <h3>After</h3>
            <ul>
              <li>Dedicated pages for each remodeling service</li>
              <li>Project galleries organized by renovation type</li>
              <li>Individual project descriptions</li>
              <li>Relevant service area information</li>
              <li>Clear estimate request options</li>
            </ul>
          </div>
        </div>
        <h3 style={{ marginTop: 48 }}>A Better Customer Journey</h3>
        <ul className="flow">
          <li>Search for a Service</li>
          <li>Discover a Relevant Project</li>
          <li>Understand the Renovation Process</li>
          <li>Request a Project Estimate</li>
        </ul>
        <p className="lead">
          This structure helps potential customers evaluate the contractor&apos;s experience and
          communicate their requirements before the first conversation.
        </p>
      </section>

      <section className="dark">
        <div className="eyebrow">Portfolio</div>
        <h2>Explore My WordPress Work</h2>
        <p className="lead">
          See how I approach different business challenges through custom website development.
        </p>
        <div className="two">
          <div className="box work">
            <h3>Car Express Transport</h3>
            <p>
              <b>Transportation &amp; Logistics</b>
            </p>
            <p>
              A WordPress website designed around helping customers explore transportation services
              and request vehicle shipping estimates.
            </p>
            <ul>
              <li>Multi-step quotation calculator</li>
              <li>Transportation route guides</li>
              <li>Structured service pages</li>
              <li>Local SEO implementation</li>
            </ul>
            <a
              className="btn"
              href="https://carexpresstransport.com/"
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </div>
          <div className="box work">
            <h3>Evolutionary Catalyst</h3>
            <p>
              <b>Nonprofit &amp; Community</b>
            </p>
            <p>
              A content-focused WordPress platform designed to organize educational resources and
              encourage community engagement.
            </p>
            <ul>
              <li>Structured resource libraries</li>
              <li>Educational content organization</li>
              <li>Dialogue guides</li>
              <li>Newsletter integration</li>
            </ul>
            <a
              className="btn"
              href="https://evolutionarycatalyst.net/"
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </div>
        </div>
        <div className="btns">
          <a className="btn fill" href="/works" onClick={go('works')}>
            Explore My Full Portfolio
          </a>
        </div>
      </section>

      <section>
        <div className="eyebrow">Built For Growth</div>
        <h2>A Website That Works for Your Business Every Day</h2>
        <div className="grid">
          <div>
            <h3>Built for Mobile Customers</h3>
            <p>
              Responsive layouts, accessible navigation and convenient contact options help visitors
              explore your business from their phones.
            </p>
          </div>
          <div>
            <h3>Easy Content Management</h3>
            <p>
              Editable WordPress sections allow you to publish new projects, update services and
              manage everyday business information.
            </p>
          </div>
          <div>
            <h3>Search-Friendly Structure</h3>
            <p>
              Logical page hierarchy, descriptive headings and relevant internal links help
              customers and search engines understand your website.
            </p>
          </div>
          <div>
            <h3>Performance Optimization</h3>
            <p>
              Efficient layouts, optimized images and controlled resource loading support faster
              browsing experiences.
            </p>
          </div>
          <div>
            <h3>Lead Tracking</h3>
            <p>
              Analytics and event tracking can help you understand which pages generate calls,
              estimate requests and other valuable customer actions.
            </p>
          </div>
          <div>
            <h3>Website Protection</h3>
            <p>
              Appropriate access controls, regular updates, backup procedures and security
              configurations help protect your website.
            </p>
          </div>
        </div>
      </section>

      <section className="sage">
        <div className="eyebrow">Our Process</div>
        <h2>From Business Goals to a Live Website</h2>
        <ol>
          <li>
            <h3>Discover</h3>
            <p>
              We identify your most valuable services, ideal customers, competitors and website
              objectives.
            </p>
          </li>
          <li>
            <h3>Plan</h3>
            <p>
              I prepare a sitemap, keyword-focused page structure and customer journey for your most
              important services.
            </p>
          </li>
          <li>
            <h3>Design</h3>
            <p>
              I create visual layouts that communicate your expertise and guide visitors toward
              meaningful actions.
            </p>
          </li>
          <li>
            <h3>Develop</h3>
            <p>
              I build your WordPress website, configure custom functionality and integrate the
              necessary business tools.
            </p>
          </li>
          <li>
            <h3>Test</h3>
            <p>
              I review mobile responsiveness, navigation, performance, inquiry functionality and
              essential SEO settings.
            </p>
          </li>
          <li>
            <h3>Launch</h3>
            <p>
              Your website goes live after approval, followed by management training and agreed
              technical assistance.
            </p>
          </li>
        </ol>
      </section>

      <section>
        <div className="eyebrow">Starting Points</div>
        <h2>Choose the Right Starting Point</h2>
        <p className="lead">
          Every business has different requirements. I provide personalized project estimates based
          on the functionality and level of customization you need.
        </p>
        <div className="plans">
          <div className="box">
            <h3>Small Business Website</h3>
            <p>For local businesses establishing their online presence.</p>
            <ul>
              <li>Professional homepage</li>
              <li>Individual service pages</li>
              <li>Mobile-responsive design</li>
              <li>Essential on-page SEO</li>
              <li>Business contact integration</li>
              <li>WordPress management guidance</li>
            </ul>
            <a className="btn" href="/contact" onClick={go('contact')}>
              Discuss a Business Website
            </a>
          </div>
          <div className="box after">
            <span className="badge">Recommended</span>
            <h3>Custom WordPress Website</h3>
            <p>For established businesses requiring specialized functionality.</p>
            <ul>
              <li>Personalized website architecture</li>
              <li>Custom theme development</li>
              <li>Advanced content management</li>
              <li>Project and resource libraries</li>
              <li>Third-party integrations</li>
              <li>Performance optimization</li>
            </ul>
            <a className="btn fill" href="/contact" onClick={go('contact')}>
              Discuss Custom Development
            </a>
          </div>
          <div className="box">
            <h3>WooCommerce Store</h3>
            <p>For businesses selling products online.</p>
            <ul>
              <li>Custom storefront design</li>
              <li>Product and collection setup</li>
              <li>Payment gateway integration</li>
              <li>Shipping configuration</li>
              <li>Inventory management</li>
              <li>Store management training</li>
            </ul>
            <a className="btn" href="/contact" onClick={go('contact')}>
              Discuss an Online Store
            </a>
          </div>
        </div>
      </section>

      <section className="sage faq-sec">
        <div className="eyebrow">FAQ</div>
        <h2 style={{ marginBottom: 36 }}>
          What Alabama Business Owners Ask Before Hiring a WordPress Developer
        </h2>
        <details open>
          <summary>How much does a WordPress website cost in Alabama?</summary>
          <p>
            The cost depends on the number of pages, design requirements, custom functionality and
            integrations. I provide a detailed project estimate after reviewing your business
            requirements.
          </p>
        </details>
        <details>
          <summary>
            Can I hire you as a freelance WordPress developer for my Alabama business?
          </summary>
          <p>
            Yes. I work remotely with businesses throughout Alabama, including Birmingham,
            Huntsville, Montgomery, Mobile and Tuscaloosa. We collaborate through scheduled calls,
            project previews and direct communication.
          </p>
        </details>
        <details>
          <summary>Do you build websites for contractors?</summary>
          <p>
            Yes. I develop contractor websites with individual service pages, project galleries,
            service area information and estimate request functionality.
          </p>
        </details>
        <details>
          <summary>Can you create a manufacturing website with a product catalog?</summary>
          <p>
            Yes. I can develop searchable product catalogs, technical specification pages and
            quotation functionality using custom WordPress content structures.
          </p>
        </details>
        <details>
          <summary>Should my business use WordPress or WooCommerce?</summary>
          <p>
            WordPress is suitable for service-based websites, portfolios and business information.
            WooCommerce extends WordPress with product management, online payments and eCommerce
            functionality.
          </p>
        </details>
        <details>
          <summary>Can you redesign my website without losing existing search rankings?</summary>
          <p>
            I review your current URLs, important content, backlinks and indexed pages before
            redesigning. I also plan necessary redirects and post-launch checks to reduce SEO
            disruption. Search rankings cannot be guaranteed.
          </p>
        </details>
        <details>
          <summary>Can I manage my website without coding experience?</summary>
          <p>
            Yes. I develop editable page sections using suitable WordPress tools and provide
            practical guidance on updating your website independently.
          </p>
        </details>
        <details>
          <summary>Can you improve a slow WordPress website?</summary>
          <p>
            Yes. I evaluate hosting performance, plugins, database issues, images and website
            resources before implementing appropriate improvements.
          </p>
        </details>
        <details>
          <summary>Can you add functionality to my existing WordPress website?</summary>
          <p>
            Yes. I can develop custom plugins, integrate external applications and introduce
            additional features after reviewing your existing website.
          </p>
        </details>
        <details>
          <summary>How long does WordPress website development take?</summary>
          <p>
            A straightforward business website may take a few weeks. Larger websites involving
            custom functionality, content migration or complex integrations require additional
            development time.
          </p>
        </details>
        <details>
          <summary>Do you provide ongoing WordPress support?</summary>
          <p>
            Yes. I offer maintenance services covering updates, backup checks, performance
            improvements, technical troubleshooting and additional development.
          </p>
        </details>
      </section>

      <section className="clay">
        <div className="eyebrow">Available For New Projects</div>
        <h2>Let&apos;s Build a Website That Supports Your Next Business Opportunity</h2>
        <p className="lead">
          Your website should help customers understand your services, recognize your expertise and
          take the next step with confidence.
        </p>
        <p className="lead">
          Tell me about your business, your existing website and what you want to achieve.
          I&apos;ll help you identify the right WordPress solution for your Alabama business.
        </p>
        <div className="btns">
          <a className="btn fill" href="/contact" onClick={go('contact')}>
            Start Your Project
          </a>
          <a className="btn" href="/works" onClick={go('works')}>
            View My Portfolio
          </a>
        </div>
      </section>
    </main>
  );
}
