import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sahanbyte Technologies | Beyond Code. Beyond Limits.",
    template: "%s | Sahanbyte Technologies",
  },
  description:
    "Sahanbyte is a software engineering company building innovative software, web and mobile applications, AI-powered solutions, and scalable digital products for businesses in Somaliland and worldwide.",
  keywords: [
    "Sahanbyte Technologies",
    "Software Engineering",
    "Somaliland",
    "Custom Software Development",
    "Web and Mobile Applications",
    "AI Solutions",
    "Data Analytics",
    "Digital Transformation",
  ],
  openGraph: {
    title: "Sahanbyte Technologies | Beyond Code. Beyond Limits.",
    description:
      "Engineering innovative digital solutions for businesses in Somaliland and worldwide.",
    type: "website",
    siteName: "Sahanbyte Technologies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sahanbyte Technologies",
    url: "https://sahanbyte.com",
    slogan: "Beyond Code. Beyond Limits.",
    description:
      "Software engineering company building custom software, web and mobile applications, AI-powered solutions, and scalable digital products.",
    areaServed: ["Somaliland", "Worldwide"],
  };

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
