import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  image = "https://euindiaconnect.com/images/social/og-image.webp",
  url = "https://euindiaconnect.com/",
  canonical,
  siteName = "EU-India Connect",
  children,
  noindex = false,
}) {
const pageTitle = title ? `${title} | ${siteName}` : siteName;

const pageDescription =
  description ??
  "Explore EU-India trade, investment, policy developments, and market intelligence.";

const pageUrl = canonical || url;

if (import.meta.env.DEV) {
  if (!description) {
    console.warn(`SEO: Missing description for "${pageTitle}"`);
  }

  if (!canonical) {
    console.warn(`SEO: Missing canonical URL for "${pageTitle}"`);
  }
}
  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <meta property="og:locale" content="en" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:url" content={pageUrl} />
      <link rel="canonical" href={pageUrl} />
      {children}
    </Helmet>
  );
}