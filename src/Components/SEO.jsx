import { Helmet } from "react-helmet-async";

// JSON-LD Structured Data for better search engine understanding
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://technoread.net/#person",
      name: "Mageshkumar Rajendiran",
      givenName: "Mageshkumar",
      familyName: "Rajendiran",
      url: "https://technoread.net/",
      image: "https://technoread.net/mr-favicon.svg",
      jobTitle: "Senior AEM Frontend Developer & UI Lead",
      worksFor: {
        "@type": "Organization",
        name: "Freelance / Contract",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      sameAs: [
        "https://github.com/rmageshkumar",
        "https://www.linkedin.com/in/mageshkumar-rajendiran/",
        "https://twitter.com/technoread",
      ],
      knowsAbout: [
        "Adobe Experience Manager",
        "React",
        "Next.js",
        "Node.js",
        "Frontend Development",
        "UI/UX Design",
        "Performance Optimization",
        "Accessibility",
        "TypeScript",
        "JavaScript",
      ],
      description:
        "Senior AEM Frontend Developer with 14+ years of experience crafting digital solutions for enterprises including Lloyds Bank, Shell, and Visa.",
    },
    {
      "@type": "WebSite",
      "@id": "https://technoread.net/#website",
      url: "https://technoread.net/",
      name: "Mageshkumar Rajendiran - Portfolio",
      description:
        "Senior AEM Frontend Developer and UI Lead with 14+ years of experience.",
      publisher: {
        "@id": "https://technoread.net/#person",
      },
      inLanguage: "en-GB",
    },
  ],
};

const SEO = ({
  title = "Mageshkumar Rajendiran | Senior AEM Frontend Developer & UI Lead",
  description = "Senior AEM Frontend Developer and UI Lead with 14+ years of experience crafting digital solutions for enterprises like Lloyds Bank, Shell, and Visa.",
  canonicalUrl = "https://technoread.net/",
  ogImage = "/mr-favicon.svg",
  articlePublishedTime,
  articleModifiedTime,
  type = "website",
}) => {
  return (
    <Helmet>
      {/* Basic metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta
        property="og:site_name"
        content="Mageshkumar Rajendiran Portfolio"
      />
      <meta property="og:locale" content="en_GB" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content="@technoread" />

      {/* Article-specific metadata */}
      {articlePublishedTime && (
        <meta
          property="article:published_time"
          content={articlePublishedTime}
        />
      )}
      {articleModifiedTime && (
        <meta property="article:modified_time" content={articleModifiedTime} />
      )}

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
