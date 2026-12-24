import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function NotFoundPage({ navigate, invalidPath }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.notfound-anim', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.05,
        clearProps: 'transform,opacity',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative w-full min-h-screen bg-charcoal text-[#F3F6F4] overflow-hidden flex flex-col items-center justify-center pt-24 pb-12"
    >
      {/* Full-Width Stage — no isolated z-index/transform on image wrapper so mix-blend-lighten blends cleanly with 404 & bg-charcoal */}
      <div className="relative w-full flex flex-col items-center justify-center">
        <div className="relative w-full flex justify-center items-center">
          {/* Giant Full-Width 404 Behind the Figure */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-4 sm:top-6 lg:top-8 flex items-center justify-center z-0"
          >
            <span className="text-[11rem] sm:text-[18rem] md:text-[24rem] lg:text-[29rem] font-black leading-[0.9] tracking-[0.06em] text-white/[0.18]">
              404
            </span>
          </div>

          {/* Transparent-background Portrait — sits cleanly in front of 404 with zero bleed-through */}
          <img
            src="/assets/matrix-404.png"
            alt="Choose the Volt pill to explore Toufik's works or the White pill to return to the homepage"
            className="relative z-10 w-full max-w-[1100px] h-[52vh] sm:h-[66vh] lg:h-[78vh] object-contain object-center select-none pointer-events-none"
          />

          {/* Full-Width Headline + Copy Band across the chest */}
          <div className="notfound-anim absolute inset-x-0 top-[53%] -translate-y-1/2 z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 text-center">
            <h1 className="text-xl sm:text-3xl lg:text-[2.6rem] xl:text-[3.05rem] lg:whitespace-nowrap font-black uppercase tracking-tight leading-[1.08] text-volt drop-shadow-[0_6px_28px_rgba(0,0,0,0.98)]">
              OOPS! LOOKS LIKE THIS PAGE GOT LOST IN THE MATRIX.
            </h1>
            <p className="mt-2.5 text-xs sm:text-sm md:text-[15px] text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-[0_3px_14px_rgba(0,0,0,0.98)]">
              You take the white pill — the story ends, you return to the homepage and browse
              normally. You take the volt pill — you stay in wonderland, and I show you how deep my
              CMS &amp; SEO craft goes.
            </p>
          </div>

          {/* Dual Pill Buttons positioned over the left & right hands */}
          <div className="notfound-anim absolute inset-x-0 bottom-[18%] z-20 w-full max-w-[820px] lg:max-w-[920px] mx-auto flex flex-wrap items-center justify-center md:justify-between gap-4 sm:gap-8 px-6 sm:px-14">
            <button
              type="button"
              onClick={() => navigate('works')}
              className="min-w-[180px] sm:min-w-[215px] px-8 py-3.5 sm:py-4 rounded-full bg-volt text-charcoal-ink font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] shadow-[0_0_32px_rgba(202,251,61,0.6)] hover:shadow-[0_0_44px_rgba(202,251,61,0.9)] hover:scale-105 active:scale-95 transition-all"
            >
              Explore Works
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="min-w-[180px] sm:min-w-[215px] px-8 py-3.5 sm:py-4 rounded-full bg-[#F5F8F6] text-charcoal-ink font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] shadow-[0_0_32px_rgba(245,248,246,0.45)] hover:shadow-[0_0_44px_rgba(245,248,246,0.8)] hover:scale-105 active:scale-95 transition-all"
            >
              Home Page
            </button>
          </div>
        </div>

        {/* Subtle mistyped path indicator at the bottom */}
        <div className="notfound-anim mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-white/50 px-4">
          <span>
            Requested route:{' '}
            <code className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-volt font-mono">
              {invalidPath || '/unknown'}
            </code>
          </span>
          <span aria-hidden="true">•</span>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="text-white/70 hover:text-volt underline underline-offset-4 transition-colors"
          >
            Need help? Contact Toufik
          </button>
        </div>
      </div>
    </main>
  );
}
