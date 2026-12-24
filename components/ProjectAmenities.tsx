"use client";

import EnquiryButton from "./EnquiryButton";
import { useLang } from "./Lang";

export default function ProjectAmenities() {
    const { t } = useLang();
    return (
        <section id="amenities" className="amenities" aria-labelledby="amenities-title">
            <div className="amenities__inner">
                <div className="amenities__copy">
                    <h2 id="amenities-title">{t.amenities.h2}</h2>
                    <ul className="amenities__list">
                        {t.amenities.list.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <EnquiryButton />
                </div>

                <div className="amenities__media">
                    <img
                        src="/images/project-amenities.webp"
                        alt="Model flat living and dining area with a sofa set, bar counter and lit display shelves"
                        width="1500"
                        height="844"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
}