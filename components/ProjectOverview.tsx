"use client";

import { useLang } from "./Lang";

export default function ProjectOverview() {
    const { t } = useLang();
    const o = t.overview;
    const openEnquiry = () => window.dispatchEvent(new Event("open-enquiry"));

    return (
        <section id="overview" className="overview" aria-labelledby="overview-title">
            <div className="overview__inner">
                <div className="overview__media">
                    <img
                        src="/images/overview.webp"
                        alt="RG Orchids Gardenia tower with balconies and a pergola-topped stair core at sunset"
                        width="1500"
                        height="844"
                        loading="lazy"
                    />
                </div>

                <div className="overview__copy">
                    <h2 id="overview-title">{o.h2}</h2>
                    <p>
                        <a
                            href="https://rgstructures.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="overview__project-name"
                        >
                            RG Orchids Gardenia
                        </a>
                        {o.p1}
                    </p>

                    <p>
                        {o.p2}
                    </p>

                    <button type="button" className="overview__btn" onClick={openEnquiry}>
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                            <path
                                d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
                                fill="currentColor"
                            />
                        </svg>
                        {t.btnDetails}
                    </button>
                </div>
            </div>
        </section>
    );
}