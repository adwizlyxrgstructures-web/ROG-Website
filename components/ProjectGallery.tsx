"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import EnquiryButton from "./EnquiryButton";
import { useLang } from "./Lang";

const ITEMS = [
    { type: "video", src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", cat: "exterior", caption: "Project walkthrough" },
    { type: "image", src: "/images/gallery/tower-elevation.webp", cat: "exterior", caption: "Tower elevation" },
    { type: "image", src: "/images/gallery/floating-balcony-concept.webp", cat: "exterior", caption: "Floating balcony", concept: true },
    { type: "image", src: "/images/gallery/clubhouse-pool.webp", cat: "amenities", caption: "Clubhouse swimming pool", concept: true },
    { type: "image", src: "/images/gallery/gym.webp", cat: "amenities", caption: "Gym", concept: true },
    { type: "image", src: "/images/gallery/theatre.webp", cat: "amenities", caption: "Theatre", concept: true },
    { type: "image", src: "/images/gallery/living-room.webp", cat: "interiors", caption: "Model flat: living room" },
    { type: "image", src: "/images/gallery/kitchen.webp", cat: "interiors", caption: "Model flat: kitchen" },
    { type: "image", src: "/images/gallery/bedroom.webp", cat: "interiors", caption: "Model flat: bedroom" },
    { type: "image", src: "/images/gallery/project-exterior.webp", cat: "exterior", caption: "Project exterior" },
    { type: "image", src: "/images/gallery/tower-facade.webp", cat: "exterior", caption: "Tower facade" },
    { type: "image", src: "/images/gallery/entrance-gate.webp", cat: "exterior", caption: "Entrance gate" },
];

const TABS = ["all", "exterior", "amenities", "interiors"];

export default function ProjectGallery() {
    const { t } = useLang();
    const G = t.gallery;
    // captions follow the language; order matches ITEMS
    const items = useMemo(() => ITEMS.map((it, n) => ({ ...it, caption: G.captions[n] })), [G]);
    const [tab, setTab] = useState("all");
    const [active, setActive] = useState(null);
    const touchX = useRef(null);
    const lastTile = useRef(null);

    const list = useMemo(
        () => (tab === "all" ? items : items.filter((i) => i.cat === tab)),
        [tab, items]
    );
    const isOpen = active !== null;
    const current = isOpen ? list[active] : null;

    const close = useCallback(() => {
        setActive(null);
        lastTile.current?.focus();
    }, []);

    const go = useCallback(
        (d) => setActive((i) => (i === null ? i : (i + d + list.length) % list.length)),
        [list.length]
    );

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [isOpen, close, go]);

    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    };

    return (
        <section id="gallery" className="gallery" aria-labelledby="gallery-title">
            <div className="gallery__inner">
                <h2 id="gallery-title">{G.h2}</h2>

                <div className="gallery__tabs">
                    {TABS.map((id) => (
                        <button
                            key={id}
                            type="button"
                            className={`gtab${tab === id ? " gtab--on" : ""}`}
                            aria-pressed={tab === id}
                            onClick={() => setTab(id)}
                        >
                            {G.tabs[id]}
                        </button>
                    ))}
                </div>

                <div className="gallery__grid">
                    {list.map((item, i) => (
                        <button
                            key={item.src}
                            type="button"
                            className="gtile"
                            onClick={(e) => {
                                lastTile.current = e.currentTarget;
                                setActive(i);
                            }}
                            aria-label={`${item.type === "video" ? G.play : G.view}: ${item.caption}`}
                        >
                            <img
                                src={item.type === "video" ? item.poster : item.src}
                                alt={item.caption}
                                loading="lazy"
                            />
                            {item.type === "video" && (
                                <span className="gtile__play" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="26" height="26">
                                        <path d="M8 5v14l11-7z" fill="currentColor" />
                                    </svg>
                                </span>
                            )}
                            {item.concept && <span className="gtile__concept">{G.concept}</span>}
                            <span className="gtile__cap">{item.caption}</span>
                        </button>
                    ))}
                </div>


                <EnquiryButton />
            </div>

            {isOpen && current && (
                <div
                    className="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={G.viewer}
                    onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                    onTouchEnd={onTouchEnd}
                >
                    <div className="lightbox__top">
                        <span>
                            {active + 1} / {list.length}
                        </span>
                        <button type="button" className="lightbox__close" onClick={close} autoFocus>
                            {t.close}
                        </button>
                    </div>

                    <div className="lightbox__stage" onClick={close}>
                        {current.type === "video" ? (
                            <video
                                key={current.src}
                                src={current.src}
                                poster={current.poster}
                                controls
                                autoPlay
                                muted
                                loop
                                playsInline
                                onClick={(e) => e.stopPropagation()}
                            />
                        ) : (
                            <img
                                key={current.src}
                                src={current.src}
                                alt={current.caption}
                                onClick={(e) => e.stopPropagation()}
                            />
                        )}
                    </div>

                    <p className="lightbox__caption">{current.caption}{current.concept ? ` · ${G.concept}` : ""}</p>

                    {list.length > 1 && (
                        <>
                            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label={t.prev}>
                                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                                    <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label={t.next}>
                                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                                    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            )}
        </section>
    );
}