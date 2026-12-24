"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryDock from "./EnquiryDock";
import { useLang } from "./Lang";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [inHero, setInHero] = useState(true);
  const [paused, setPaused] = useState(false);

  // The form stays a full card while the hero is mostly on screen,
  // and turns into a button once ~40% of the hero has scrolled away.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = heroRef.current;
      if (!el) return;
      setInHero(window.scrollY < el.offsetHeight * 0.4);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Respect "reduce motion": don't autoplay the background video.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPaused(true);
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section id="top" ref={heroRef} className="hero">
      <video
        ref={videoRef}
        className="hero__video"
        src="/video/hero.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy">

          {/* RERA Approved Badge */}
          <div className="hero__rera-badge">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            {h.rera}
          </div>

          <h1>
            {h.h1Pre}<em className="hero__accent">{h.h1Accent}</em>{h.h1Post}
            <span className="hero__h1-loc">{h.h1Loc}</span>
          </h1>

          <div className="hero__price-pill">
            <span>{h.priceFrom}</span>
            <strong>{h.price}</strong>
          </div>

          <p>
            {h.lead}
          </p>

          {/* Property Details */}
          <div className="hero__property-details">
            <span>{h.size}</span>

            <span className="hero__separator" aria-hidden="true">•</span>

            <span className="hero__loc">{h.loc}</span>


          </div>

          {/* RERA Registration Number */}
          <a
            className="hero__rera-number"
            aria-label={h.reraAria}
            href="https://rera.karnataka.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <span>PRM/KA/RERA/1251/309/PR/180227/001973</span>

            <svg
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 5h6v6M19 5l-9 9" />
              <path d="M19 13v6H5V5h6" />
            </svg>
          </a>

        </div>
      </div>

      <button
        type="button"
        className="hero__playpause"
        onClick={togglePlay}
        aria-label={paused ? h.play : h.pause}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
        )}
      </button>

      <EnquiryDock inHero={inHero} />
    </section>
  );
}
