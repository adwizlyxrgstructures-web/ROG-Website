"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryButton from "./EnquiryButton";
import { useLang } from "./Lang";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function Location() {
    const { t } = useLang();
    const L = t.location;
    const [open, setOpen] = useState(false);
    const [zoom, setZoom] = useState(1.5);
    const triggerRef = useRef(null);
    const closeRef = useRef(null);

    const close = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && close();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open]);

    const step = (d) =>
        setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(z + d).toFixed(2))));

    return (
        <section id="location" className="location" aria-labelledby="location-title">
            <div className="location__inner">
                <div className="location__map">
                    <button
                        ref={triggerRef}
                        type="button"
                        className="plans__frame"
                        onClick={() => setOpen(true)}
                        aria-label={L.openAria}
                    >
                        <img
                            src="/images/location-map.webp"
                            alt="Location map showing Outer Ring Road, Hebbal Flyover, Manyata Tech Park, nearby schools, hospitals, malls and the project site"
                            width="1920"
                            height="1080"
                            loading="lazy"
                        />
                        <span className="plans__zoomtag">
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                                <path
                                    d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zM10 7H9v2H7v1h2v2h1v-2h2V9h-2V7z"
                                    fill="currentColor"
                                />
                            </svg>
                            {t.zoom}
                        </span>
                    </button>
                </div>

                <div className="location__copy">
                    <h2 id="location-title">{L.h2}</h2>
                    <p className="location__lead">
                        {L.lead}
                    </p>

                    <ul className="location__list">
                        {L.list.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <EnquiryButton />
                </div>
            </div>

            {open && (
                <div className="viewer" role="dialog" aria-modal="true" aria-label={L.viewer}>
                    <div className="viewer__bar">
                        <div className="viewer__zoom">
                            <button type="button" onClick={() => step(-0.5)} disabled={zoom <= MIN_ZOOM} aria-label={t.zoomOut}>
                                &minus;
                            </button>
                            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
                            <button type="button" onClick={() => step(0.5)} disabled={zoom >= MAX_ZOOM} aria-label={t.zoomIn}>
                                +
                            </button>
                        </div>
                        <button ref={closeRef} type="button" className="viewer__close" onClick={close}>
                            {t.close}
                        </button>
                    </div>

                    <div className="viewer__scroll">
                        <img
                            src="/images/location-map.webp"
                            alt="Location map, enlarged"
                            style={{ width: `${zoom * 100}%` }}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}