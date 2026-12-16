import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/walsall-to-birmingham-airport-taxi-fare", destination: "/airport-transfers/walsall-to-birmingham-airport", permanent: true },
      { source: "/sutton-coldfield-airport-taxi-services", destination: "/areas-we-cover/sutton-coldfield", permanent: true },
      { source: "/dudley-airport-taxi-services", destination: "/areas-we-cover/dudley", permanent: true },
      { source: "/wolverhampton-airport-taxi-services", destination: "/areas-we-cover/wolverhampton", permanent: true },
      { source: "/solihull-airport-taxi-services", destination: "/areas-we-cover/solihull", permanent: true },
      { source: "/aldridge-airport-taxi-services", destination: "/areas-we-cover/walsall", permanent: true },
      { source: "/fleet", destination: "/#fleet", permanent: true },
      { source: "/booking/booking-widget", destination: "/book-now", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
