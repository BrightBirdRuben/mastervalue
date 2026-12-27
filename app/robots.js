export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/scan/rapport/", "/boek-ontvangen/", "/boek-aangevraagd/", "/bedankt/", "/link-verlopen/", "/nieuwsbrief-bevestigd/"] },
    sitemap: "https://www.mastervalue.be/sitemap.xml",
  };
}
