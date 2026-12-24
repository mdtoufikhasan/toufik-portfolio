import React, { useState } from 'react';

export default function BlogArticleView({
  blogRef,
  selectedPost,
  related,
  openPost,
  navigate,
}) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3ad3a682-8630-44ef-ad1b-a30defa74ed8',
          subject: `Blog Newsletter Subscription: ${email}`,
          from_name: 'TOUFIK Journal',
          email,
          message: `Subscribed from article: ${selectedPost.title}`,
        }),
      });
    } catch {
      // Fall back to local confirmation state if offline
    } finally {
      setSubmitting(false);
      setSubscribed(true);
      setEmail('');
    }
  };

  const tocItems = [
    { id: 'intro', label: 'Introduction' },
    ...selectedPost.sections.map((sec, idx) => ({
      id: `section-${idx + 1}`,
      label: `${idx + 1}. ${sec.heading}`,
    })),
    { id: 'takeaway', label: 'Key Takeaway' },
  ];

  const keyQuote =
    selectedPost.sections[0]?.body.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.') ||
    selectedPost.excerpt;

  return (
    <main
      ref={blogRef}
      className="pt-[calc(64px+clamp(28px,4vw,56px))] lg:pt-[calc(90px+clamp(28px,4vw,56px))] pb-[clamp(64px,8vw,112px)] bg-paper dark:bg-charcoal text-charcoal dark:text-[#F3F6F4]"
    >
      <article className="w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <div className="blog-anim mb-6">
          <button
            type="button"
            onClick={() => openPost(null)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-charcoal/65 dark:text-white/65 hover:text-volt-light dark:hover:text-volt transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Journal</span>
          </button>
        </div>

        {/* Wireframe Top Header: Category -> H1 -> Subtitle -> Author Row */}
        <header className="blog-anim max-w-4xl">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-3">
            {selectedPost.category}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-black leading-[1.08] tracking-[-0.03em] text-charcoal dark:text-white">
            {selectedPost.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-charcoal/70 dark:text-white/70 max-w-3xl">
            {selectedPost.excerpt}
          </p>

          {/* Author Info */}
          <div className="mt-6 flex items-center gap-3.5">
            <img
              src="/assets/toufik-portrait.jpg"
              alt="Md Toufik Hasan"
              className="w-11 h-11 rounded-full object-cover border border-charcoal/15 dark:border-white/15"
            />
            <div>
              <div className="text-sm font-bold text-charcoal dark:text-white">
                Md Toufik Hasan
              </div>
              <div className="text-xs text-charcoal/60 dark:text-white/55 tracking-wide">
                {selectedPost.date} <span className="mx-1.5">|</span> {selectedPost.readTime}
              </div>
            </div>
          </div>
        </header>

        {/* Wireframe Featured Image (16:7) */}
        <div className="blog-anim mt-8 mb-12 relative aspect-[16/7] w-full rounded-2xl overflow-hidden border border-charcoal/12 dark:border-white/10 bg-charcoal-ink">
          {selectedPost.image ? (
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#F3F6F4]">
              <span className="px-3.5 py-1 rounded-full bg-volt text-charcoal-ink text-[11px] font-extrabold uppercase tracking-[0.18em]">
                {selectedPost.category}
              </span>
            </div>
          )}
        </div>

        {/* Wireframe 2-Column Body + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Article Content */}
          <div className="lg:col-span-8 space-y-10">
            {/* Introduction */}
            <section id="intro" className="blog-anim scroll-mt-28">
              <h2 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-charcoal dark:text-white mb-4">
                Introduction
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.85] text-charcoal/80 dark:text-white/80">
                {selectedPost.excerpt}
              </p>
            </section>

            {/* Numbered Subheadings */}
            {selectedPost.sections.map((sec, idx) => (
              <section
                key={sec.heading}
                id={`section-${idx + 1}`}
                className="blog-anim scroll-mt-28"
              >
                <h2 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-charcoal dark:text-white mb-4">
                  {idx + 1}. {sec.heading}
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.85] text-charcoal/80 dark:text-white/80">
                  {sec.body}
                </p>
              </section>
            ))}

            {/* Wireframe Key Quote / Takeaway Callout */}
            <blockquote
              id="takeaway"
              className="blog-anim scroll-mt-28 border-l-4 border-volt-light dark:border-volt bg-paper-alt dark:bg-charcoal-card rounded-r-xl p-6 sm:p-7"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-2">
                Key Takeaway
              </div>
              <p className="text-base sm:text-lg font-semibold leading-relaxed text-charcoal dark:text-white">
                &ldquo;{keyQuote}&rdquo;
              </p>
            </blockquote>

            {/* Wireframe Inline Visual / Implementation CTA Block */}
            <div className="blog-anim rounded-2xl border border-charcoal/12 dark:border-white/10 bg-white dark:bg-charcoal-card p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-volt-light dark:text-volt mb-1.5">
                  NEED THIS FOR YOUR WEBSITE?
                </div>
                <h3 className="text-xl font-extrabold text-charcoal dark:text-white mb-1">
                  Work with Md Toufik Hasan
                </h3>
                <p className="text-sm text-charcoal/65 dark:text-white/65">
                  WordPress · Shopify · Wix · Squarespace · Technical SEO, AEO &amp; GEO
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="shrink-0 px-6 py-3 rounded-xl bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink text-xs font-extrabold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
              >
                Start a Project →
              </button>
            </div>
          </div>

          {/* Right Sticky Sidebar: In this article + Newsletter */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* In this article (TOC) */}
            <div className="blog-anim rounded-2xl border border-charcoal/12 dark:border-white/10 bg-white dark:bg-charcoal-card p-6">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-charcoal dark:text-white mb-4">
                In this article
              </h3>
              <nav aria-label="Table of contents" className="space-y-2.5">
                {tocItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`block w-full text-left text-sm leading-snug transition-colors ${
                        isActive
                          ? 'font-bold text-volt-light dark:text-volt'
                          : 'text-charcoal/65 dark:text-white/65 hover:text-charcoal dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Newsletter Card */}
            <div className="blog-anim rounded-2xl border border-charcoal/12 dark:border-white/10 bg-white dark:bg-charcoal-card p-6">
              <h3 className="text-base font-extrabold text-charcoal dark:text-white">
                Newsletter
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-charcoal/65 dark:text-white/65">
                Get new CMS, SEO &amp; AI Search posts by email
              </p>

              {subscribed ? (
                <div className="mt-4 rounded-xl bg-volt/20 border border-volt-light/30 dark:border-volt/30 px-4 py-3 text-xs font-semibold text-charcoal dark:text-volt">
                  Thanks for subscribing! You&apos;ll receive new articles soon.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Email address"
                    className="w-full rounded-xl border border-charcoal/15 dark:border-white/15 bg-paper dark:bg-charcoal px-3.5 py-2.5 text-sm text-charcoal dark:text-white placeholder:text-charcoal/40 dark:placeholder:text-white/40 focus:outline-none focus:border-volt-light dark:focus:border-volt"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-charcoal text-white dark:bg-volt dark:text-charcoal-ink py-2.5 text-sm font-extrabold tracking-wide hover:opacity-90 disabled:opacity-60 transition-opacity"
                  >
                    {submitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>

        {/* Wireframe Related Posts (3-column grid) */}
        <section className="blog-anim mt-16 pt-12 border-t border-charcoal/12 dark:border-white/10">
          <h2 className="text-2xl font-extrabold tracking-tight text-charcoal dark:text-white mb-7">
            Related Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((post) => (
              <article
                key={post.slug}
                onClick={() => openPost(post.slug)}
                className="group cursor-pointer rounded-2xl border border-charcoal/12 dark:border-white/10 bg-white dark:bg-charcoal-card overflow-hidden hover:border-volt-light dark:hover:border-volt transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] w-full bg-paper-alt dark:bg-charcoal-ink relative overflow-hidden">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <span className="absolute bottom-3 left-3 z-10 px-2.5 py-1 rounded-md bg-charcoal/90 text-white dark:bg-volt dark:text-charcoal-ink text-[10px] font-extrabold uppercase tracking-[0.15em]">
                    {post.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <h3 className="text-base font-extrabold leading-snug text-charcoal dark:text-white group-hover:text-volt-light dark:group-hover:text-volt transition-colors">
                    {post.title}
                  </h3>
                  <div className="mt-4 pt-3 border-t border-charcoal/10 dark:border-white/10 flex items-center justify-between text-[11px] font-semibold text-charcoal/55 dark:text-white/55">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
