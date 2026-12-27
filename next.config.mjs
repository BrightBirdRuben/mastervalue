/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // De PDF van het boek staat buiten /public en wordt alleen via de downloadroute geleverd.
  outputFileTracingIncludes: { "/api/boek/download": ["./private/**"], "/api/mijn/[token]/boek": ["./private/**"], "/api/mijn/[token]/sjabloon": ["./private/sjablonen/**"], "/mijn-value-scan": ["./private/**"] },
  async redirects() {
    return [
      { source: "/gratis-scan/", destination: "/value-scan/", permanent: true },
      { source: "/validatiescan/", destination: "/value-scan/#expert", permanent: true },
    ];
  },
  async headers() {
    const geenIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/scan/rapport/:pad*", headers: geenIndex },
      { source: "/api/:pad*", headers: geenIndex },
      { source: "/mijn-value-scan/:pad*", headers: geenIndex },
      { source: "/volledig/:pad*", headers: geenIndex },
      { source: "/beheer/:pad*", headers: geenIndex },
      { source: "/boek-ontvangen/:pad*", headers: geenIndex },
      {
        source: "/:pad*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
