"use client";

import { useEffect, useState } from "react";
import { useLang } from "./Lang";

export default function ThankYou() {
  const { t, lang } = useLang();
  const ty = t.thankyou;
  const [first, setFirst] = useState("");

  // The form keeps the visitor's first name in this tab only (never in the URL).
  useEffect(() => {
    try {
      setFirst(sessionStorage.getItem("rg_enquiry_first") || "");
      // Conversion event for Google Tag Manager: once per real submission, not on refresh or a direct visit.
      if (sessionStorage.getItem("rg_enquiry_new") === "1") {
        sessionStorage.removeItem("rg_enquiry_new");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "enquiry_submitted", form: "site_visit" });
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.title = ty.metaTitle;
  }, [ty]);

  return (
    <main className="ty" id="top">
      <section className="ty__card" aria-labelledby="ty-title">
        <div className="ty__tick" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34">
            <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 id="ty-title" className="ty__title">{ty.title(first)}</h1>
        <p className="ty__lead">{ty.lead}</p>

        <h2 className="ty__h2">{ty.nextTitle}</h2>
        <ol className="ty__steps">
          {ty.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <div className="ty__actions">
          <a className="ty__btn ty__btn--solid" href="tel:+919611140943">{ty.call}</a>
          <a className="ty__btn ty__btn--wa" href="https://wa.me/919611140943" target="_blank" rel="noopener noreferrer">
            {ty.whatsapp}
          </a>
        </div>
      </section>

      <section className="ty__recap" aria-labelledby="ty-recap">
        <h2 id="ty-recap" className="ty__h2">{ty.recapTitle}</h2>
        <ul>
          {ty.recap.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <a className="ty__back" href={lang === "kn" ? "/?lang=kn" : "/"}>{ty.back}</a>
      </section>
    </main>
  );
}
