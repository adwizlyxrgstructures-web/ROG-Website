import { SITE_URL } from "./layout";

// Only the project page is listed. The Kannada view is the same URL with ?lang=kn, so it is not listed separately.
export default function sitemap() {
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
