"use client";

import EnquiryButton from "./EnquiryButton";
import { useLang } from "./Lang";

export default function Faq() {
    const { t } = useLang();
    return (
        <section id="faq" className="reviews faq" aria-labelledby="faq-title">
            <div className="reviews__inner">
                <h2 id="faq-title">{t.faq.h2}</h2>
                <div className="faq__list">
                    {t.faq.items.map((f, n) => (
                        <details key={n} className="faq__item">
                            <summary>{f.q}</summary>
                            <p>{f.a}</p>
                        </details>
                    ))}
                </div>
                <EnquiryButton />
            </div>
        </section>
    );
}
