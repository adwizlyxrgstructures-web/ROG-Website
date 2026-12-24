"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DICT } from "./i18n";

// True when Kannada comes before English in the browser's language list
// (for example a phone set to Kannada).
function browserPrefersKannada() {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  for (const l of list) {
    const code = String(l).toLowerCase();
    if (code.startsWith("kn")) return true;
    if (code.startsWith("en")) return false;
  }
  return false;
}

const LangContext =createContext({ lang: "en", t: DICT.en, toggle: () => {} });

/**
 * Holds the page language (English or Kannada).
 * Opens in Kannada when the link has ?lang=kn (use this in Kannada ads),
 * or when the visitor picked Kannada before on this device.
 */
export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    // Order: ?lang= in the link, then the visitor's own earlier choice, then the browser/phone language.
    let start = "en";
    if (fromUrl === "kn" || fromUrl === "en") start = fromUrl;
    else if (saved === "kn" || saved === "en") start = saved;
    else if (browserPrefersKannada()) start = "kn";
    setLang(start);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "kn" ? "kn-IN" : "en-IN";
    document.documentElement.classList.toggle("lang-kn", lang === "kn");
  }, [lang]);

  const toggle = useCallback(() => {
    const next = lang === "kn" ? "en" : "kn";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
    const url = new URL(window.location.href);
    if (next === "kn") url.searchParams.set("lang", "kn");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  }, [lang]);

  return <LangContext.Provider value={{ lang, t: DICT[lang], toggle }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
