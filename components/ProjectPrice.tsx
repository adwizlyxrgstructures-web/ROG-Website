"use client";

import EnquiryButton from "./EnquiryButton";
import { useLang } from "./Lang";

export default function ProjectPrice() {
    const { t } = useLang();
    const p = t.price;
    const openEnquiry = () => window.dispatchEvent(new Event("open-enquiry"));

    return (
        <section id="price" className="price" aria-labelledby="price-title">
            <div className="price__inner">
                <h2 id="price-title">{p.h2}</h2>
                <p className="price__lead">
                    {p.lead}
                </p>

                <div className="price__grid">
                    {p.cards.map((item) =>
                        item.open ? (
                            <article key={item.type} className="pcard pcard--open">
                                <h3>{item.type}</h3>
                                <p className="pcard__from">{p.from}</p>
                                <p className="pcard__price pcard__price--big">
                                    <span>&#8377;</span> {item.price}*
                                </p>
                                <EnquiryButton variant="light">{t.btnDetails}</EnquiryButton>
                            </article>
                        ) : (
                            <button
                                key={item.type}
                                type="button"
                                className="pcard pcard--locked"
                                onClick={openEnquiry}
                                aria-label={p.lockedAria(item.type)}
                            >
                                <h3>{item.type}</h3>
                                <p className="pcard__price" aria-hidden="true">
                                    <span>&#8377;</span> {item.price}*
                                </p>
                                <p className="pcard__note">{p.onRequest}</p>

                                <span className="pcard__unlock">
                                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                                        <path
                                            d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4V7z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    {p.unlock}
                                </span>
                            </button>
                        )
                    )}
                </div>

                <p className="price__fine">{p.fine}</p>
            </div>
        </section>
    );
}