export function OrganizationSchema() {
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://sahanbyte.com";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sahanbyte Technologies",
    description:
      "Software engineering company building custom software, web and mobile applications, AI-powered solutions, and scalable digital products.",
    slogan: "Beyond Code. Beyond Limits.",
    url: siteUrl,
    logo: `${siteUrl}/logos/short-logo.png`,
    areaServed: ["Somaliland", "Worldwide"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
