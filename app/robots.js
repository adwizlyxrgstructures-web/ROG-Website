import { SITE_URL } from "./layout";

// Lets search engines crawl the project page; keeps the thank-you page and the form API out.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
