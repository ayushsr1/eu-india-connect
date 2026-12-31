import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  canonical,
  ogType = "website",
  ogImage = "https://euindiaconnect.com/images/social/og-image.webp", 
  siteName = "EU-India Connect",
  children,
  noindex = false,
}) {

  // 🎯 Clean, optimized title logic block (eliminates over-the-top checks)
  const isDefaultOrIncluded = !title || title === siteName || title.includes(`| ${siteName}`);
  const pageTitle = isDefaultOrIncluded ? (title || siteName) : `${title} | ${siteName}`;
    
  const pageDescription =
    description ?? "Explore EU-India trade, investment, policy developments, and market intelligence.";

  const pageUrl =
    canonical ||
    `https://euindiaconnect.com${typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : ""}`;

  if (import.meta.env.DEV) {
    if (!description) console.warn(`SEO: Missing description for "${pageTitle}"`);
    if (!canonical) console.warn(`SEO: Missing canonical URL for "${pageTitle}"`);
  }

  return (
    <Helmet>
      {/* 🌟 Standard Primary Metadata */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={pageUrl} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      {/* 📊 Unified Open Graph Protocols (Fixed Duplicate Tags & og:url Link) */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1774" />
      <meta property="og:image:height" content="887" />
      <meta property="og:image:type" content="image/webp" />

      {/* 🐦 Twitter Card Engines */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@EUIndiaConnect" />
      <meta name="twitter:creator" content="@EUIndiaConnect" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* 📱 Apple Systems Layout Configuration */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content={siteName} />
      
      {children}
    </Helmet>
  );
}
